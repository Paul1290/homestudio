// Dashboard groups are a view of the existing physical floors. No floor IDs,
// geometry, devices, or elevations are changed. Explicit names also allow
// unrelated editor names to be grouped, or an automatic group to be overridden.
type Level = {id: string; name: string; elevation: number; display_level?: string | null};
export interface FloorGroup<T extends Level> { name: string; primary: T; floors: T[] }
const key = (name: string) => name.trim().normalize("NFC").toLocaleLowerCase("de");
const splitSuffix = /\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;
export function floorGroups<T extends Level>(floors: readonly T[]): FloorGroup<T>[] {
  const names = new Set(floors.map(f => key(f.display_level?.trim() || f.name)));
  const groups = new Map<string, FloorGroup<T>>();
  for (const floor of [...floors].sort((a,b)=>a.elevation-b.elevation)) {
    const original = floor.name.trim() || "Etage";
    const base = original.replace(splitSuffix, "").trim();
    const name = floor.display_level?.trim() || (base !== original && names.has(key(base)) ? base : original);
    const id = key(name);
    const group = groups.get(id);
    if (group) {
      group.floors.push(floor);
      if (key(original)===id && key(group.primary.name)!==id) {
        group.primary=floor;
        group.name=name;
      }
    } else groups.set(id,{name,primary:floor,floors:[floor]});
  }
  return [...groups.values()];
}

// composeSite can merge physical floor meshes at the same elevation. Find the
// scene floor using a room ID, not the composed floor's display name.
export function mappedFloorId<T extends {id:string;rooms:readonly {id:string}[]}>(floor:T, planId:string|null, scene:readonly T[]):string {
  if (!planId || planId==="main") return floor.id;
  const id=planId+":"+floor.id, room=floor.rooms[0];
  return scene.find(f=>f.id===id || room && f.rooms.some(r=>r.id===planId+":"+room.id))?.id ?? id;
}
