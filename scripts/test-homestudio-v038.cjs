const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const base="custom_components/homestudio/frontend/";
const main=fs.readFileSync(base+"homestudio.js","utf8"),editor=fs.readFileSync(base+"homestudio-editor.js","utf8");
for (const bundle of [main,editor]) {
  const code=bundle.slice(0,bundle.indexOf("\n"));
  const helpers=vm.runInNewContext(code+";({flowMinimum,animatedPower,configuredAction,ventilationFlows})");
  assert.equal(helpers.animatedPower(20,30),0);
  assert.equal(helpers.animatedPower(40,30),40);
  assert.equal(helpers.configuredAction({"light.x":{tap_action:{action:"none"}}},"light.x",false,false).action,"none");
  assert.equal(helpers.configuredAction({"light.x":{tap_action:{action:"none"}}},"light.x",false,true),undefined);
  assert.equal(helpers.configuredAction({"light.x":{tap_action:{action:"navigate",navigation_path:"//evil.test"}}},"light.x",false,false),undefined);
  const floor={id:"eg",height:2.6,rooms:[{id:"r",points:[[0,0],[3,0],[3,3],[0,3]]}],placements:[{entity_id:"fan.test",x:1,z:1,y:1,rotation:0}]};
  assert.equal(helpers.ventilationFlows([floor],{"fan.test":{state:"on",attributes:{}}}).length,3);
  assert.equal(helpers.ventilationFlows([floor],{"fan.test":{state:"off",attributes:{}}}).length,0);
}
for(const s of ["animatedPower(M.power,i.energy.flow_min_watts)","ventilationFlows(i.floors,r.states,this.roomId)","this.runDeviceAction(e,true)","this.runDeviceAction(e,false)","this._config?.view_only?void 0:this._config?.device_actions","J.circuitEntities?.[Me]??J.entity"])assert.ok(main.includes(s),s);
for(const s of ["Mindestleistung für Energiefluss","Lüftungs- und Kühlströmung","Eigene Entit","circuitEntities:y"])assert.ok(editor.includes(s),s);
console.log("HomeStudio .38 shipped energy, ventilation, device actions and retained individual heating entities passed");
