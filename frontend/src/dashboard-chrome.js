// Shared by the saved dashboard and its live editor. Missing preferences preserve legacy widgets.
export const dockActions = {
  explode: "Etagen auseinanderziehen", reset: "Übersicht", roof: "Dach", furniture: "Möbel", heat: "Wärme", settings: "Ansicht",
  top: "Draufsicht wechseln", fit: "Ansicht einpassen", plus: "Vergrößern", minus: "Verkleinern", search: "Suche", expand: "Kioskmodus",
};
export const dockIcons = {...dockActions, home: "Haus", building: "Gebäude", floor: "Etage", grid: "Raster", sun: "Sonne", menu: "Menü"};
export const dockButton = action => ({action, icon:action, label:dockActions[action], visible:true, showLabel:false});
export const chromeRanges = {
  sidebarWidth:[220,380,278], headerSize:[75,130,100], headerGap:[4,36,16], headerOpacity:[0,100,72],
  wallTransparency:[0,100,55], roofTransparency:[0,100,6],
  pathOpacity:[0,100,92], floorPinDistance:[2,120,36], floorPinOpacity:[0,100,82], floorPinSize:[75,130,100],
  thermalBadgeDistance:[0,120,8], thermalCardDistance:[0,120,16], thermalPipeDistance:[0,120,16],
  dockSize:[16,32,21], dockGap:[0,20,6], dockOpacity:[0,100,80], dockBlur:[0,28,14],
};
export function dashboardChrome(raw = {}, widgets = []) {
  const has = kind => widgets.some(w=>w.kind===kind);
  const result = {
    sidebarMode:"context", showHomeStatus:true, showWaste:true, showFloorPins:true, showKiosk:false, headerMode:"floating", headerAlign:"left", headerGlass:true, headerShadow:true,
    showTitle:true, showGreeting:false, greeting:"Willkommen",
    showClock:has("clock"), showDate:has("clock"), showWeather:has("weather"),
    dockPosition:"bottom", dockAlign:"center", dockDirection:"horizontal", dockShadow:true,
    dockColor:"#182835", compactEffects:false, ...raw,
  };
  for(const [key,[min,max,initial]] of Object.entries(chromeRanges)) {
    result[key] = Number.isFinite(raw[key]) ? Math.min(max, Math.max(min,raw[key])) : initial;
  }
  if(!["context","overview"].includes(result.sidebarMode))result.sidebarMode="context";
  const items = (buttons, fallback) => Array.isArray(buttons)
    ? buttons.filter(b => b && Object.prototype.hasOwnProperty.call(dockActions,b.action)).slice(0,12)
      .map(b=>({...dockButton(b.action),...b,icon:Object.prototype.hasOwnProperty.call(dockIcons,b.icon)?b.icon:b.action}))
    : fallback.map(dockButton);
  result.buttons = items(raw.buttons, ["reset","roof","furniture","heat","settings"]);
  result.cameraButtons = items(raw.cameraButtons, ["plus","minus","top","fit"]);
  return result;
}
