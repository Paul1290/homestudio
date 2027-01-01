// Templates provide visual defaults only. A device is never bound by guesswork.
export const destinations={none:"Keine Aktion",details:"Details & Verlauf",energy:"Energie",heat:"Wärme",home:"Home"};
export const designs={
  glass:{label:"Glas",background:"#383532",foreground:"#f7fafc",accent:"#ffda8b",opacity:64},
  ink:{label:"Nacht",background:"#101b2a",foreground:"#f1f6fc",accent:"#8dcaff",opacity:95},
  paper:{label:"Hell",background:"#f0f4f6",foreground:"#162a35",accent:"#087668",opacity:96},
  tide:{label:"Petrol",background:"#103435",foreground:"#f4fffb",accent:"#91f1cd",opacity:94},
};
export const themes={classic:"Individuell",...Object.fromEntries(Object.entries(designs).map(([id,v])=>[id,v.label]))};
export function designValues(id){
  if(!Object.prototype.hasOwnProperty.call(designs,id))return {design:"classic",background:"#172731",foreground:"#edf5f7",accent:"#a7e8db",opacity:88};
  const {label,...style}=designs[id];
  return {design:id,...style};
}
export const templates={
  empty:"Leere Karte",pv:"PV-Leistung",solar:"Solarthermie",battery:"Batteriespeicher",
  climate:"Raumklima",power:"Stromverbrauch",light:"Beleuchtung",switch:"Schalter",scene:"Szene"
};
export function cardPreset(id,uid){
  const sensor=(label,icon,type="value")=>({id:uid(),entity:"",type,label,icon:icon?"mdi:"+icon:""});
  const base={kind:"card",title:templates[id],width:220,tap:"details",arrow:"none",stem:false};
  if(id==="pv")return {...base,...designValues("glass"),title:"PV",kind:"pin",width:152,height:60,
    arrow:"energy",rows:[sensor("","")]};
  if(id==="solar")return {...base,...designValues("tide"),width:210,height:142,solar:true,icon:"mdi:solar-power",arrow:"heat",stem:true,
    rows:[sensor("Kollektor","thermometer","chart"),sensor("Speicher","water-boiler")]};
  if(id==="battery")return {...base,...designValues("ink"),arrow:"energy",rows:[sensor("Ladestand","battery","chart")]};
  if(id==="climate")return {...base,...designValues("paper"),columns:2,
    rows:[sensor("Temperatur","thermometer"),sensor("Feuchte","water-percent")]};
  if(id==="power")return {...base,...designValues("ink"),arrow:"energy",rows:[sensor("Leistung","flash","chart")]};
  if(["light","switch","scene"].includes(id)){
    const row=sensor("",{light:"lightbulb",switch:"power",scene:"play-circle"}[id],"button");
    return {...base,...designValues("tide"),kind:"pin",tap:"none",rows:[{...row,action:id==="scene"?"scene":"toggle"}]};
  }
  return {title:"Infokarte",rows:[]};
}
export const linksEnergy=p=>p.tap==="energy"||p.arrow==="energy";

// Horizontal coordinates follow the sidebar width. Vertical coordinates are
// in CSS pixels so a longer list scrolls without shrinking existing cards.
export function homeBox(b){
  const limit=(n,lo,hi,fallback)=>Number.isFinite(n)?Math.min(hi,Math.max(lo,Math.round(n))):fallback;
  const w=limit(b.w,30,100,100);
  return {x:limit(b.x,0,100-w,0),y:limit(b.y,0,36000,0),w,h:limit(b.h,60,600,100)};
}
export const homeStyle=b=>'left:'+b.x+'%;top:'+b.y+'px;width:'+b.w+'%;height:'+b.h+'px';
export function placeHome(cards,id,rect){
  // The moved card has priority. Push only overlapping cards downwards.
  const boxes=new Map([[id,homeBox(rect)]]);
  for(const card of cards.filter(c=>c.id!==id).sort((a,b)=>a.frame.y-b.frame.y)){
    const b={...card.frame};
    for(const a of [...boxes.values()].sort((a,b)=>a.y-b.y)){
      if(b.x<a.x+a.w&&a.x<b.x+b.w&&b.y<a.y+a.h+4&&a.y<b.y+b.h+4)b.y=a.y+a.h+4;
    }
    if(b.y>36000)return cards;
    boxes.set(card.id,b);
  }
  return cards.map(c=>({...c,frame:boxes.get(c.id)}));
}
