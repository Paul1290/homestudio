// Dashboard-local 3D annotations, independent of room geometry and thermal models.
const kinds={pin:"Kompakter Pin",card:"Infokarte"};
const visibility={all:"In allen Ansichten",overview:"Gebäude / Grundstück",floor:"Nur Etagen / Räume",heat:"Nur Wärme-Fokus",normal:"Außerhalb Wärme-Fokus"};
const rowTypes={value:"Sensorwert",button:"Schaltfläche",chart:"24-Stunden-Verlauf"};
const iconRE=/^mdi:[a-z0-9-]{1,80}$/;
const idRE=/^[a-z0-9_]+\.[a-z0-9_]+$/;
const clamp=(n,min,max,initial)=>Number.isFinite(n)?Math.max(min,Math.min(max,n)):initial;
const color=(s,initial)=>/^#[\da-f]{6}$/i.test(s??"")?s:initial;
const toggleRE=/^(light|switch|fan|input_boolean)\./;
const actionOf=(action,entity)=>action==="toggle"&&toggleRE.test(entity)?"toggle":action==="scene"&&typeof entity==="string"&&entity.startsWith("scene.")?"scene":"more-info";
const uid=()=>Math.random().toString(36).slice(2,12);
export function infoPins(chrome){
  return (Array.isArray(chrome?.infoPins)?chrome.infoPins:[]).slice(0,24).filter(p=>p&&typeof p.id==="string").map(p=>({
    id:p.id,title:String(p.title??"Info").slice(0,120),icon:iconRE.test(p.icon)?p.icon:"",
    scene:p.scene??"site",building:p.building??"",floor:p.floor??"",
    x:clamp(p.x,-100000,100000,0),y:clamp(p.y,-100000,100000,0),z:clamp(p.z,-100000,100000,0),
    kind:p.kind==="pin"?"pin":"card",visibility:Object.prototype.hasOwnProperty.call(visibility,p.visibility)?p.visibility:"overview",
    distance:clamp(p.distance,0,200,45),width:clamp(p.width,120,340,210),opacity:clamp(p.opacity,15,100,88),
    size:clamp(p.size,80,140,100),columns:clamp(Math.round(p.columns),1,3,1),
    background:color(p.background,"#172731"),accent:color(p.accent,"#a7e8db"),foreground:color(p.foreground,"#edf5f7"),
    iconPosition:p.iconPosition==="top"?"top":"left",occlusion:p.occlusion!==false,
    rows:(Array.isArray(p.rows)?p.rows:[]).slice(0,12).filter(r=>r&&typeof r.id==="string").map(r=>({
      id:r.id,type:Object.prototype.hasOwnProperty.call(rowTypes,r.type)?r.type:"value",entity:idRE.test(r.entity)?r.entity:"",
      label:String(r.label??"").slice(0,120),icon:iconRE.test(r.icon)?r.icon:"",
      action:actionOf(r.action,r.entity??""),
    })),
  }));
}
export function pinInView(pin,{scene,building,floor,group,heat}){
  if(pin.scene!==scene||pin.distance===0)return false;
  if(pin.building&&building&&pin.building!==building)return false;
  if(pin.floor&&floor&&pin.floor!==floor&&!group?.has(pin.floor))return false;
  return pin.visibility==="all"||pin.visibility==="overview"&&!floor||pin.visibility==="floor"&&!!floor||
    pin.visibility==="heat"&&heat||pin.visibility==="normal"&&!heat;
}
export function historyCurve(rows){
  const points=(Array.isArray(rows)?rows:[]).flatMap((r,i)=>{
    const raw=r.s??r.state,n=Number(raw),stamp=r.lu??r.lc??r.last_updated??r.last_changed;
    if(raw==null||raw===""||!Number.isFinite(n))return [];
    const t=typeof stamp==="number"?stamp:Date.parse(stamp);
    return [{n,t:Number.isFinite(t)?t:i}];
  });
  if(points.length<2)return "";
  let min=Infinity,max=-Infinity;
  for(const p of points){min=Math.min(min,p.n);max=Math.max(max,p.n);}
  const lo=points[0].t,span=points.at(-1).t-lo||1,spread=max-min||1,step=Math.max(1,Math.ceil(points.length/72));
  return points.filter((_,i)=>i%step===0||i===points.length-1).map(p=>[
    Math.round(clamp((p.t-lo)/span,0,1,0)*120),max===min?17:Math.round(30-(p.n-min)/spread*26)
  ].join(",")).join(" ");
}
export function infoPosition(over,pin,point){
  const v=over?.viewer,card=over?.card;
  if(!v||!card)return null;
  const floor=card._floorId??card._config.floor??"",f=v.floorMap.get(floor);
  const p=point??v.controls.view.target;
  return {scene:over.widget.planId??"main",building:card.hsPlan??"",floor,
    x:Math.round(p.x*100)/100,y:Math.round((p.y-(f?.y??0)+.65)*100)/100,z:Math.round(p.z*100)/100};
}
export function editInfoPin(host,page,id,patch){
  host.edit(layout=>{
    const p=layout.pages.find(p=>p.id===page.id);
    p.chrome={...p.chrome,infoPins:infoPins(p.chrome).map(pin=>pin.id===id?{...pin,...patch}:pin)};
  });
}
export function renderInfoSettings(html,nothing,host,page){
  const pins=infoPins(page.chrome),over=()=>host.renderRoot.querySelector("homestudio-overview");
  const set=next=>host.edit(layout=>{const p=layout.pages.find(p=>p.id===page.id);p.chrome={...p.chrome,infoPins:next};});
  const update=(pin,patch)=>editInfoPin(host,page,pin.id,patch);
  const opts=(o,value)=>Object.entries(o).map(([id,label])=>html`<option value=${id} ?selected=${value===id}>${label}</option>`);
  const text=(title,value,change,extra="")=>html`<label>${title}<input maxlength="120" .value=${value} placeholder=${extra} @change=${e=>change(e.target.value.trim())}></label>`;
  const num=(title,value,min,max,step,change)=>html`<label>${title}<input type="number" min=${min} max=${max} step=${step} .value=${String(value)} @change=${e=>{const v=e.target.valueAsNumber;if(Number.isFinite(v))change(clamp(v,min,max,value));else e.target.value=String(value);}}></label>`;
  const select=(title,choices,value,change)=>html`<label>${title}<select @change=${e=>change(e.target.value)}>${opts(choices,value)}</select></label>`;
  const picker=(pin,row,updateRow)=>html`<label>Entität<input list="hs-info-entities" .value=${row.entity} placeholder="sensor.pv_leistung" @change=${e=>{const v=e.target.value.trim();if(!v||idRE.test(v))updateRow({entity:v,action:actionOf(row.action,v)});else e.target.value=row.entity;}}></label>`;
  const openPlace=pin=>{host._infoSelected=pin.id;host._infoPlacement=pin.id;over()?.requestUpdate();host.requestUpdate();};
  return html`<section class="studio-section prefs">
    <h3>3D-Infokarten & Pins</h3>
    <small>Sensorwerte, Bedienung und Verläufe direkt im Haus oder auf dem Grundstück platzieren. Die Einstellungen gelten auch im Live-Dashboard.</small>
    <button class="primary" data-info-add ?disabled=${pins.length>=24||!over()?.viewer} @click=${()=>{
      const position=infoPosition(over());if(!position)return;
      const pin=infoPins({infoPins:[{id:uid(),title:"Infokarte",visibility:position.floor?"floor":"overview",...position}]} )[0];
      set([...pins,pin]);openPlace(pin);
    }}>＋ Infokarte / Pin hinzufügen</button>
    <datalist id="hs-info-entities">${Object.keys(host.hass?.states??{}).sort().map(id=>html`<option value=${id}>${host.hass.states[id].attributes?.friendly_name??id}</option>`)}</datalist>
    ${pins.map(pin=>html`<details class="studio-section prefs info-config" ?open=${host._infoSelected===pin.id} data-info-config=${pin.id}>
      <summary>${pin.title||"Info"} · ${kinds[pin.kind]}</summary>
      ${text("Titel",pin.title,value=>update(pin,{title:value}))}
      ${select("Darstellung",kinds,pin.kind,value=>update(pin,{kind:value}))}
      ${text("Symbol (mdi:…)",pin.icon,value=>update(pin,{icon:iconRE.test(value)?value:""}),"mdi:solar-power")}
      <button data-info-place @click=${()=>openPlace(pin)}>Position im 3D-Modell wählen</button>
      ${host._infoPlacement===pin.id?html`<small>Auf die gewünschte Dach- oder Bodenposition in der Vorschau klicken.</small><button @click=${()=>{host._infoPlacement=null;over()?.requestUpdate();host.requestUpdate();}}>Abbrechen</button>`:nothing}
      <button @click=${()=>{const pos=infoPosition(over());if(pos)update(pin,pos);}}>Kameramitte übernehmen</button>
      <div class="numbers">${num("X (m)",pin.x,-100000,100000,.1,x=>update(pin,{x}))}${num("Höhe Y (m)",pin.y,-100000,100000,.1,y=>update(pin,{y}))}${num("Z (m)",pin.z,-100000,100000,.1,z=>update(pin,{z}))}</div>
      ${select("Sichtbar",visibility,pin.visibility,value=>update(pin,{visibility:value}))}
      ${num("Maximaler Kameraabstand (m)",pin.distance,0,200,1,distance=>update(pin,{distance}))}
      <label class="check"><input type="checkbox" .checked=${pin.occlusion} @change=${e=>update(pin,{occlusion:e.target.checked})}>Durch Gebäude verdecken lassen</label>
      <details><summary>Design & Anordnung</summary>
        ${num("Breite (px)",pin.width,120,340,10,width=>update(pin,{width}))}
        ${num("Deckkraft (%)",pin.opacity,15,100,5,opacity=>update(pin,{opacity}))}
        ${num("Schriftgröße (%)",pin.size,80,140,5,size=>update(pin,{size}))}
        ${num("Spalten",pin.columns,1,3,1,columns=>update(pin,{columns}))}
        ${select("Symbole",{left:"Links",top:"Oben"},pin.iconPosition,iconPosition=>update(pin,{iconPosition}))}
        ${[["background","Hintergrund"],["accent","Akzent"],["foreground","Schrift"]].map(([key,label])=>html`<label>${label}<input type="color" .value=${pin[key]} @change=${e=>update(pin,{[key]:e.target.value})}></label>`)}
      </details>
      <h4>Inhalte</h4>
      ${pin.rows.map((row,i)=>{
        const updateRow=patch=>update(pin,{rows:pin.rows.map(r=>r.id===row.id?{...r,...patch}:r)});
        const move=dir=>{const rows=pin.rows.slice();rows.splice(i+dir,0,...rows.splice(i,1));update(pin,{rows});};
        return html`<details class="dock-item" data-info-row=${row.id}><summary>${row.label||row.entity||rowTypes[row.type]}</summary>
          ${select("Typ",rowTypes,row.type,type=>updateRow({type}))}
          ${picker(pin,row,updateRow)}
          ${text("Beschriftung",row.label,label=>updateRow({label}))}
          ${text("Symbol",row.icon,value=>updateRow({icon:iconRE.test(value)?value:""}),"mdi:flash")}
          ${row.type==="button"?select("Aktion",{"more-info":"Details öffnen",...(toggleRE.test(row.entity)?{toggle:"Ein / Aus"}:{}),...(row.entity.startsWith("scene.")?{scene:"Szene starten"}:{})},row.action,action=>updateRow({action})):nothing}
          <div class="button-order"><button ?disabled=${i===0} @click=${()=>move(-1)}>↑</button><button ?disabled=${i===pin.rows.length-1} @click=${()=>move(1)}>↓</button><button @click=${()=>update(pin,{rows:pin.rows.filter(r=>r.id!==row.id)})}>Entfernen</button></div>
        </details>`;
      })}
      <select aria-label="Inhalt hinzufügen" ?disabled=${pin.rows.length>=12} @change=${e=>{if(e.target.value)update(pin,{rows:[...pin.rows,{id:uid(),type:e.target.value,entity:"",label:"",icon:"",action:"more-info"}]});e.target.value="";}}>
        <option value="">＋ Inhalt hinzufügen</option>${opts(rowTypes,"")}
      </select>
      <button @click=${()=>set(pins.filter(p=>p.id!==pin.id))}>Infokarte entfernen</button>
    </details>`)}
  </section>`;
}
export function renderInfoCards(html,nothing,over,pins){
  const editing=over.hostPanel.canEdit,readOnly=over.effective.view?.view_only===true;
  const hass=over.hass;
  const ico=id=>id?html`<ha-icon icon=${id}></ha-icon>`:nothing;
  return pins.map(pin=>html`<article class="info-pin ${pin.kind==="pin"?"compact":"card"}" data-info-id=${pin.id} hidden
    style=${`--info-bg:${pin.background}${Math.round(pin.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${pin.accent};--info-fg:${pin.foreground};--info-width:${pin.width}px;--info-size:${pin.size}%;--info-cols:${pin.columns}`} data-icons=${pin.iconPosition}>
    ${pin.title||pin.icon?html`<div class="info-title">${ico(pin.icon)}<strong>${pin.title}</strong></div>`:nothing}
    <div class="info-content">${pin.rows.map(row=>{
      const state=hass?.states?.[row.entity],label=row.label||state?.attributes?.friendly_name||row.entity||"Entität wählen";
      const value=state&&state.state!=="unavailable"&&state.state!=="unknown"?[state.state,state.attributes?.unit_of_measurement].filter(Boolean).join(" "):"—";
      const info=()=>over.hostPanel.runAction({kind:row.action,entityId:row.entity});
      if(row.type==="button")return html`<button class="info-cell" ?disabled=${editing||readOnly||!row.entity} aria-label=${label} @click=${info}>${ico(row.icon)}<span>${label}<b>${value}</b></span></button>`;
      const curve=row.type==="chart"?historyCurve(over.infoHistory?.[row.entity]):"";
      return html`<div class="info-cell ${row.type}">${ico(row.icon)}<span>${label}<b>${value}</b></span>${row.type==="chart"?curve?html`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${curve} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:html`<small>Keine Verlaufsdaten</small>`:nothing}</div>`;
    })}</div>
  </article>`);
}
export async function refreshInfoHistory(over,pins){
  const ids=[...new Set(pins.flatMap(p=>p.rows.filter(r=>r.type==="chart"&&r.entity).map(r=>r.entity)))].sort().slice(0,48);
  const key=ids.join("|"),now=Date.now();
  if(over.infoHistoryKey===key&&now-(over.infoHistoryTime??0)<300000)return;
  if(globalThis.document?.hidden)return;
  over.infoHistoryKey=key;over.infoHistoryTime=now;
  if(!ids.length){over.infoHistory={};return;}
  try{
    const result=await over.hass.callWS({type:"history/history_during_period",start_time:new Date(now-86400000).toISOString(),entity_ids:ids,minimal_response:true,no_attributes:true,significant_changes_only:false});
    if(over.isConnected&&over.infoHistoryKey===key){over.infoHistory=result??{};over.requestUpdate();}
  }catch{if(over.isConnected&&over.infoHistoryKey===key){over.infoHistory={};over.requestUpdate();}}
}
