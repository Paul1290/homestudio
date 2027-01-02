import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Building } from "./model.ts";
import { composeSite, placePoint, siteOwner } from "./site.ts";
import { fieldFace, fieldModules, roofFaces, roofToSectionsKeeping, windowAsField } from "./solar.ts";

function house(): Building {
  const eg = newFloor("eg", "EG", 0);
  eg.rooms = [{ id: "wohnen", name: "Wohnen", area_id: null, points: [[0, 0], [6, 0], [6, 4], [0, 4]], floor_material: "wood" }];
  return { ...emptyBuilding(), floors: [eg, newFloor("og", "OG", 2.75)] };
}

function garden(): Building {
  const gh = newFloor("gh", "Gartenhaus", 0);
  gh.rooms = [{ id: "werk", name: "Werkstatt", area_id: "garten", points: [[0, 0], [4, 0], [4, 3], [0, 3]], floor_material: "wood" }];
  gh.openings = [{ id: "tuer", room_id: "werk", edge: 0, offset: 1, width: 0.9, type: "door" } as never];
  gh.furniture = [{ id: "bank", type: "workbench", x: 1, z: 1, rotation: 0 } as never];
  gh.placements = [{ entity_id: "light.werk", x: 2, z: 1.5, rotation: 0 } as never];
  return { ...emptyBuilding(), floors: [gh] };
}

test("a point turns clockwise in the plan like the editor's 90° turn, then moves to its place", () => {
  assert.deepEqual(placePoint([1, 0], { on: true, x: 10, y: 5, rot: 90 }), [10, 6]);
  assert.deepEqual(placePoint([0, 1], { on: true, x: 10, y: 5, rot: 90 }), [9, 5]);
  assert.deepEqual(placePoint([2, 3], { on: true, x: 0, y: 0, rot: 0 }), [2, 3]);
});

test("the garden house joins the house's ground floor at its place, its ids prefixed with its plan", () => {
  const b = composeSite(house(), [{ id: "pgarten", building: garden(), site: { on: true, x: 12, y: 8, rot: 90 } }]);
  assert.deepEqual(
    b.floors.map((f) => f.id),
    ["eg", "og"],
  );
  const eg = b.floors[0];
  assert.deepEqual(
    eg.rooms.map((r) => r.id),
    ["wohnen", "pgarten:werk"],
  );
  // (0,0) → (12,8), (4,0) → (12,12)
  assert.deepEqual(eg.rooms[1].points.slice(0, 2), [
    [12, 8],
    [12, 12],
  ]);
  const door = eg.openings.find((o) => o.id === "pgarten:tuer")!;
  assert.equal(door.room_id, "pgarten:werk");
  const bench = eg.furniture.find((m) => m.id === "pgarten:bank")!;
  assert.deepEqual([bench.x, bench.z, bench.rotation], [11, 9, 90]);
  // a device keeps its entity, it only stands elsewhere
  assert.deepEqual(eg.placements.at(-1), { entity_id: "light.werk", x: 10.5, z: 10, rotation: 90 });
  // the house is left as it was
  assert.equal(house().floors[0].rooms.length, 1);
});

test("a plan not on the property (a holiday flat) stays out; a floor at a height of its own is a floor of its own", () => {
  const flat = garden();
  flat.floors[0].elevation = 6;
  const b = composeSite(house(), [
    { id: "pferien", building: garden(), site: null },
    { id: "pturm", building: flat, site: { on: true, x: 0, y: 20, rot: 0 } },
  ]);
  assert.deepEqual(
    b.floors.map((f) => f.id),
    ["eg", "og", "pturm:gh"],
  );
});

test("a tapped room of the property view belongs to its plan", () => {
  assert.deepEqual(siteOwner("pgarten:werk", "main"), { plan: "pgarten", id: "werk" });
  assert.deepEqual(siteOwner("wohnen", "main"), { plan: "main", id: "wohnen" });
});

