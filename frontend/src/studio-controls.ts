// Keep these pure so the card, editor and browser regressions use the same rules.
export const DEFAULT_FLOW_MIN_WATTS = 0.5;
export function flowMinimum(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(100000, Math.max(DEFAULT_FLOW_MIN_WATTS, value)) : DEFAULT_FLOW_MIN_WATTS;
}
export function animatedPower(power: number, minimum: unknown): number {
  return Number.isFinite(power) && power > flowMinimum(minimum) ? power : 0;
}
export type DeviceAction = { action: "none" } | { action: "more-info"; entity?: string } | { action: "navigate"; navigation_path: string };
export type DeviceActions = Record<string, { tap_action?: DeviceAction; hold_action?: DeviceAction }>;
export function configuredAction(actions: DeviceActions | undefined, id: string, hold: boolean, readOnly: boolean): DeviceAction | undefined {
  if (readOnly || !actions || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) || !Object.prototype.hasOwnProperty.call(actions, id)) return;
  const a = actions[id]?.[hold ? "hold_action" : "tap_action"];
  if (!a || typeof a !== "object") return;
  if (a.action === "none") return a;
  if (a.action === "more-info" && (a.entity === undefined || (typeof a.entity === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(a.entity)))) return a;
  // Local HA paths only, never protocol-relative URLs or backslash escapes.
  if (a.action === "navigate" && typeof a.navigation_path === "string" && /^\/(?!\/)[^\\\x00-\x20]*$/.test(a.navigation_path)) return a;
}

type AirPoint = [number, number];
type AirState = { state: string; attributes: Record<string, unknown> };
type AirFloor = { id: string; height: number; rooms: { id: string; points: AirPoint[]; outdoor?: boolean }[]; placements: { entity_id: string; x: number; z: number; y: number | null; rotation?: number }[] };
type AirPiece = { floorId: string; a: [number, number, number]; b: [number, number, number]; dist: number; power: number; color: [number, number, number]; width: number };
function insideAirRoom(x: number, z: number, points: AirPoint[]): boolean {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, az] = points[i], [bx, bz] = points[j];
    if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside;
  }
  return inside;
}
/** A visual indication of active ventilation, not an air-speed measurement or physical airflow simulation. */
export function ventilationFlows(floors: AirFloor[], states: Record<string, AirState>, roomId?: string | null): AirPiece[] {
  const result: AirPiece[] = [];
  for (const floor of floors) for (const p of floor.placements) {
    if (result.length >= 384) return result;
    const st = states[p.entity_id];
    if (!st || ["off", "unavailable", "unknown"].includes(st.state)) continue;
    const fan = p.entity_id.startsWith("fan.") && st.state === "on";
    const cooling = p.entity_id.startsWith("climate.") && ["cooling", "fan"].includes(String(st.attributes.hvac_action));
    if (!fan && !cooling) continue;
    const room = floor.rooms.find(r => !r.outdoor && insideAirRoom(p.x, p.z, r.points));
    if (!room || (roomId && room.id !== roomId)) continue;
    const pct = st.attributes.percentage;
    const strength = fan && typeof pct === "number" && Number.isFinite(pct) ? Math.min(100, Math.max(0, pct)) : 65;
    if (!strength) continue;
    const y = Math.max(.1, Math.min(floor.height - .12, p.y ?? (cooling ? floor.height - .35 : 1.4)));
    for (const spread of [-16, 0, 16]) {
      const angle = ((p.rotation ?? 0) + spread) * Math.PI / 180, dx = -Math.sin(angle), dz = Math.cos(angle);
      let end = 1.8;
      // First wall intersection; rays stop before the wall even for concave rooms.
      for (let j = 0; j < room.points.length; j++) {
        const [ax, az] = room.points[j], [bx, bz] = room.points[(j + 1) % room.points.length];
        const sx = bx - ax, sz = bz - az, det = dx * sz - dz * sx;
        if (Math.abs(det) < 1e-9) continue;
        const x = ax - p.x, z = az - p.z, t = (x * sz - z * sx) / det, u = (x * dz - z * dx) / det;
        if (t > 0 && u >= 0 && u <= 1) end = Math.min(end, t - .08);
      }
      if (end < .25) continue;
      result.push({ floorId: floor.id, a: [p.x + dx * .12, y, p.z + dz * .12], b: [p.x + dx * end, y, p.z + dz * end], dist: 0, power: 25 + strength * 4, color: [.2, .75, .95], width: .8 });
    }
  }
  return result;
}
