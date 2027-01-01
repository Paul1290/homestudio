// All coordinates inside the free designer are percentages of the content area.
const bounded=(n,a,b)=>Math.min(b,Math.max(a,Math.round(n*10)/10));
export function tileBox(rect){
  const w=bounded(rect.w,10,100),h=bounded(rect.h,5,100);
  return {x:bounded(rect.x,0,100-w),y:bounded(rect.y,0,100-h),w,h};
}
export function tileStyle(b){
  return `left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%`;
}
export function dragTile(e,start,commit,layout){
  if(e.button!==0||!e.isPrimary)return;
  const tile=e.currentTarget,area=tile.parentElement.getBoundingClientRect(),resize=e.target.closest(".info-handle");
  if(!area.width||!area.height)return;
  tile.setPointerCapture(e.pointerId);
  const style=layout?.style??tileStyle;
  let box=start;
  const move=ev=>{
    if(ev.pointerId!==e.pointerId)return;
    const dx=100*(ev.clientX-e.clientX)/area.width,dy=(layout?tile.parentElement.offsetHeight:100)*(ev.clientY-e.clientY)/area.height;
    box=(layout?.box??tileBox)(resize?{...start,w:Math.min(100-start.x,start.w+dx),h:layout?start.h+dy:Math.min(100-start.y,start.h+dy)}
      :{...start,x:start.x+dx,y:start.y+dy});
    tile.style.cssText=style(box);
  };
  const end=ev=>{
    if(ev.pointerId!==e.pointerId)return;
    tile.onpointerup=tile.onpointercancel=tile.onlostpointercapture=tile.onpointermove=null;
    tile.style.cssText=style(start);
    if(ev.type==="pointerup"&&box!==start)commit(box);
  };
  tile.onpointermove=move;tile.onpointerup=tile.onpointercancel=tile.onlostpointercapture=end;
}
const icons=["solar-power","solar-panel","weather-sunny","flash","battery","transmission-tower","home-lightning-bolt","lightbulb","thermometer","fire","water","water-percent","heat-pump","radiator","power","power-plug","fan","chart-line","car-electric","ev-station","information-outline","home","garage","pool"];
export function iconChoices(label,state){
  const s=(label+" "+(state?.attributes?.friendly_name??"")).toLowerCase();
  const best=/solar|pv|photovoltaik/.test(s)?"solar-power":/akku|speicher|batter/.test(s)?"battery":
    /temper|temp|wärme/.test(s)?"thermometer":/licht|light/.test(s)?"lightbulb":/netz|grid/.test(s)?"transmission-tower":
    /verbrauch|strom|energy|leistung|power/.test(s)?"flash":"";
  return [...new Set([state?.attributes?.icon,best&&"mdi:"+best,...icons.map(i=>"mdi:"+i)].filter(v=>/^mdi:[a-z0-9-]{1,80}$/.test(v)))];
}
export function sensorValue(state,lang){
  const raw=state?.state;
  if(raw==null||raw==="unavailable"||raw==="unknown"||raw==="")return "—";
  let value=String(raw);
  if(/^-?\d+(\.\d+)?$/.test(value)&&Number.isFinite(Number(raw))){
    const digits=Math.min(8,value.split(".")[1]?.length??0);
    value=Number(raw).toLocaleString(lang||"de-DE",{minimumFractionDigits:digits,maximumFractionDigits:digits});
  }
  return [value,state.attributes?.unit_of_measurement].filter(Boolean).join(" ");
}
// Preserve eligible pins near the viewport edge and offset collisions locally.
export function screenPin(x,y,w,h,{width,height,top,bottom,dock,bars=[]},placed){
  if(x<0||x>width||y<0||y>height)return null;
  const low=Math.min(top+8,Math.max(4,height-h-4))+h,high=Math.max(low,Math.min(height-4,bottom-4));
  const limit=(a,b,n)=>Math.min(b,Math.max(a,n));
  const clamp=(cx,cy)=>({x:limit(w/2+4,width-w/2-4,cx),y:limit(low,high,cy),w,h});
  const first=clamp(x,y);
  const obstacles=(dock?[...bars,dock]:bars).map(b=>({x:(b.left+b.right)/2,y:b.bottom,w:b.right-b.left,h:b.bottom-b.top}));
  obstacles.push(...placed);
  const clashes=(a,b)=>Math.abs(a.x-b.x)<(w+b.w)/2+5&&a.y>b.y-b.h-5&&a.y-h<b.y+5;
  let best=null,score=Infinity;
  for(const b of obstacles){
    if(!clashes(first,b))continue;
    for(const c of [clamp(x,b.y-b.h-8),clamp(x,b.y+h+8),clamp(b.x-(w+b.w)/2-8,y),clamp(b.x+(w+b.w)/2+8,y)]){
      const d=Math.hypot(c.x-x,c.y-y);
      if(d<score&&!obstacles.some(o=>clashes(c,o))){best=c;score=d;}
    }
  }
  return best??first;
}
