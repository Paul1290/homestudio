// Shared presentation and geometry helpers: no Three.js dependency.
export function readTemperature(s) {
  if(!s||s.state==null||String(s.state).trim()==="")return null;
  const n=Number(s.state),unit=s.attributes?.unit_of_measurement;
  if(!Number.isFinite(n))return null;
  if(unit==="°F")return (n-32)*5/9;
  if(unit==="K")return n-273.15;
  if(unit&&unit!=="°C"&&unit!=="C")return null;
  return n;
}
export function hsInfoRows(t, states) {
  const c = t.infoCard ?? {}, rows = [];
  const state = (id) => {
    const s = id && states[id];
    return s && s.state != null && !["unknown", "unavailable", ""].includes(String(s.state).trim()) ? s : null;
  };
  const temp = id => readTemperature(states[id]);
  const fmt = (n) => n.toFixed(1).replace(".", ","), number = (id, label, show, color) => {
    if (!show || !id) return;
    const s = state(id);
    const v = s ? String(s.state) : "\u2013";
    const n = Number(v);
    rows.push({ label, value: s ? (Number.isFinite(n) ? fmt(n) : v) + (s.attributes?.unit_of_measurement ? " " + s.attributes.unit_of_measurement : "") : "\u2013", color });
  };
  const temperatures = (label, id, show, color) => {
    if (!show || !id) return;
    const v = temp(id);
    rows.push({ label, value: v === null ? "\u2013" : fmt(v) + " \xB0C", color });
  };
  temperatures("Vorlauf", c.supply, c.showSupply !== false, "#ff967e");
  temperatures("R\xFCcklauf", c.return, c.showReturn !== false, "#81c8ff");
  if (c.showDelta !== false && c.supply && c.return) {
    const a = temp(c.supply), b = temp(c.return);
    rows.push({ label: "Spreizung \u0394T", value: a === null || b === null ? "\u2013" : fmt(a - b) + " K", color: "#e5eff9" });
  }
  if (c.showStatus !== false && c.status) {
    const s = state(c.status), v = s ? String(s.state).toLowerCase() : "", pump = /^(switch|input_boolean|fan)\./.test(c.status);
    let active = null;
    if (["on", "heating", "running", "active", "flowing"].includes(v)) active = true;
    else if (["off", "idle", "stopped", "inactive", "not_flowing"].includes(v)) active = false;
    else if (v !== "" && Number.isFinite(Number(v))) active = Number(v) > 0;
    rows.push({ label: pump ? "Pumpe" : "Fluss / Status", value: active === null ? s ? String(s.state) : "\u2013" : pump ? active ? "L\xE4uft" : "Aus" : active ? "Aktiv" : "Inaktiv", color: active === null ? "#e5eff9" : active ? "#79dfba" : "#aab8c7", dot: active });
  }
  number(c.rate, "Durchfluss", c.showRate, "#e5eff9");
  temperatures("Oben", t.top, c.showTop, "#ff967e");
  temperatures("Mitte", t.middle, c.showMiddle, "#e5eff9");
  temperatures("Unten", t.bottom, c.showBottom, "#81c8ff");
  number(c.extra, c.extraLabel || "Zusatzwert", c.showExtra, "#e5eff9");
  for (const [i, rod] of (t.heaters ?? []).entries()) {
    if (!rod.entity) continue;
    const s = state(rod.entity);
    rows.push({ label: "Heizstab " + (i + 1), value: s ? hsHeaterActive(s.state) ? "Aktiv" : "Aus" : "\u2013", color: s && hsHeaterActive(s.state) ? "#ffad65" : "#aab8c7" });
  }
  return rows;
}
export function hsInfoLayout(c) {
  const width = Math.max(0.75, Math.min(2, c.width ?? 1)), scale = Math.max(0.5, Math.min(2, c.scale ?? 1));
  return { width: Math.round(384 * width), base: 1.65 * scale * width, scaleFactor: scale * width, minPixels: 30 * scale * width, maxPixels: 300 * scale * width };
}
export function hsInfoWorldWidth(layout, distance, metersPerPixelAtUnitDepth, viewportWidth) {
  const pixelWorld = Math.max(1e-3, distance) * Math.max(1e-9, metersPerPixelAtUnitDepth);
  const maxPixels = Math.min(layout.maxPixels, 360, Math.max(1, viewportWidth) * 0.4);
  const minPixels = Math.min(layout.minPixels, maxPixels);
  const desired = 165 * layout.scaleFactor * Math.pow(0.01 / pixelWorld, 0.85);
  return pixelWorld * Math.max(minPixels, Math.min(maxPixels, desired));
}
export function hsInfoParts(rows, c) {
  const status = c.statusMode === "text" ? null : rows.find((r) => Object.prototype.hasOwnProperty.call(r, "dot")) ?? null;
  return { status, rows: status ? rows.filter((r) => r !== status) : rows };
}
export function Ta(i) {
  return { position: "inside", scale: 1, opacity: 0.85, offset: 0.12, levelName: false, decimals: 1, top: true, middle: true, bottom: true, ...i.badges };
}
export const TA = ["bottom", "middle", "top"];
export function Zb(i, t, e) {
  let n = TA[t], o = Ta(i);
  return !!n && o.position !== "off" && o[n] !== false && !!i[n] && e !== null && Number.isFinite(e);
}
export function thermalPortPoint(i, t) {
  let e = (t.angle + (i.rotation ?? 0)) * Math.PI / 180, n = i.diameter / 2 + 0.1;
  return { x: i.x + Math.sin(e) * n, z: i.z + Math.cos(e) * n, y: i.y + i.height * t.height / 100 + (i.kind === "solar_thermal" ? Math.cos(t.angle * Math.PI / 180) * n * Math.tan((i.pitch ?? 0) * Math.PI / 180) : 0), port: i.id + ":" + t.id };
}
export function hsPipeActive(pipe, states) {
  const pumps = (pipe.attachments ?? []).filter((a) => a.kind === "pump");
  const active = (id) => {
    const s = states[id]?.state;
    if (s == null || s === "") return false;
    return ["on", "heating", "running"].includes(s) || Number.isFinite(Number(s)) && Number(s) > 0;
  };
  return pumps.length ? pumps.some((p) => active(p.entity)) : !!pipe.entity && active(pipe.entity);
}
export function hsHeaterActive(state) {
  return state === "on" || state === "heating" || state === "running" || typeof state === "string" && state.trim() !== "" && Number.isFinite(Number(state)) && Number(state) > 0;
}
export function resolveThermalPoint(i, t) {
  if (i.port) {
    for (let e of t) for (let n of e.ports) if (i.port === e.id + ":" + n.id) return thermalPortPoint(e, n);
  }
  return i;
}
export function temperatureColor(i) {
  if (i === null || !Number.isFinite(i)) return [0.32, 0.37, 0.45];
  let t = [[10, [0.04, 0.1, 0.65]], [25, [0.06, 0.3, 0.95]], [35, [0.22, 0.58, 0.92]], [44, [0.78, 0.78, 0.95]], [45, [1, 0.88, 0.12]], [50, [1, 0.72, 0.05]], [60, [1, 0.32, 0.025]], [67, [1, 0.13, 0.025]], [68, [0.95, 0.025, 0.025]], [90, [0.65, 0.015, 0.025]]];
  for (let e = 1; e < t.length; e++) {
    let [n, o] = t[e], [r, s] = t[e - 1];
    if (i <= n) {
      let a = Math.max(0, (i - r) / (n - r));
      return [s[0] + (o[0] - s[0]) * a, s[1] + (o[1] - s[1]) * a, s[2] + (o[2] - s[2]) * a];
    }
  }
  return t[t.length - 1][1];
}
export const Fd = (i) => i === "supply" ? "#ff633f" : i === "return" ? "#329bff" : "#aab8ca";
export function Dd(i) {
  if (!i || !i.trim()) return null;
  let t = Number(i);
  return Number.isFinite(t) ? t : null;
}