test("every building keeps its own roof: both become sections, the garden house's turned and moved with it", () => {
  const h = house();
  h.settings.roof = { ...h.settings.roof, type: "gable", pitch: 35, overhang: 0.4 };
  const g = garden();
  g.settings.roof = { ...g.settings.roof, type: "gable", pitch: 30, overhang: 0.3 };
  const b = composeSite(h, [{ id: "pgarten", building: g, site: { on: true, x: 12, y: 8, rot: 90 } }]);
  const secs = b.settings.roof.sections ?? [];
  assert.equal(b.settings.roof.type, "custom");
  assert.ok(secs.some((x) => !x.id.startsWith("pgarten:")), "the house's own roof");
  const own = secs.filter((x) => x.id.startsWith("pgarten:"));
  assert.ok(own.length >= 1, "the garden house's roof");
  // turned by 90° about its origin and moved: its pivot lies at the garden house's place
  assert.equal(own[0].rotation, 90);
  assert.ok(own[0].pivot![0] > 9 && own[0].pivot![0] < 12.5, String(own[0].pivot));
  // a plan without a roof brings none
  g.settings.roof = { ...g.settings.roof, type: "none" };
  const none = composeSite(h, [{ id: "pgarten", building: g, site: { on: true, x: 12, y: 8, rot: 90 } }]);
  assert.ok((none.settings.roof.sections ?? []).every((x) => !x.id.startsWith("pgarten:")));
});

test("a building without rooms brings no roof to the property: sections left from deleted rooms stay out (#986)", () => {
  // the main plan: rooms deleted, three sections left over; the new plan beside it has one room
  const h = house();
  for (const f of h.floors) f.rooms = [];
  h.settings.roof = { ...h.settings.roof, type: "custom", sections: [{ id: "roof_old", x0: 11, z0: 15, x1: 17, z1: 21, shape: "flat", axis: "z", eave_a: 5.5, eave_b: 5.5, pitch_a: 35, pitch_b: 35, base: 5.5 }] };
  const g = garden();
  g.settings.roof = { ...g.settings.roof, type: "flat", pitch: 35, overhang: 0.4 };
  const b = composeSite(h, [{ id: "pneu", building: g, site: { on: true, x: 0, y: 0, rot: 0 } }]);
  const secs = b.settings.roof.sections ?? [];
  assert.ok(!secs.some((x) => x.id === "roof_old"), "the empty main plan's leftover sections");
  assert.ok(secs.some((x) => x.id.startsWith("pneu:")), "the new plan's own roof");
});

test("thermal tanks, local pipes and cross-building endpoints follow placed buildings without mutating plans", () => {
  const h=house(),g=garden();
  const tank = {id:"tank",name:"Speicher",x:1,y:0,z:2,diameter:1,height:2,top:"sensor.top",middle:"",bottom:"",
    ports:[{id:"vl",name:"Vorlauf",height:100,angle:0,diameter:.05,role:"supply" as const}]};
  h.floors[0].thermal={tanks:[tank],pipes:[]};
  g.floors[0].thermal={tanks:[{...tank}],pipes:[{id:"local",name:"VL",role:"supply",diameter:.05,entity:"",points:[{x:1,y:2,z:2.6,port:"tank:vl"},{x:3,y:2,z:2.6}]}]};
  h.settings.homestudio_site_thermal=[{id:"net",name:"Haus → Garten",role:"supply",diameter:.05,entity:"",
    points:[{plan:"main",floor:"eg",tank:"tank",port:"vl"},{x:6,y:-.5,z:4},{plan:"pgarten",floor:"gh",tank:"tank",port:"vl"}]}];
  const original=JSON.stringify({h,g});
  const site={on:true,x:12,y:8,rot:90};
  const b=composeSite(h,[{id:"pgarten",building:g,site}]);
  const thermal=b.floors[0].thermal!;
  assert.deepEqual(thermal.tanks.map(t=>t.id),["tank","pgarten:tank"]);
  assert.deepEqual([thermal.tanks[1].x,thermal.tanks[1].z,thermal.tanks[1].rotation],[10,9,270]);
  assert.equal(thermal.pipes[0].points[0].port,"pgarten:tank:vl");
  const resolved=b.siteThermalPipes![0];
  assert.equal(resolved.hsEndpoints.length,2);
  assert.deepEqual(resolved.points[0],{x:1,y:2,z:2.6});
  assert.ok(Math.abs(resolved.points[2].x-9.4)<1e-8);
  assert.ok(Math.abs(resolved.points[2].z-9)<1e-8);
  assert.equal(resolved.points[2].y,2);
  assert.equal(composeSite(h,[{id:"pgarten",building:g,site:{...site,on:false}}]).siteThermalPipes!.length,0);
  assert.equal(JSON.stringify({h,g}),original);
});

