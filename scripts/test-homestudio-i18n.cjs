// Verify the shipped editor bundles share HomeStudio's translations, not NeonPlan's.
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir="custom_components/homestudio/frontend/";
const main=fs.readFileSync(dir+"homestudio.js","utf8");
const editor=fs.readFileSync(dir+"homestudio-editor.js","utf8");
const card=fs.readFileSync(dir+"homestudio-card-editor.js","utf8");
const start=main.indexOf('var ff={view:"3D",editor:"Editor"');
const end=main.indexOf("var _f=",start);
assert.ok(start>=0&&end>start);
const context=vm.createContext({navigator:{language:"de"},URL,fetch:()=>{throw Error("unexpected fetch")}});
vm.runInContext(main.slice(start,end).replaceAll("import.meta.url",'"https://example.test/homestudio.js"'),context);
const lib=context.__homeStudioI18n;
assert.equal(lib.translate({language:"de"},"editor"),"Editor");
assert.equal(lib.translate({language:"en"},"all_floors"),"All floors");
lib.addTexts({hs_test:"Deutsch"},{hs_test:"English"});
assert.equal(lib.translate({language:"de"},"hs_test"),"Deutsch");
assert.equal(lib.translate({language:"en"},"hs_test"),"English");
assert.equal(lib.languageReady("de"),true);
for(const s of [editor,card]){
  assert.ok(s.includes("globalThis.__homeStudioI18n"));
  assert.ok(!s.includes('view:"3D",editor:"Editor",all_floors:"Alle Etagen"'));
  assert.ok(!s.includes("globalThis.__fp3dI18n"));
}
console.log("Shared HomeStudio translations passed");
