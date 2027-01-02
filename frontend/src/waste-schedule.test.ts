import {test} from "node:test";
import assert from "node:assert/strict";
import {pickupsOf} from "./household.ts";
import {parseWasteCalendar,wasteSources,wasteSchedule,wasteCalendarsForHome} from "./waste-schedule.ts";
import type {HomeAssistant} from "./types.ts";
import type {Furniture} from "./model.ts";

const now=new Date(2027,2,27,23,30);
const fixture=()=>({
  connection:{},
  states:{
    "calendar.abfallkalender":{state:"off",attributes:{}},
    "calendar.arbeit":{state:"on",attributes:{friendly_name:"Termine"}},
    "sensor.bio":{state:"1",attributes:{friendly_name:"Bioabfall"}},
    "sensor.blau":{state:"Papier",attributes:{daysTo:2}},
    "sensor.alt":{state:"unavailable",attributes:{daysTo:1}},
    "input_boolean.out":{state:"on",attributes:{}},
  }
} as unknown as HomeAssistant);

test("Home discovers only dedicated waste calendars and respects configured sources",()=>{
  const ha=fixture();
  assert.deepEqual(wasteSources(ha,[],[]),["calendar.abfallkalender"]);
  assert.deepEqual(wasteSources(ha,[],[{bin_source:"sensor.bio"} as Furniture]),["sensor.bio"]);
  assert.deepEqual(wasteSources(ha,["sensor.blau","sensor.blau","switch.lamp","calendar.test/../../x"],[]),["sensor.blau"]);
  delete ha.states["calendar.abfallkalender"];
  assert.deepEqual(wasteSources(ha,[],[]),["sensor.bio"]);
});
test("calendar dates, combined collections, duplicates and local midnight across DST",()=>{
  const id="calendar.abfallkalender";
  const events=new Map([[id,pickupsOf([
    {start:"2027-03-29",summary:"Gelbe Tonne"},
    {start:"2027-03-26",summary:"Restmüll"},
    {start:"2027-03-28",summary:"Bioabfall und Papier"},
    {start:{date:"2027-03-28"},summary:"Papier"},
  ])]]);
  const rows=wasteSchedule(fixture(),[id],[],events,now);
  assert.deepEqual(rows.map(r=>[r.label,r.days]),[["Bioabfall",1],["Papier",1],["Gelbe Tonne",2]]);
  const monday=wasteSchedule(fixture(),[id],[],events,new Date(2027,2,29,0,1));
  assert.deepEqual(monday.map(r=>r.days),[0]);
  assert.equal(monday[0].key,rows[2].key);
});
test("explicit bin colours survive import without changing other households or reminder keys",()=>{
  const calendar=(title:string)=>`BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART;VALUE=DATE:20270328\nSUMMARY:${title}\nEND:VEVENT\nEND:VCALENDAR`;
  const read=(title:string)=>wasteSchedule(fixture(),[],[],new Map(),now,pickupsOf(parseWasteCalendar(calendar(title))));
  const [red]=read("Rote Tonne (Restmüll) - Private");
  assert.equal(red.label,"Rote Tonne");
  assert.equal(red.color,"#ef6262");
  const [standard]=read("Restmüll");
  assert.equal(standard.color,"#939aa5");
  assert.equal(standard.key,red.key);
  assert.deepEqual(read("Blaue Tonne (Papier) + Gelbe Tonne").map(r=>[r.label,r.color]),
    [["Blaue Tonne","#69abef"],["Gelbe Tonne","#efc34c"]]);
  assert.equal(read("Rote Tonne (Papier)")[0].label,"Papier");
  assert.equal(parseWasteCalendar(calendar("Rote Tonne (Restmüll) - Private"))[0].summary,"Rote Tonne (Restmüll)");
});
test("sensor countdowns and linked bins honour a put-out flag without touching HA",()=>{
  const bin={bin_kind:"bio",name:"Braune Tonne",bin_source:"sensor.bio",bin_out:"input_boolean.out"} as Furniture;
  const rows=wasteSchedule(fixture(),["sensor.alt","sensor.blau","sensor.bio"],[bin],new Map(),now);
  assert.deepEqual(rows.map(r=>[r.label,r.days,r.out]),[["Braune Tonne",1,true],["Papier",2,false]]);
});
test("calendar reads share an in-flight request and refresh on a new event or day",async()=>{
  let requests=0;
  const ha=Object.assign(fixture(),{callApi:async()=>{requests++;return [];}});
  const ids=["calendar.abfallkalender"];
  await Promise.all([wasteCalendarsForHome(ha,ids,now),wasteCalendarsForHome(ha,ids,now)]);
  assert.equal(requests,1);
  ha.states[ids[0]].last_updated="2027-03-27T23:40:00";
  await wasteCalendarsForHome(ha,ids,now);
  await wasteCalendarsForHome(ha,ids,new Date(2027,2,28));
  assert.equal(requests,3);
});

test("all-day imports keep only collection names and dates, without automatic duplicates",()=>{
  const event=(day:string,title:string)=>`BEGIN:VEVENT\r\nDTSTART;VALUE=DATE:${day}\r\nSUMMARY:${title}\r\nLOCATION:Private\r\nEND:VEVENT\r\n`;
  const calendar=(body:string)=>`BEGIN:VCALENDAR\r\n${body}END:VCALENDAR\r\n`;
  const dates=parseWasteCalendar(calendar(event("20270330","Schadstoffmobil")+event("20270328","Gelbe Ton\r\n ne - Private")+event("20270329","Bioabfall (Termin prüfen)")));
  assert.deepEqual(dates[0],{start:"2027-03-28",summary:"Gelbe Tonne"});
  assert.ok(!JSON.stringify(dates).includes("Private"));
  const rows=wasteSchedule(fixture(),["sensor.bio","sensor.blau"],[],new Map(),now,pickupsOf(dates));
  assert.deepEqual(rows.map(r=>[r.label,r.days,r.note]),[["Gelbe Tonne",1,undefined],["Bioabfall",2,"Termin prüfen"],["Schadstoffmobil",3,"Sammeltermin"]]);
  const one=event("20270329","Papier");
  for(const bad of ["",event("20270229","Bio"),event("20271211","Besprechung"),one.repeat(367),
    one.replace("SUMMARY","RRULE:FREQ=WEEKLY\r\nSUMMARY"),one.replace("20270329","20270329T120000Z"),one+"BEGIN:VEVENT"])
    assert.throws(()=>parseWasteCalendar(calendar(bad)));
});