test("automatic and custom roof collectors share their solar field’s face after site composition", () => {
  const h = house(), g = garden();
  const collector = {id:"collector",name:"Solar",kind:"solar_thermal" as const,x:2,y:3,z:1,diameter:1,height:.3,
    top:"",middle:"",bottom:"",ports:[]};
  for (const [plan,face] of [[h,"main:top"],[g,"shed:top"]] as const) {
    plan.floors[0].thermal={tanks:[{...collector,roof_face:face},{...collector,id:"garden"}],pipes:[]};
    plan.settings.roof={...plan.settings.roof,type:"flat",solar:[{face,id:"pv",u:0,v:0,portrait:true,cols:1,rows:1}]};
  }
  g.settings.roof.type="custom";
  g.settings.roof.sections=[{id:"shed",shape:"flat",x0:0,x1:4,z0:0,z1:3,base:3,axis:"x",eave_a:3,eave_b:3,pitch_a:0,pitch_b:0}];
  const b=composeSite(h,[{id:"out",building:g,site:{on:true,x:12,y:8,rot:90}}]);
  const tanks=b.floors[0].thermal!.tanks;
  const faces=b.settings.roof.solar!.map(f=>f.face);
  assert.deepEqual(faces,["roof_1:top","out:shed:top"]);
  assert.deepEqual(roofFaces(b).map(f=>f.key),faces);
  assert.deepEqual(tanks.map(t=>t.roof_face),[faces[0],undefined,faces[1],undefined]);
  assert.deepEqual(b.settings.roof.solar!.map(f=>f.id),["pv","out:pv"]);
  assert.equal(h.floors[0].thermal!.tanks[0].roof_face,"main:top");
  assert.equal(g.floors[0].thermal!.tanks[0].roof_face,"shed:top");
});

test("repeated site composition preserves custom roofs, ground and facade PV and prefixes a second gable",()=>{
  const h=house(),g=garden();
  const field={id:"panel",face:"main:b",u:0,v:0,portrait:true,cols:1,rows:1};
  h.settings.roof={...h.settings.roof,type:"custom",sections:[{
    id:"main",shape:"gable",x0:0,x1:6,z0:0,z1:4,base:3,axis:"x",eave_a:3,eave_b:3,pitch_a:35,pitch_b:35
  }],solar:[field,{...field,id:"ground",face:"ground"},{...field,id:"wall",face:"wall:eg:first"}]};
  g.settings.roof={...g.settings.roof,type:"gable",solar:[field]};
  const before=JSON.stringify([h,g]);
  for(let i=0;i<2;i++){
    const b=composeSite(h,[{id:"out",building:g,site:{on:true,x:12,y:8,rot:90}}]);
    assert.deepEqual(b.settings.roof.solar!.map(f=>f.face),["main:b","ground","wall:eg:first","out:roof_1:b"]);
    assert.ok(roofFaces(b).some(f=>f.key==="out:roof_1:b"));
    assert.equal(b.settings.roof.sections!.length,2);
    assert.equal(JSON.stringify([h,g]),before);
  }
});

