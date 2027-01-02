import { binOut, fetchPickups, pickupsOf, sensorDays, wasteMatches, type Pickup, type WasteKind } from "./household.ts";
import type { Furniture } from "./model.ts";
import type { HomeAssistant } from "./types.ts";

export const validSource = (id: string) => /^(calendar|sensor)\.[a-z0-9_]+$/.test(id) && id.length <= 255;
const wasteName = /(?:^calendar[.](?:abfall|muell|mull|waste)(?: |$)|m[üu]e?ll(?:abfuhr|kalender|tonne)|abfall(?:kalender|wirtschaft|abfuhr)|waste[ _-]?collection|rest(?:müll|mue?ll|abfall)|bio(?:müll|mue?ll|abfall|tonne)|altpapier|papiertonne|gelb(?:e|er)[ _-]?(?:tonne|sack)|wertstofftonne)/i;
const kinds: [WasteKind, string, string][] = [
  ["rest","Restmüll","#939aa5"], ["bio","Bioabfall","#a8ba71"], ["paper","Papier","#69abef"],
  ["plastic","Gelbe Tonne","#efc34c"], ["glass","Glas","#67c7ab"], ["garden","Grünschnitt","#77c06b"],
  ["recycling","Wertstoffe","#ecad53"], ["other","Abfuhr","#a5b3c5"],
];

export function wasteSources(hass: HomeAssistant, selected: string[], bins: Furniture[]): string[] {
  const configured = selected.length ? selected : bins.map(f => f.bin_source).filter((id): id is string => typeof id === "string" && validSource(id));
  if (configured.length) return [...new Set(configured.filter(validSource))].slice(0,12);
  // Only recognise dedicated collection entities. Never inspect all calendars for matches.
  const ids = Object.keys(hass.states).filter(id => validSource(id) && wasteName.test(id+" "+(hass.states[id].attributes.friendly_name ?? "")));
  const calendars = ids.filter(id => id.startsWith("calendar."));
  return (calendars.length ? calendars : ids).slice(0,12);
}

export interface Collection {
  day: Date;
  days: number;
  label: string;
  color: string;
  key: string;
  out: boolean;
}

export function wasteSchedule(hass: HomeAssistant, ids: string[], bins: Furniture[], events: Map<string,Pickup[]>, now: Date) {
  const result = new Map<string,Collection>();
  const today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate()+1);
  for (const id of ids) {
    const state = hass.states[id], a = state?.attributes;
    if (!state || state.state==="unavailable" || (state.state==="unknown" && !events.has(id))) continue;
    const name = String(a.friendly_name || id.split(".")[1].replaceAll("_"," "));
    const matches = bins.filter(f => f.bin_source === id);
    const calendar = id.startsWith("calendar.");
    let pickups: Pickup[];
    if (calendar) {
      pickups = events.get(id) ?? (typeof a.start_time === "string" ?
        pickupsOf([{start:a.start_time,summary:String(a.message || name)}]) : []);
    } else {
      const days = sensorDays(state,now);
      if (days == null || !Number.isFinite(days) || days < 0 || days > 366) continue;
      const day = new Date(today);
      day.setDate(day.getDate()+Math.round(days));
      pickups = [{day,summary:String(a.types || a.type || name)+" "+state.state}];
    }
    for (const {day,summary} of pickups) {
      if (day < today) continue;
      const days = Math.round((+day - +today)/86400000);
      const mapped = matches.filter(f => !calendar || wasteMatches(summary,f.bin_kind ?? "rest",f.bin_match));
      const detected = kinds.filter(([k]) => wasteMatches(summary,k));
      const types = mapped.length ? mapped.map(f => f.bin_kind ?? "rest") :
        detected.length ? detected.map(([k]) => k) : ["other"];
      for (const type of types) {
        const bin = mapped.find(f => (f.bin_kind ?? "rest") === type);
        const [,title,color] = kinds.find(([k]) => k === type)!;
        const fallback = calendar ? summary || name : name;
        const label = bin?.name || (type === "other" ? fallback : type === "plastic" && /gelber[ _-]+sack/i.test(summary) ? "Gelber Sack" : title);
        const key = JSON.stringify([id,label,day.getFullYear(),day.getMonth()+1,day.getDate()]);
        const out = !!bin && day <= tomorrow && binOut(bin,hass);
        result.set(key,{day,days,label,color,key,out});
      }
    }
  }
  return [...result.values()].sort((a,b) => +a.day - +b.day || a.label.localeCompare(b.label));
}

// Reuse pending requests and results across Home → heat → Home, scoped to the HA connection.
const cache = new WeakMap<object,Map<string,{at:number,events:Promise<Map<string,Pickup[]>>}>>();
export function wasteCalendarsForHome(hass: HomeAssistant, ids: string[], now: Date) {
  const owner = hass.connection ?? hass;
  const calendars = ids.filter(id => id.startsWith("calendar."));
  const key = JSON.stringify([now.toDateString(),...calendars.map(id => [id,hass.states[id]?.last_updated])]);
  let group = cache.get(owner);
  if (!group) cache.set(owner,group=new Map());
  const hit = group.get(key);
  if (hit && Date.now()-hit.at < 600000) return hit.events;
  if (group.size >= 8) group.clear();
  const events = fetchPickups(hass,calendars,now);
  group.set(key,{at:Date.now(),events});
  return events;
}
