// HomeStudio thermal models, migrated from the shipped 3D implementation.
// Three constructors are supplied by the viewer; no duplicate Three runtime.
import { thermalPrimitives } from "./thermal-primitives.js";
import { hsPipeAt } from "../site-thermal-geometry.ts";
export function makeThermalLayer(lib) {
  const {Vector3,Mesh,Group,MeshBasicMaterial,Sprite,CanvasTexture,SpriteMaterial,Float32BufferAttribute,SRGBColorSpace}=lib;
  const {CylinderGeometry,TorusGeometry,BoxGeometry}=thermalPrimitives(lib);
function hsInfoRows(t, states) {
  const c = t.infoCard ?? {}, rows = [];
  const state = (id) => {
    const s = id && states[id];
    return s && s.state != null && !["unknown", "unavailable", ""].includes(String(s.state).trim()) ? s : null;
  };
  const temp = (id) => {
    const s = state(id);
    if (!s) return null;
    const n = Number(s.state), unit = s.attributes?.unit_of_measurement;
    if (!Number.isFinite(n)) return null;
    if (unit === "\xB0F") return (n - 32) * 5 / 9;
    if (unit === "K") return n - 273.15;
    if (unit && unit !== "\xB0C" && unit !== "C") return null;
    return n;
  };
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
function hsInfoLayout(c) {
  const width = Math.max(0.75, Math.min(2, c.width ?? 1)), scale = Math.max(0.5, Math.min(2, c.scale ?? 1));
  return { width: Math.round(384 * width), base: 1.65 * scale * width, scaleFactor: scale * width, minPixels: 30 * scale * width, maxPixels: 300 * scale * width };
}
function hsInfoWorldWidth(layout, distance, metersPerPixelAtUnitDepth, viewportWidth) {
  const pixelWorld = Math.max(1e-3, distance) * Math.max(1e-9, metersPerPixelAtUnitDepth);
  const maxPixels = Math.min(layout.maxPixels, 360, Math.max(1, viewportWidth) * 0.4);
  const minPixels = Math.min(layout.minPixels, maxPixels);
  const desired = 165 * layout.scaleFactor * Math.pow(0.01 / pixelWorld, 0.85);
  return pixelWorld * Math.max(minPixels, Math.min(maxPixels, desired));
}
function hsInfoParts(rows, c) {
  const status = c.statusMode === "text" ? null : rows.find((r) => Object.prototype.hasOwnProperty.call(r, "dot")) ?? null;
  return { status, rows: status ? rows.filter((r) => r !== status) : rows };
}
function Ta(i) {
  return { position: "inside", scale: 1, opacity: 0.85, offset: 0.12, levelName: false, decimals: 1, top: true, middle: true, bottom: true, ...i.badges };
}
var TA = ["bottom", "middle", "top"];
function Zb(i, t, e) {
  let n = TA[t], o = Ta(i);
  return !!n && o.position !== "off" && o[n] !== false && !!i[n] && e !== null && Number.isFinite(e);
}
function Id(i, t) {
  let e = (t.angle + (i.rotation ?? 0)) * Math.PI / 180, n = i.diameter / 2 + 0.1;
  return { x: i.x + Math.sin(e) * n, z: i.z + Math.cos(e) * n, y: i.y + i.height * t.height / 100 + (i.kind === "solar_thermal" ? Math.cos(t.angle * Math.PI / 180) * n * Math.tan((i.pitch ?? 0) * Math.PI / 180) : 0), port: i.id + ":" + t.id };
}
function hsPipeActive(pipe, states) {
  const pumps = (pipe.attachments ?? []).filter((a) => a.kind === "pump");
  const active = (id) => {
    const s = states[id]?.state;
    if (s == null || s === "") return false;
    return ["on", "heating", "running"].includes(s) || Number.isFinite(Number(s)) && Number(s) > 0;
  };
  return pumps.length ? pumps.some((p) => active(p.entity)) : !!pipe.entity && active(pipe.entity);
}
function hsHeaterActive(state) {
  return state === "on" || state === "heating" || state === "running" || typeof state === "string" && state.trim() !== "" && Number.isFinite(Number(state)) && Number(state) > 0;
}
function Kb(i, t) {
  if (i.port) {
    for (let e of t) for (let n of e.ports) if (i.port === e.id + ":" + n.id) return Id(e, n);
  }
  return i;
}
function Ld(i) {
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
var Fd = (i) => i === "supply" ? "#ff633f" : i === "return" ? "#329bff" : "#aab8ca";
function Dd(i) {
  if (!i || !i.trim()) return null;
  let t = Number(i);
  return Number.isFinite(t) ? t : null;
}
class ThermalLayer {
  group = new Group();
  tanks = [];
  flows = [];
  attachments = [];
  states = {};
  mode = "normal";
  constructor(t) {
    for (let e of t.tanks) this.addTank(e);
    for (let e of t.pipes) {
      let n = e.points.map((s) => Kb(s, t.tanks)).map((s) => new Vector3(s.x, s.y, s.z)), o = Fd(e.role), r = 0;
      for (let s = 1; s < n.length; s++) {
        const mesh = this.tube(this.group, n[s - 1], n[s], e.diameter / 2, o);
        if (mesh) mesh.userData.hsThermal = { kind: "pipe", id: e.id };
        r += n[s].distanceTo(n[s - 1]);
      }
      for (const att of e.attachments ?? []) this.addPipeAttachment(att, n, e.diameter, e.id);
      if (r > 0 && (e.entity || (e.attachments ?? []).some((a) => a.kind === "pump"))) for (let s = 0; s < Math.min(96, Math.max(2, Math.ceil(r / 1.1))); s++) {
        let a = new Mesh(new CylinderGeometry(Math.max(0.035, e.diameter * 0.95), Math.max(0.035, e.diameter * 0.95), 0.27, 12), new MeshBasicMaterial({ color: e.role === "return" ? 6543871 : e.role === "supply" ? 16753967 : 14281471, toneMapped: false }));
        this.group.add(a), this.flows.push({ mesh: a, path: n, length: r, offset: s * r / Math.min(96, Math.max(2, Math.ceil(r / 1.1))), entity: e.entity, pipe: e });
      }
    }
  }
  addPipeAttachment(att, path, diameter, pipeId) {
    const p = hsPipeAt(path, att.position);
    if (!p) return;
    const g = new Group();
    g.position.set(p.x, p.y, p.z);
    this.group.add(g);
    const axis = new Vector3(p.dx, p.dy, p.dz), rad = Math.max(0.045, diameter * 1.15);
    const mat = new MeshBasicMaterial({ color: att.kind === "pump" ? 5071732 : 10270405, toneMapped: false });
    const body = new Mesh(new CylinderGeometry(rad, rad, att.kind === "pump" ? rad * 2.5 : rad * 1.6, 16), mat);
    if (axis.lengthSq() > 0) body.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), axis.normalize());
    g.add(body);
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 288;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    const sprite = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
    sprite.scale.set(0.62, 0.2325, 1);
    sprite.userData.thermalBase = 0.62;
    sprite.position.y = rad + 0.16;
    sprite.renderOrder = 21;
    g.add(sprite);
    body.userData.hsThermal = sprite.userData.hsThermal = { kind: "pipe", id: pipeId, entity: att.entity };
    this.attachments.push({ att, body, canvas, texture, sprite, key: "" });
  }
  paintPipeAttachments(states) {
    for (const a of this.attachments) {
      const s = states[a.att.entity], active = a.att.kind === "pump" && hsPipeActive({ attachments: [a.att] }, states), valid = s && s.state !== "unknown" && s.state !== "unavailable", value = a.att.kind === "pump" ? valid ? active ? "L\xE4uft" : "Aus" : "\u2014" : valid ? s.state + (s.attributes?.unit_of_measurement ? " " + s.attributes.unit_of_measurement : "") : "\u2014", key = a.att.name + "|" + value + "|" + (a.att.color ?? "");
      if (key === a.key) continue;
      a.key = key;
      a.body.material.color.set(a.att.kind === "pump" ? active ? /^#[0-9a-f]{6}$/i.test(a.att.color ?? "") ? a.att.color : "#ffa52f" : "#4d6374" : "#9cb6c5");
      const ctx = a.canvas.getContext("2d");
      if (!ctx) continue;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 384, 144);
      ctx.beginPath();
      ctx.roundRect(12, 10, 360, 124, 30);
      ctx.fillStyle = "rgba(18,30,44,.88)";
      ctx.fill();
      ctx.strokeStyle = "rgba(170,207,230,.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#c7d7e5";
      ctx.font = "500 25px system-ui";
      ctx.fillText(a.att.name, 192, 40, 330);
      ctx.fillStyle = active ? a.body.material.color.getStyle() : "#f5f8fc";
      ctx.font = "600 42px system-ui";
      ctx.fillText(value, 192, 91, 330);
      a.texture.needsUpdate = true;
    }
  }
  tube(t, e, n, o, r) {
    let s = n.clone().sub(e);
    if (s.length() < 1e-3) return;
    let a = new Mesh(new CylinderGeometry(o, o, s.length(), 12), new MeshBasicMaterial({ color: r }));
    a.position.copy(e).add(n).multiplyScalar(0.5), a.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), s.normalize()), t.add(a);
    return a;
  }
  addTank(t) {
    if (t.kind && t.kind !== "storage") {
      this.addDevice(t);
      return;
    }
    let e = new Group();
    e.position.set(t.x, t.y, t.z), this.group.add(e);
    e.userData.hsThermal = { kind: "tank", id: t.id };
    let n = t.diameter / 2, o = t.height, r = new CylinderGeometry(n, n, o * 0.86, 40, 18), s = r.getAttribute("position");
    r.setAttribute("color", new Float32BufferAttribute(new Float32Array(s.count * 3), 3));
    let a = new Mesh(r, new MeshBasicMaterial({ vertexColors: true }));
    a.position.y = o * 0.5, e.add(a);
    const normals = r.getAttribute("normal"), shade = new Float32Array(normals.count * 2);
    for (let k = 0; k < normals.count; k++) {
      const light = normals.getZ(k) * 0.76 - normals.getX(k) * 0.65;
      shade[k * 2] = 0.71 + 0.25 * light;
      shade[k * 2 + 1] = 0.011 + 0.13 * Math.pow(Math.max(0, light), 18);
    }
    a.userData.studioShade = shade;
    let c = new MeshBasicMaterial({ color: 7637401 });
    for (let f of [o * 0.06, o * 0.94]) {
      let d = new Mesh(new CylinderGeometry(n * 0.99, n * 0.99, o * 0.12, 40), c);
      d.position.y = f, e.add(d);
    }
    const lid = new Mesh(new CylinderGeometry(n * 0.83, n * 0.88, Math.min(0.038, o * 0.035), 40), new MeshBasicMaterial({ color: 10005173 }));
    lid.position.y = o;
    e.add(lid);
    for (let f of [o * 0.08, o * 0.35, o * 0.65, o * 0.92]) {
      let d = new Mesh(new TorusGeometry(n + 8e-3, 0.016, 8, 40), c);
      d.rotation.x = Math.PI / 2, d.position.y = f, e.add(d);
    }
    for (let f of [0, 2.1, 4.2]) {
      let d = new Mesh(new CylinderGeometry(0.035, 0.045, 0.12, 12), c);
      d.position.set(Math.sin(f + (t.rotation ?? 0) * Math.PI / 180) * n * 0.7, 0.04, Math.cos(f + (t.rotation ?? 0) * Math.PI / 180) * n * 0.7), e.add(d);
    }
    for (let f of t.ports) {
      let d = Id(t, f), p = (f.angle + (t.rotation ?? 0)) * Math.PI / 180, b = d.y - t.y, m = new Vector3(Math.sin(p) * n, b, Math.cos(p) * n), g = new Vector3(d.x - t.x, b, d.z - t.z);
      this.tube(e, m, g, f.diameter / 2, Fd(f.role));
      let x = new Mesh(new CylinderGeometry(f.diameter * 0.85, f.diameter * 0.85, 0.045, 12), c);
      x.position.copy(g), x.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(Math.sin(p), 0, Math.cos(p))), e.add(x);
    }
    const heaters = (t.heaters ?? []).slice(0, 3).map((rod) => {
      const angle = (rod.angle + (t.rotation ?? 0)) * Math.PI / 180, unit = new Vector3(Math.sin(angle), 0, Math.cos(angle)), group = new Group();
      group.position.set(unit.x * n, o * rod.height / 100, unit.z * n);
      group.rotation.y = angle;
      e.add(group);
      group.userData.hsThermal = { kind: "tank", id: t.id, entity: rod.entity };
      const flange = new Mesh(new CylinderGeometry(0.065, 0.065, 0.045, 20), new MeshBasicMaterial({ color: 10267317 }));
      flange.rotation.x = Math.PI / 2;
      flange.position.z = 0.025;
      group.add(flange);
      const material = new MeshBasicMaterial({ color: 8622750, toneMapped: false });
      const segment = (from, to, r2) => {
        const delta = to.clone().sub(from), mesh = new Mesh(new CylinderGeometry(r2, r2, delta.length(), 12), material);
        mesh.position.copy(from).add(to).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), delta.normalize());
        group.add(mesh);
      };
      const points = [new Vector3(-0.026, 0, 0.048), new Vector3(-0.026, 0, 0.15), new Vector3(0.026, 0, 0.15), new Vector3(0.026, 0, 0.048)];
      for (let k = 1; k < points.length; k++) segment(points[k - 1], points[k], 0.012);
      const halo = new Mesh(new CylinderGeometry(0.075, 0.075, 0.025, 24), new MeshBasicMaterial({ color: 16743204, transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false }));
      halo.rotation.x = Math.PI / 2;
      halo.position.z = 0.056;
      halo.visible = false;
      group.add(halo);
      return { rod, material, halo };
    });
    let l = Ta(t), h = Array.from({ length: 3 }, (f, d) => {
      let p = document.createElement("canvas");
      p.width = 640, p.height = 288;
      let texture = new CanvasTexture(p);
      texture.colorSpace = SRGBColorSpace;
      let b = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: 1 })), m = Math.min(t.diameter * 0.7, t.height * 0.48) * l.scale;
      return b.scale.set(m, m * 144 / 320, 1), b.userData.thermalBase = m, b.position.set(0, o * (0.2 + 0.3 * d), n + 0.045), b.visible = false, b.renderOrder = 20, e.add(b), { sprite: b, canvas: p, key: "" };
    }), u = { tank: t, body: a, values: [null, null, null], target: [null, null, null], badges: h, heaters };
    this.tanks.push(u), this.paint(u);
    if (t.infoCard?.enabled) this.addInfoCard(u, e);
  }
  addDevice(t) {
    const g = new Group();
    g.position.set(t.x, t.y, t.z);
    this.group.add(g);
    g.userData.hsThermal = { kind: "tank", id: t.id };
    const model = new Group();
    model.rotation.y = (t.rotation ?? 0) * Math.PI / 180;
    g.add(model);
    const d = t.diameter, h = t.height, kind = t.kind, metal = 4609380, dark = 1647406, light = 11451332, accent = 6072267;
    const box = (parent, w, y, z, x, yy, zz, color) => {
      const a = new Mesh(new BoxGeometry(Math.max(0.01, w), Math.max(0.01, y), Math.max(0.01, z)), new MeshBasicMaterial({ color }));
      a.position.set(x, yy, zz);
      parent.add(a);
      return a;
    };
    const cylinder = (parent, r, len, x, y, z, color, front = false) => {
      const a = new Mesh(new CylinderGeometry(r, r, len, 24), new MeshBasicMaterial({ color }));
      a.position.set(x, y, z);
      if (front) a.rotation.x = Math.PI / 2;
      parent.add(a);
      return a;
    };
    const screen = (parent, x, y, z, w = 0.2) => {
      box(parent, w, 0.085, 0.025, x, y, z, dark);
      box(parent, w * 0.66, 0.033, 0.031, x, y, z + 0.016, accent);
    };
    if (kind === "solar_thermal") {
      const plate = new Group();
      plate.position.y = h * 0.5;
      plate.rotation.x = -(t.pitch ?? 0) * Math.PI / 180;
      model.add(plate);
      const w = d * 0.86, depth = d * 0.83;
      box(plate, w, 0.075, depth, 0, 0, 0, metal);
      box(plate, w * 0.92, 0.025, depth * 0.94, 0, 0.047, 0, 2374483);
      for (let k = 0; k < 8; k++) {
        const x = (-0.42 + k * 0.12) * w;
        box(plate, w * 0.065, 0.012, depth * 0.85, x, 0.068, 0, 4683410);
      }
      for (const z of [-depth * 0.42, depth * 0.42]) box(plate, w * 0.94, 0.032, 0.045, 0, 0.069, z, 9350076);
    } else if (kind === "heat_pump") {
      const w = d * 0.86, z = d * 0.52;
      box(model, w, h * 0.9, z, 0, h * 0.48, 0, light);
      box(model, w * 0.94, h * 0.76, 0.03, 0, h * 0.48, z / 2 + 0.016, dark);
      for (const x of [-w * 0.23, w * 0.23]) {
        const r = Math.min(w * 0.2, h * 0.3);
        cylinder(model, r, 0.035, x, h * 0.49, z / 2 + 0.045, 3162445, true);
        for (let k = 0; k < 5; k++) {
          const a = box(model, r * 0.3, r * 1.35, 0.025, x, h * 0.49, z / 2 + 0.07, 7177106);
          a.rotation.z = k * Math.PI / 5;
        }
        cylinder(model, r * 0.16, 0.04, x, h * 0.49, z / 2 + 0.08, metal, true);
      }
      for (const x of [-w * 0.36, w * 0.36]) box(model, 0.1, h * 0.08, z * 0.85, x, h * 0.04, 0, metal);
    } else {
      const w = d * 0.72, z = d * 0.65, front = z / 2 + 0.025, base = kind === "fireplace" ? 3685442 : kind === "gas" ? 14870249 : kind === "pellet" ? 9019050 : kind === "wood_gasifier" ? 6519690 : 12100754;
      box(model, w, h * 0.92, z, 0, h * 0.48, 0, base);
      box(model, w * 0.94, h * 0.055, z * 0.97, 0, h * 0.055, 0, metal);
      if (kind === "fireplace") {
        box(model, w * 0.8, h * 0.53, 0.04, 0, h * 0.52, front, dark);
        box(model, w * 0.6, h * 0.35, 0.045, 0, h * 0.52, front + 0.024, 6303520);
        for (let k = 0; k < 3; k++) box(model, w * 0.1, h * (0.15 + k * 0.045), 0.018, (k - 1) * w * 0.15, h * 0.43, front + 0.05, 15109175);
        cylinder(model, d * 0.1, h * 0.2, 0, h * 0.99, 0, metal);
      } else if (kind === "wood_gasifier") {
        for (const yy of [0.35, 0.67]) {
          box(model, w * 0.78, h * 0.24, 0.04, 0, h * yy, front, dark);
          box(model, w * 0.2, 0.035, 0.035, w * 0.22, h * yy, front + 0.04, light);
        }
        screen(model, 0, h * 0.88, front + 0.03);
        cylinder(model, d * 0.085, h * 0.14, 0, h * 0.98, -z * 0.22, metal);
      } else if (kind === "pellet") {
        box(model, w * 0.6, h * 0.54, 0.04, -w * 0.12, h * 0.43, front, dark);
        box(model, w * 0.24, h * 0.8, z * 0.97, w * 0.37, h * 0.48, 0, metal);
        box(model, w * 0.23, 0.045, z, w * 0.37, h * 0.9, 0, light);
        screen(model, -w * 0.12, h * 0.87, front + 0.03);
      } else if (kind === "gas") {
        screen(model, 0, h * 0.22, front + 0.025);
        for (let k = 0; k < 4; k++) cylinder(model, d * 0.025, h * 0.09, (k - 1.5) * w * 0.15, h * 0.02, 0, metal);
        cylinder(model, d * 0.075, h * 0.15, 0, h * 0.98, 0, metal);
      } else {
        box(model, w * 0.74, h * 0.54, 0.035, 0, h * 0.51, front, metal);
        cylinder(model, d * 0.12, z * 0.14, 0, h * 0.39, front + 0.04, dark, true);
        screen(model, 0, h * 0.82, front + 0.02);
      }
    }
    for (const p of t.ports) {
      const end = Id(t, p), a = (p.angle + (t.rotation ?? 0)) * Math.PI / 180, by = end.y - t.y;
      const from = new Vector3(Math.sin(a) * d * 0.2, by, Math.cos(a) * d * 0.2), to = new Vector3(end.x - t.x, by, end.z - t.z);
      this.tube(g, from, to, p.diameter / 2, Fd(p.role));
      const collar = new Mesh(new CylinderGeometry(p.diameter * 0.85, p.diameter * 0.85, 0.045, 12), new MeshBasicMaterial({ color: metal }));
      collar.position.copy(to);
      collar.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(Math.sin(a), 0, Math.cos(a)));
      g.add(collar);
    }
    const settings = Ta(t), badges = Array.from({ length: 3 }, (_, k) => {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 288;
      const texture = new CanvasTexture(canvas);
      texture.colorSpace = SRGBColorSpace;
      const sprite = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: 1 })), width = Math.min(d * 0.7, Math.max(0.42, h * 0.48)) * settings.scale;
      sprite.scale.set(width, width * 144 / 320, 1);
      sprite.userData.thermalBase = width;
      sprite.position.set(0, h * (0.2 + 0.3 * k), d * 0.5 + 0.045);
      sprite.visible = false;
      sprite.renderOrder = 20;
      g.add(sprite);
      return { sprite, canvas, key: "" };
    });
    const record = { tank: t, body: null, values: [null, null, null], target: [null, null, null], badges };
    this.tanks.push(record);
    if (t.infoCard?.enabled) this.addInfoCard(record, g);
  }
  paint(t) {
    if (!t.body) return;
    let e = t.body.geometry.getAttribute("color"), n = t.body.geometry.getAttribute("position"), o = t.values;
    const known = o.map((v, i) => ({ v, i })).filter((p) => p.v !== null && Number.isFinite(p.v));
    const tempAt = (x) => {
      if (!known.length) return null;
      const lower=known.filter((p)=>p.i<=x),lo2=lower[lower.length-1]??known[0],hi=known.find((p)=>p.i>=x)??known[known.length-1];
      return lo2.i === hi.i ? lo2.v : lo2.v + (hi.v - lo2.v) * (x - lo2.i) / (hi.i - lo2.i);
    };
    for (let r = 0; r < n.count; r++) {
      let s = Math.max(0, Math.min(1, n.getY(r) / (t.tank.height * 0.86) + 0.5)) * 2, a = Ld(tempAt(s));
      const light = t.body.userData?.studioShade, scale = light?.[2 * r] ?? 1, shine = light?.[2 * r + 1] ?? 0;
      e.setXYZ(r, a[0] * scale + shine, a[1] * scale + shine, a[2] * scale + shine);
    }
    e.needsUpdate = true;
  }
  paintBadges(t) {
    const settings = Ta(t.tank);
    for (let n = 0; n < 3; n++) {
      const badge = t.badges[n], value = t.target[n];
      badge.sprite.visible = Zb(t.tank, n, value);
      if (!badge.sprite.visible || value === null) continue;
      const label = ["Unten", "Mitte", "Oben"][n], reading = value.toFixed(settings.decimals).replace(".", ",") + " \xB0C";
      const key = reading + "|" + (settings.levelName ? label : "") + "|" + settings.opacity;
      if (key === badge.key) continue;
      const ctx = badge.canvas.getContext("2d");
      if (!ctx) continue;
      badge.key = key;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 320, 144);
      ctx.save();
      ctx.globalAlpha = settings.opacity;
      ctx.beginPath();
      ctx.roundRect(16, 26, 288, 92, 28);
      ctx.fillStyle = "rgba(18,30,44,.86)";
      ctx.fill();
      ctx.strokeStyle = "rgba(170,207,230,.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#f5f8fc";
      ctx.font = "600 48px system-ui, sans-serif";
      ctx.fillText(reading, 160, settings.levelName ? 85 : 73, 248);
      if (settings.levelName) {
        ctx.fillStyle = "#c7d7e5";
        ctx.font = "500 23px system-ui, sans-serif";
        ctx.fillText(label, 160, 47, 248);
      }
      badge.sprite.material.map.needsUpdate = true;
    }
  }
  addInfoCard(record, parent) {
    const canvas = document.createElement("canvas");
    canvas.width = 1152;
    canvas.height = 256;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    // CanvasTexture defaults to linear magnification and trilinear mipmaps.
    texture.generateMipmaps = true;
    const sprite = new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: 1 }));
    const layout = hsInfoLayout(record.tank.infoCard);
    sprite.scale.set(layout.base, layout.base * 0.7, 1);
    sprite.userData.thermalBase = layout.base;
    sprite.renderOrder = 22;
    sprite.visible = false;
    parent.add(sprite);
    record.info = { canvas, texture, sprite, key: "", valid: false, aspect: 0.7, layout };
  }
  paintInfoCard(record) {
    const info = record.info;
    if (!info) return;
    const c = record.tank.infoCard, parts = hsInfoParts(hsInfoRows(record.tank, this.states), c), rows = parts.rows, status = parts.status, title = c.showName === false ? "" : c.title || record.tank.name || "W\xE4rme";
    info.valid = rows.length > 0 || !!status;
    if (!info.valid) {
      info.sprite.visible = false;
      return;
    }
    const layout = hsInfoLayout(c), width = layout.width, header = !!(title || status), height = 24 + (header ? 47 : 0) + rows.length * 39 + 12;
    const key = JSON.stringify([title, rows, status, c.opacity, width]);
    if (key === info.key) return;
    info.key = key;
    info.layout = layout;
    info.aspect = height / width;
    const density = 3;
    if (info.canvas.width !== width * density) info.canvas.width = width * density;
    if (info.canvas.height !== height * density) info.canvas.height = height * density;
    const ctx = info.canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(density, 0, 0, density, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.globalAlpha = c.opacity ?? 0.85;
    ctx.beginPath();
    ctx.roundRect(5, 5, width - 10, height - 10, 23);
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(35,51,67,.96)");
    gradient.addColorStop(1, "rgba(12,21,34,.91)");
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(182,215,237,.56)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
    ctx.textBaseline = "middle";
    let y = 24;
    if (header) {
      if (title) {
        ctx.font = "600 23px system-ui, sans-serif";
        ctx.textAlign = "left";
        ctx.fillStyle = "#f1f6fc";
        ctx.fillText(title, 23, y + 5, width - (status ? 90 : 46));
      }
      if (status) {
        const x = width - 35, cy = y + 5;
        ctx.save();
        ctx.translate(x, cy);
        ctx.fillStyle = status.dot === true ? "rgba(121,223,186,.14)" : "rgba(170,184,199,.10)";
        ctx.strokeStyle = status.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (status.dot === null) {
          ctx.fillStyle = status.color;
          ctx.textAlign = "center";
          ctx.font = "600 20px system-ui";
          ctx.fillText("?", 0, 1);
        } else {
          ctx.fillStyle = status.color;
          ctx.beginPath();
          ctx.moveTo(-5, -6);
          ctx.lineTo(7, 0);
          ctx.lineTo(-5, 6);
          ctx.closePath();
          ctx.fill();
          if (!status.dot) {
            ctx.strokeStyle = "#263546";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(-10, -10);
            ctx.lineTo(10, 10);
            ctx.stroke();
            ctx.strokeStyle = status.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-10, -10);
            ctx.lineTo(10, 10);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      y += 45;
    }
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (i > 0 || header) {
        ctx.strokeStyle = "rgba(180,210,231,.15)";
        ctx.beginPath();
        ctx.moveTo(23, y - 13);
        ctx.lineTo(width - 23, y - 13);
        ctx.stroke();
      }
      ctx.textAlign = "left";
      ctx.font = "500 20px system-ui, sans-serif";
      ctx.fillStyle = "#c6d6e5";
      ctx.fillText(r.label, 23, y + 4, (width - 58) * 0.54);
      ctx.textAlign = "right";
      ctx.font = "600 24px system-ui, sans-serif";
      ctx.fillStyle = r.color;
      ctx.fillText(r.value, width - 23, y + 4, (width - 58) * 0.46);
      y += 39;
    }
    info.sprite.scale.y = info.sprite.scale.x * info.aspect;
    info.texture.needsUpdate = true;
  }
  placeInfoCard(record, camera, occluded, projection) {
    const info = record.info;
    if (!info) return;
    const sprite = info.sprite, c = record.tank.infoCard;
    if (!info.valid) {
      sprite.visible = false;
      return;
    }
    const parent = sprite.parent;
    parent.updateWorldMatrix(true, false);
    const cam = parent.worldToLocal(camera.clone()), len = Math.hypot(cam.x, cam.z), x = len > 1e-3 ? cam.x / len : 0, z = len > 1e-3 ? cam.z / len : 1;
    const layout = hsInfoLayout(c), side = c.position === "left" ? -1 : 1;
    const place = (size) => {
      sprite.scale.set(size, size * info.aspect, 1);
      const offset = side * (record.tank.diameter / 2 + size / 2 + (c.offset ?? 0.25));
      sprite.position.set(z * offset + x * 0.08, record.tank.height * 0.5, -x * offset + z * 0.08);
    };
    const depth = (world) => projection?.forward ? Math.max(1e-3, world.sub(camera).dot(projection.forward)) : world.distanceTo(camera);
    const widthAt = (world) => hsInfoWorldWidth(layout, depth(world), projection.metersPerPixel, projection.viewportWidth);
    place(projection ? widthAt(parent.localToWorld(new Vector3(0, record.tank.height * 0.5, 0))) : layout.base);
    if (projection) place(widthAt(sprite.getWorldPosition(new Vector3())));
    sprite.visible = !occluded?.(sprite.getWorldPosition(new Vector3()));
  }
  scaleChip(sprite, camera) {
    const world = sprite.getWorldPosition(new Vector3()), distance = world.distanceTo(camera), base = sprite.userData.thermalBase ?? 0.62, aspect = sprite.scale.y / sprite.scale.x, scale = Math.max(base, Math.min(distance * 0.085, base * 12));
    sprite.scale.set(scale, scale * aspect, 1);
  }
  placeBadges(t, e) {
    let n = t.tank, o = Ta(n), r = n.diameter / 2, s = e.x - n.x, a = e.z - n.z, c = Math.hypot(s, a), l = c > 1e-3 ? s / c : 0, h = c > 1e-3 ? a / c : 1;
    for (let u = 0; u < 3; u++) {
      let f = t.badges[u].sprite;
      if (!f.visible) continue;
      let d = o.position === "left" ? -1 : o.position === "right" ? 1 : 0, p = d * (r + f.scale.x / 2 + o.offset), b = d === 0 ? r + 0.045 : r * 0.25 + 0.045;
      f.position.set(l * b + h * p, n.height * 0.5 + (u - 1) * Math.max(n.height * 0.3, f.scale.y * 1.03), h * b - l * p);
    }
  }
  update(t, e) {
    this.states = t, this.mode = e, this.group.visible = e !== "off";
    for (let n of this.tanks) {
      n.target = [n.tank.bottom, n.tank.middle, n.tank.top].map((o) => o ? Dd(t[o]?.state) : null);
      this.paintBadges(n);
      this.paintInfoCard(n);
      for (const h of n.heaters ?? []) {
        const active = hsHeaterActive(t[h.rod.entity]?.state);
        h.material.color.set(active ? 16744484 : 8622750);
        h.halo.visible = active;
      }
    }
    this.paintPipeAttachments(t);
    this.step(0, 1);
  }
  step(t, e, n, occluded, projection) {
    if (this.mode === "off") return false;
    let o = false;
    if (n) {
      for (const a of this.attachments) {
        this.scaleChip(a.sprite, n);
        a.sprite.visible = !occluded?.(a.sprite.parent.getWorldPosition(new Vector3()));
      }
      for (const r of this.tanks) for (let k = 0; k < r.badges.length; k++) {
        const b = r.badges[k];
        this.scaleChip(b.sprite, n);
        b.sprite.visible = Zb(r.tank, k, r.target[k]) && !occluded?.(b.sprite.parent.localToWorld(new Vector3(0, r.tank.height * (0.2 + 0.3 * k), 0)));
      }
    }
    for (let r of this.tanks) {
      let s = false;
      r.values = r.values.map((a, c) => {
        let l = r.target[c];
        return l === null || a === null || Math.abs(a - l) < 0.03 ? (s = s || a !== l, l) : (s = true, o = true, a + (l - a) * Math.min(1, e / 400));
      }), s && this.paint(r), n && (this.placeBadges(r, n), this.placeInfoCard(r, n, occluded, projection));
    }
    for (let r of this.flows) {
      let a = hsPipeActive(r.pipe, this.states);
      if (r.mesh.visible = a, !a) continue;
      o = true;
      let c = (t * 8e-4 + r.offset) % r.length;
      if (r.pipe.direction === "reverse") c = r.length - c;
      for (let l = 1; l < r.path.length; l++) {
        let h = r.path[l - 1], u = r.path[l], f = h.distanceTo(u);
        if (!(f < 1e-3)) {
          if (c <= f) {
            r.mesh.position.copy(h).lerp(u, c / f), r.mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), u.clone().sub(h).multiplyScalar(r.pipe.direction === "reverse" ? -1 : 1).normalize());
            break;
          }
          c -= f;
        }
      }
    }
    return o;
  }
  dispose() {
    let t = /* @__PURE__ */ new Set();
    this.group.traverse((e) => {
      if(e instanceof Mesh){e.geometry.dispose();t.add(e.material);}else if(e instanceof Sprite){e.material.map?.dispose();t.add(e.material);}
    });
    for (let e of t) e.dispose();
    this.group.removeFromParent();
  }
};

return ThermalLayer;
}