test("on the property an automatic roof stays one roof on the highest floor, with its solar fields where they lay", () => {
  // two floors, the lower one bigger: proposed from the rooms, the lower floor got a roof of its own beside the
  // upper one, and the fields went onto whichever section came first
  const rect = (id: string, x0: number, z0: number, x1: number, z1: number) => ({ id, name: id, area_id: null, points: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]] as [number, number][], floor_material: "wood" as const });
  for (const type of ["gable", "flat"] as const) {
    const main: Building = { ...emptyBuilding(), floors: [{ ...newFloor("eg", "EG", 0), rooms: [rect("a", 0, 0, 12, 8), rect("b", 12, 2, 15, 6)] }, { ...newFloor("og", "OG", 2.75), rooms: [rect("c", 0, 0, 8, 8)] }] };
    const side = type === "flat" ? "top" : "b";
    main.settings.roof = { ...main.settings.roof, type, pitch: 30, overhang: 0.4, sections: [], solar: [{ id: "f", face: `main:${side}`, u: 1, v: 0.5, rows: 2, cols: 3, portrait: true }], windows: [{ id: "w", face: `main:${side}`, u: 6, v: 1 }] };
    const where = (b: Building) => {
      const faces = roofFaces(b);
      return [...b.settings.roof.solar!, ...b.settings.roof.windows!.map(windowAsField)].flatMap((f) => fieldModules(fieldFace(b, f, faces)!, f).flatMap((m) => m.corners));
    };
    const before = where(main);
    const site = composeSite(main, [{ id: "pgarten", building: garden(), site: { on: true, x: 20, y: 0, rot: 0 } }]);
    const own = site.settings.roof.sections!.filter((x) => !x.id.includes(":"));
    assert.equal(own.length, 1, type);
    assert.ok(own[0].base > 5 && own[0].x1 < 9, "on the upper floor only");
    const after = where(site);
    assert.equal(after.length, before.length);
    for (const c of before) assert.ok(after.some((d) => Math.hypot(d[0] - c[0], d[1] - c[1], d[2] - c[2]) < 0.003), `${type}: ${c}`);
    // the plan itself is untouched
    assert.equal(main.settings.roof.type, type);
    assert.equal(main.settings.roof.solar![0].face, `main:${side}`);
  }
});

test("roof attachments follow a rotated outbuilding without editing the source plan", () => {
  const h = house(), g = garden();
  g.settings.roof = { ...g.settings.roof, type: "gable", sections: [], pitch: 30, overhang: 0.2,
    solar: [{ id: "pv", face: "main:b", u: 0.3, v: 0.15, rows: 1, cols: 1, portrait: true }],
    windows: [{ id: "win", face: "main:a", u: 0.45, v: 0.2 }] };
  g.floors[0].thermal = { tanks: [{ id: "c", name: "ST", kind: "solar_thermal", x: 1, y: 3, z: 1,
    diameter: 1, height: 0.3, top: "", middle: "", bottom: "", ports: [], roof_face: "main:b" }], pipes: [] };
  const original = structuredClone(g);
  const corners = (b: Building) => {
    const faces = roofFaces(b), r = b.settings.roof;
    return [...r.solar!, ...r.windows!.map(windowAsField)].flatMap(f =>
      fieldModules(fieldFace(b, f, faces)!, f).flatMap(m => m.corners));
  };
  const before = corners(g);
  assert.equal(before.length, 8);
  for (const rot of [0, 37, 90]) {
    const site = { on: true, x: 18, y: 11, rot };
    const out = composeSite(h, [{ id: "secondary", building: g, site }]);
    assert.equal(out.settings.roof.windows![0].face, "secondary:roof_1:a");
    assert.equal(out.floors[0].thermal!.tanks[0].roof_face, "secondary:roof_1:b");
    const after = corners(out);
    for (const [x, y, z] of before) {
      const [wx, wz] = placePoint([x, z], site);
      assert.ok(after.some(([X, Y, Z]) => Math.hypot(wx - X, y - Y, wz - Z) < 0.004), "rotation " + rot);
    }
    assert.deepEqual(g, original);
  }
  roofToSectionsKeeping(g, () => "new");
  assert.equal(g.floors[0].thermal!.tanks[0].roof_face, "new:b");
});
