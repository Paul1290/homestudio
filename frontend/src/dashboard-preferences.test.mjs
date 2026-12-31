import assert from "node:assert/strict";
import {test} from "node:test";
import {dashboardChrome} from "./dashboard-chrome.js";
import {roofInterval,roofPresets} from "./dashboard-preferences.js";

test("old widgets set visibility until overridden; an empty dock stays empty",()=>{
  const old=[{kind:"clock"},{kind:"weather"}];
  const prefs=dashboardChrome(undefined,old);
  assert.ok(prefs.showClock && prefs.showDate && prefs.showWeather);
  assert.equal(prefs.buttons.length,5);
  assert.equal(dashboardChrome({showClock:false},old).showClock,false);
  assert.deepEqual(dashboardChrome({buttons:[]}).buttons,[]);
  assert.deepEqual(dashboardChrome({buttons:[{action:"service"}]}).buttons,[]);
  assert.equal(dashboardChrome({sidebarWidth:999}).sidebarWidth,380);
  assert.equal(dashboardChrome({dockSize:NaN}).dockSize,21);
});
test("zoom presets and legacy dashboard values resolve to ordered endpoints",()=>{
  assert.deepEqual(roofInterval({}),[25,55]);
  assert.deepEqual(roofInterval({}, {roof_fade_start:8,roof_fade_range:30}),[8,38]);
  assert.deepEqual(roofInterval({roof_fade_start:90,roof_fade_range:50}),[90,100]);
  for (const [start,span] of Object.values(roofPresets)) {
    assert.deepEqual(roofInterval({roof_fade_start:start,roof_fade_range:span}),[start,start+span]);
  }
});

test("dashboard label defaults and bounded camera distances",()=>{
  const defaults=dashboardChrome();
  assert.equal(defaults.showFloorPins,true);
  assert.equal(defaults.sidebarMode,"context");
  assert.equal(dashboardChrome({sidebarMode:"overview"}).sidebarMode,"overview");
  assert.equal(dashboardChrome({sidebarMode:"bad"}).sidebarMode,"context");
  assert.equal(defaults.thermalBadgeDistance,8);
  assert.equal(defaults.thermalCardDistance,16);
  const edited=dashboardChrome({showFloorPins:false, floorPinDistance:199, thermalBadgeDistance:0, thermalCardDistance:-5, pathOpacity:0, floorPinSize:20});
  assert.equal(edited.showFloorPins,false);
  assert.equal(edited.floorPinDistance,120);
  assert.equal(edited.thermalBadgeDistance,0);
  assert.equal(edited.thermalCardDistance,0);
  assert.equal(edited.pathOpacity,0);
  assert.equal(edited.floorPinSize,75);
});
