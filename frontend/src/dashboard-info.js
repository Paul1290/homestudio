// Dashboard-local 3D annotations, independent of room geometry and thermal models.
import {infoGrid,moveInfoTile,INFO_SLOTS} from "./dashboard-info-layout.js";
import {tileBox,tileStyle,dragTile,iconChoices,sensorValue} from "./dashboard-info-tools.js";
import {infoPosition} from "./dashboard-info-anchor.js";
export {infoPosition};
const kinds={pin:"Kompakter Pin",card:"Infokarte"};
const visibility={all:"In allen Ansichten",overview:"Gebäude / Grundstück",floor:"Nur Etagen / Räume",heat:"Nur Wärme-Fokus",normal:"Außerhalb Wärme-Fokus"};
const rowTypes={value:"Sensorwert",button:"Schaltfläche",chart:"24-Stunden-Verlauf",icon:"Symbol / Text"};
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
    attachment:["world","floor","roof","auto"].includes(p.attachment)?p.attachment:"auto",roofKey:typeof p.roofKey==="string"?p.roofKey.slice(0,200):"",
    x:clamp(p.x,-100000,100000,0),y:clamp(p.y,-100000,100000,0),z:clamp(p.z,-100000,100000,0),
    kind:p.kind==="pin"?"pin":"card",visibility:Object.prototype.hasOwnProperty.call(visibility,p.visibility)?p.visibility:"overview",
    distance:clamp(p.distance,0,200,45),width:clamp(p.width,120,420,210),opacity:clamp(p.opacity,15,100,88),
    layout:p.layout==="free"?"free":"grid",height:clamp(p.height,0,600,0),
    tap:["none","details","energy"].includes(p.tap)?p.tap:p.kind==="pin"?"details":"none",
    size:clamp(p.size,80,140,100),columns:clamp(Math.round(p.columns),1,3,1),
    background:color(p.background,"#172731"),accent:color(p.accent,"#a7e8db"),foreground:color(p.foreground,"#edf5f7"),
    iconPosition:p.iconPosition==="top"?"top":"left",occlusion:p.occlusion!==false,
    rows:(Array.isArray(p.rows)?p.rows:[]).slice(0,12).filter(r=>r&&typeof r.id==="string").map(r=>({
      id:r.id,type:Object.prototype.hasOwnProperty.call(rowTypes,r.type)?r.type:"value",entity:idRE.test(r.entity)?r.entity:"",
      label:String(r.label??"").slice(0,120),icon:iconRE.test(r.icon)?r.icon:"",
      ...(r.box&&["x","y","w","h"].every(k=>Number.isFinite(r.box[k]))?{box:tileBox(r.box)}:{}),
      action:actionOf(r.action,r.entity??""),
      ...(Number.isInteger(r.slot)?{slot:clamp(r.slot,0,INFO_SLOTS-1,0)}:{}),
      ...(Number.isInteger(r.span)?{span:clamp(r.span,1,3,1)}:{}),
      iconPosition:["left","top","none"].includes(r.iconPosition)?r.iconPosition:"inherit",
    })),
  }));
}
export function pinInView(pin,{scene,building,floor,group,heat}){
  if(pin.scene!==scene||pin.distance===0)return false;
  if(pin.building&&building&&pin.building!==building)return false;
  if(pin.attachment!=="roof"&&pin.floor&&floor&&pin.floor!==floor&&!group?.has(pin.floor))return false;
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
  const pin=pins.find(p=>p.id===host._infoSelected)??pins[0];
  const tab=host._infoTab??"content";
  const pickTab=t=>{host._infoTab=t;host.requestUpdate();};
  const chooseRow=row=>{host._infoRow=row.id;pickTab("content");};
  const openPlace=p=>{host._infoSelected=p.id;host._infoPlacement=p.id;over()?.requestUpdate();host.requestUpdate();};
  const setPin=patch=>update(pin,patch);
  const icons=(value,context,entity,save)=>{
    const list=iconChoices(context+" "+entity,host.hass?.states?.[entity]);
    return html`<label>Symbol<input list="hs-mdi" placeholder="mdi:solar-power" .value=${value} @change=${e=>{
      const s=e.target.value.trim();if(!s||iconRE.test(s))save(s);else e.target.value=value;
    }}></label><div class="info-icons">${list.slice(0,6).map(i=>html`<button title=${i} aria-label=${i} aria-pressed=${value===i} @click=${()=>save(value===i?"":i)}><ha-icon icon=${i}></ha-icon></button>`)}</div>`;
  };
  const selected=pin?.rows.find(r=>r.id===host._infoRow)??pin?.rows[0];
  const patchRow=(row,patch)=>setPin({rows:pin.rows.map(r=>r.id===row.id?{...r,...patch}:r)});
  const addRow=type=>{
    const row={id:uid(),type,entity:"",label:"",icon:type==="icon"?"mdi:flash":"",action:"more-info"};
    host._infoRow=row.id;setPin({rows:[...pin.rows,row]});
  };
  const addPin=pv=>{
    const pos=infoPosition(over());if(!pos)return;
    const p=infoPins({infoPins:[{id:uid(),title:pv?"PV":"Infokarte",visibility:pos.floor?"floor":"overview",...pos,
      ...(pv?{kind:"pin",width:152,height:60,tap:"energy",background:"#383532",opacity:64,
        rows:[{id:uid(),type:"value",entity:""}]}:{})} ]})[0];
    set([...pins,p]);host._infoRow="";host._infoTab="content";openPlace(p);
  };
  const ready=pins.length<24&&!!over()?.viewer;
  const free=pin?.layout==="free";
  return html`<section class="prefs info-editor">
    <div class="info-adds"><button class="primary" data-info-add ?disabled=${!ready} @click=${()=>addPin(false)}>＋ Infokarte</button>
      <button data-info-pv ?disabled=${!ready} @click=${()=>addPin(true)}>＋ PV-Pin</button></div>
    <datalist id="hs-mdi">${iconChoices("").map(i=>html`<option value=${i}></option>`)}</datalist>
    <datalist id="hs-info-entities">${Object.keys(host.hass?.states??{}).sort().map(id=>html`<option value=${id}>${host.hass.states[id].attributes?.friendly_name??id}</option>`)}</datalist>
    ${pin?html`<select aria-label="Infokarte auswählen" @change=${e=>{
      host._infoSelected=e.target.value;host._infoPlacement=null;host._infoRow="";over()?.requestUpdate();host.requestUpdate();
    }}>${pins.map((p,i)=>html`<option value=${p.id} ?selected=${p===pin}>${i+1} · ${p.title||kinds[p.kind]}</option>`)}</select>
    <div class="info-config" data-info-config=${pin.id}>
      ${host._infoPlacement===pin.id?html`<div class="info-placement-note">Im Modell auf Dach oder Boden tippen. <button @click=${()=>{host._infoPlacement=null;over()?.requestUpdate();host.requestUpdate();}}>Abbrechen</button></div>`:nothing}
      <div class="info-preview">
        ${renderInfoCard(html,nothing,pin,{hass:host.hass,history:over()?.infoHistory,preview:true,selected:selected?.id,
          selectRow:chooseRow,resize:(row,box)=>{chooseRow(row);patchRow(row,{box});},
          move:(id,slot)=>setPin({rows:moveInfoTile(pin,id,slot)})})}
      </div>
      <div class="info-tabs">${Object.entries({content:"Inhalt",design:"Design",place:"Position"}).map(([id,name])=>html`<button data-info-tab=${id} aria-pressed=${tab===id} @click=${()=>pickTab(id)}>${name}</button>`)}</div>
      <div class="info-form" ?hidden=${tab!=="content"}>
        ${text("Titel",pin.title,title=>setPin({title}))}
        ${select("Klick auf Karte",{none:"Keine Aktion",details:"Entitätsdetails",energy:"Energie öffnen"},pin.tap,tap=>setPin({tap}))}
        <select aria-label="Inhalt hinzufügen" ?disabled=${pin.rows.length>=12} @change=${e=>{if(e.target.value)addRow(e.target.value);e.target.value="";}}>
          <option value="">＋ Inhalt hinzufügen</option>${opts(rowTypes,"")}
        </select>
        ${selected?html`<select aria-label="Element bearbeiten" @change=${e=>chooseRow(pin.rows.find(r=>r.id===e.target.value))}>
          ${pin.rows.map((r,i)=>html`<option value=${r.id} ?selected=${r===selected}>${i+1} · ${r.label||r.entity||rowTypes[r.type]}</option>`)}
        </select>`:nothing}
        ${pin.rows.map((row,i)=>{
          const change=patch=>patchRow(row,patch);
          const cell=infoGrid(pin).cells.find(c=>c.row.id===row.id),box=freeBox(pin,cell);
          const shift=n=>setPin({rows:moveInfoTile(pin,row.id,n)});
          return html`<div class="info-form info-row" ?hidden=${row!==selected} data-info-row=${row.id}>
            ${select("Typ",rowTypes,row.type,type=>change({type}))}
            ${row.type==="icon"?nothing:picker(pin,row,change)}
            ${text("Beschriftung",row.label,label=>change({label}))}
            ${icons(row.icon,row.label+" "+pin.title,row.entity,icon=>change({icon}))}
            ${row.type==="button"?select("Aktion",{"more-info":"Details öffnen",...(toggleRE.test(row.entity)?{toggle:"Ein / Aus"}:{}),...(row.entity.startsWith("scene.")?{scene:"Szene starten"}:{})},row.action,action=>change({action})):nothing}
            <details><summary>Größe & Position</summary>
              ${select("Symbolposition",{inherit:"Wie Karte",left:"Links",top:"Oben",none:"Ausblenden"},row.iconPosition,iconPosition=>change({iconPosition}))}
              ${free?html`<div class="info-pair">${Object.entries({x:"Links",y:"Oben",w:"Breite",h:"Höhe"}).map(([k,n])=>num(n+" (%)",box[k],0,100,1,v=>change({box:tileBox({...box,[k]:v})})))}</div>`:html`
                ${num("Breite (Spalten)",cell.span,1,pin.columns,1,span=>change({span:Math.round(span)}))}
                <div class="info-pair">${num("Zeile",Math.floor(cell.slot/pin.columns)+1,1,Math.floor(INFO_SLOTS/pin.columns),1,n=>shift((Math.round(n)-1)*pin.columns+cell.slot%pin.columns))}
                ${num("Spalte",cell.slot%pin.columns+1,1,pin.columns,1,n=>shift(Math.floor(cell.slot/pin.columns)*pin.columns+Math.round(n)-1))}</div>`}
            </details>
            <button @click=${()=>setPin({rows:pin.rows.filter(r=>r.id!==row.id)})}>Element entfernen</button>
          </div>`;
        })}
      </div>
      <div class="info-form" ?hidden=${tab!=="design"}>
        ${select("Darstellung",kinds,pin.kind,kind=>setPin({kind,...(kind==="pin"&&pin.tap==="none"?{tap:"details"}:{})}))}
        ${select("Anordnung",{grid:"Raster",free:"Frei verschieben"},pin.layout,layout=>setPin({layout}))}
        ${free?html`<small>Element ziehen. Am Griff unten rechts die Größe ändern.</small>`:num("Spalten",pin.columns,1,3,1,columns=>setPin({columns:Math.round(columns),rows:pin.rows.map(({slot,...r})=>r)}))}
        <div class="info-pair">${num("Breite (px)",pin.width,120,420,1,width=>setPin({width}))}${num("Höhe (px)",pin.height,0,600,1,height=>setPin({height}))}</div>
        <small>Höhe 0 passt sich dem Inhalt an.</small>
        ${icons(pin.icon,pin.title,selected?.entity??"",icon=>setPin({icon}))}
        ${select("Symbole",{left:"Links",top:"Oben"},pin.iconPosition,iconPosition=>setPin({iconPosition}))}
        <div class="info-pair">${num("Deckkraft (%)",pin.opacity,15,100,1,opacity=>setPin({opacity}))}
        ${num("Schriftgröße (%)",pin.size,80,140,1,size=>setPin({size}))}</div>
        <div class="numbers">${[["background","Fläche"],["accent","Akzent"],["foreground","Schrift"]].map(([key,label])=>html`<label>${label}<input type="color" .value=${pin[key]} @change=${e=>setPin({[key]:e.target.value})}></label>`)}</div>
      </div>
      <div class="info-form" ?hidden=${tab!=="place"}>
        <button data-info-place @click=${()=>openPlace(pin)}>Position im 3D-Modell wählen</button>
        <small class="info-anchor-note">${({roof:"Am Dach befestigt",floor:"An Etage befestigt",auto:"Automatische Zuordnung",world:"Feste Grundstücksposition"})[pin.attachment]}</small>
        <button @click=${()=>{const pos=infoPosition(over());if(pos)setPin(pos);}}>Kameramitte übernehmen</button>
        <div class="numbers">${num("X (m)",pin.x,-100000,100000,.1,x=>setPin({x}))}${num("Höhe Y (m)",pin.y,-100000,100000,.1,y=>setPin({y}))}${num("Z (m)",pin.z,-100000,100000,.1,z=>setPin({z}))}</div>
        ${select("Sichtbar",visibility,pin.visibility,value=>setPin({visibility:value}))}
        ${num("Maximaler Kameraabstand (m)",pin.distance,0,200,1,distance=>setPin({distance}))}
        <label class="check"><input type="checkbox" .checked=${pin.occlusion} @change=${e=>setPin({occlusion:e.target.checked})}>Durch Gebäude verdecken lassen</label>
        <button @click=${()=>{host._infoPlacement=null;set(pins.filter(p=>p.id!==pin.id));}}>Infokarte entfernen</button>
      </div>
    </div>`:html`<small>Wähle eine Vorlage und tippe anschließend auf die gewünschte Stelle im Modell.</small>`}
  </section>`;
}
function freeBox(pin,cell){
  const count=infoGrid(pin).rows;
  return cell.row.box??tileBox({x:cell.slot%pin.columns*100/pin.columns,y:Math.floor(cell.slot/pin.columns)*100/count,w:100*cell.span/pin.columns,h:100/count});
}
export function renderInfoCard(html,nothing,pin,{hass,history,preview=false,selected,selectRow,move,resize,disabled,action,open}){
  const ico=id=>id?html`<ha-icon icon=${id}></ha-icon>`:nothing;
  const {cells,used,rows}=infoGrid(pin),cols=pin.columns,free=pin.layout==="free";
  const simple=!free&&pin.kind==="pin"&&cells.length===1&&cells[0].row.type==="value";
  const height=pin.height|| (free?Math.min(600,Math.max(165,rows*72+46)):0);
  const position=(slot,span=1)=>`grid-column:${slot%cols+1}/span ${span};grid-row:${Math.floor(slot/cols)+1}`;
  const drop=(event,slot)=>{event.preventDefault();const id=event.dataTransfer?.getData("text/plain");if(id)move?.(id,slot);};
  const actionable=pin.tap==="energy"||pin.tap==="details"&&pin.rows.some(r=>r.entity&&r.type!=="icon");
  const activate=e=>{
    if(preview||!actionable||e.target.closest("button"))return;
    if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;
    e.preventDefault();e.stopPropagation();
    open?.(pin,e.target.closest("[data-row-id]")?.dataset.rowId);
  };
  return html`<article class="info-card ${preview?"info-preview-card":"info-pin"} ${pin.kind==="pin"?"compact":"card"}" data-info-id=${pin.id} ?hidden=${!preview}
    ?data-simple=${simple} ?data-free=${free} ?data-tap=${actionable} @click=${activate} @keydown=${activate}
    tabindex=${actionable&&!preview&&open?"0":nothing} role=${actionable&&!preview&&open?"group":nothing}
    aria-label=${pin.title+(pin.tap==="energy"?" · Energie öffnen":pin.tap==="details"?" · Details öffnen":"")}
    style=${`--info-bg:${pin.background}${Math.round(pin.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${pin.accent};--info-fg:${pin.foreground};--info-width:${pin.width}px;--info-size:${14*pin.size/100}px;--info-cols:${simple||free?1:cols};--info-height:${height?height+"px":"auto"}`}>
    ${!simple&&(pin.title||pin.icon)?html`<div class="info-title">${ico(pin.icon)}<strong>${pin.title}</strong></div>`:nothing}
    <div class="info-content">${cells.map(cell=>{
      const {row,slot,span}=cell,box=free?freeBox(pin,cell):null;
      const style=free?tileStyle(box):simple?"":position(slot,span);
      const state=hass?.states?.[row.entity],label=(simple?pin.title:"")||row.label||state?.attributes?.friendly_name||row.entity||(row.type==="icon"?"":"Entität wählen");
      const value=sensorValue(state,hass?.locale?.language);
      const iconPos=row.iconPosition==="inherit"?pin.iconPosition:row.iconPosition;
      const curve=row.type==="chart"?historyCurve(history?.[row.entity]):"";
      const content=html`${iconPos!=="none"?ico(row.icon||(simple?pin.icon:"")):nothing}
        ${row.type==="icon"?label?html`<span><small title=${label}>${label}</small></span>`:nothing:html`<span><small title=${label}>${label}${simple&&!label.endsWith(":")?":":""}</small><b title=${value}>${value}</b></span>`}
        ${row.type==="chart"?curve?html`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${curve} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:html`<small>Keine Verlaufsdaten</small>`:nothing}`;
      if(!preview&&row.type==="button")return html`<button class="info-cell" style=${style} data-icon-pos=${iconPos} ?disabled=${disabled||!row.entity} aria-label=${label} @click=${e=>{e.stopPropagation();action?.(row);}}>${content}</button>`;
      return html`<div class="info-cell ${row.type}" style=${style} data-icon-pos=${iconPos} data-row-id=${row.id}
        ?data-selected=${preview&&selected===row.id&&!simple} draggable=${preview&&!free&&!simple?"true":"false"}
        role=${preview?"button":"presentation"} tabindex=${preview?"0":"-1"} @click=${()=>preview&&selectRow?.(row)}
        @keydown=${e=>{if(preview&&(e.key==="Enter"||e.key===" ")){e.preventDefault();selectRow?.(row);}}}
        @pointerdown=${e=>{if(preview&&free)dragTile(e,box,next=>resize(row,next));}}
        @dragstart=${e=>{if(preview)e.dataTransfer?.setData("text/plain",row.id);}}
        @dragover=${e=>{if(preview)e.preventDefault();}} @drop=${e=>preview&&drop(e,slot)}>${content}
        ${preview&&free?html`<i class="info-handle"></i>`:nothing}</div>`;
    })}
    ${preview&&!free&&!simple?Array.from({length:Math.min(INFO_SLOTS,(rows+1)*cols)},(_,slot)=>used.has(slot)?nothing:html`<button type="button" class="info-empty" style=${position(slot)} aria-label=${"Position "+(slot+1)} @click=${()=>selected&&move?.(selected,slot)} @dragover=${e=>e.preventDefault()} @drop=${e=>drop(e,slot)}>+</button>`):nothing}
    </div>
    ${actionable?html`<i class="info-chevron" aria-hidden="true"></i>`:nothing}
  </article>`;
}
export function renderInfoCards(html,nothing,over,pins){
  return pins.map(pin=>renderInfoCard(html,nothing,pin,{hass:over.hass,history:over.infoHistory,
    disabled:over.hostPanel.canEdit||over.effective.view?.view_only===true,
    open:over.hostPanel.canEdit?null:(pin,id)=>over.openInfo(pin,id),
    action:row=>over.hostPanel.runAction({kind:row.action,entityId:row.entity})}));
}
export async function refreshInfoHistory(over,pins){
  const ids=[...new Set(pins.flatMap(p=>p.rows.filter(r=>(r.type==="chart"||over.group==="energy"&&p.tap==="energy"&&r.type==="value")&&r.entity).map(r=>r.entity)))].sort().slice(0,48);
  const key=ids.join("|"),now=Date.now();
  if(over.infoHistoryKey===key&&now-(over.infoHistoryTime??0)<300000)return;
  if(globalThis.document?.hidden)return;
  over.infoHistoryKey=key;over.infoHistoryTime=now;
  if(!ids.length){over.infoHistory={};return;}
  try{
    const result=await over.hass.callWS({type:"history/history_during_period",start_time:new Date(now-86400000).toISOString(),entity_ids:ids,minimal_response:true,no_attributes:true,significant_changes_only:false});
    if(over.isConnected&&over.infoHistoryKey===key){over.infoHistory=result??{};over.requestUpdate();if(over.hostPanel?.canEdit)over.hostPanel.requestUpdate();}
  }catch{if(over.isConnected&&over.infoHistoryKey===key){over.infoHistory={};over.requestUpdate();}}
}
