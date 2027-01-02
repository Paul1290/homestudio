// Dashboard-local 3D annotations, independent of room geometry and thermal models.
import {infoGrid,moveInfoTile,INFO_SLOTS} from "./dashboard-info-layout.js";
import {tileBox,tileStyle,dragTile,iconChoices,sensorValue} from "./dashboard-info-tools.js";
import {infoPosition} from "./dashboard-info-anchor.js";
import {templates,cardPreset,designValues,themes,destinations,linksEnergy,homeBox,homeStyle,placeHome} from "./dashboard-card-presets.js";
export {infoPosition};
const kinds={pin:"Kompakter Pin",card:"Infokarte"};
const visibility={all:"In allen Ansichten",overview:"Gebäude / Grundstück",floor:"Nur Etagen / Räume",heat:"Nur Wärme-Fokus",normal:"Außerhalb Wärme-Fokus"};
const rowTypes={value:"Sensorwert",button:"Schaltfläche",chart:"24-Stunden-Verlauf",icon:"Symbol / Text"};
const iconRE=/^mdi:[a-z0-9-]{1,80}$/;
const idRE=/^[a-z0-9_]+\.[a-z0-9_]+$/;
const clamp=(n,min,max,initial)=>Number.isFinite(n)?Math.max(min,Math.min(max,n)):initial;
const color=(s,initial)=>/^#[\da-f]{6}$/i.test(s??"")?s:initial;
const toggleRE=/^(light|switch|fan|input_boolean)\./;
const actionOf=(action,entity)=>action==="toggle"&&(!entity||toggleRE.test(entity))?"toggle":action==="scene"&&(!entity||entity.startsWith("scene."))?"scene":"more-info";
const uid=()=>Math.random().toString(36).slice(2,12);
const known=(choices,v)=>Object.prototype.hasOwnProperty.call(choices,v);
export function infoPins(chrome,home=false){
  const items=home?chrome?.homeCards:chrome?.infoPins;
  return (Array.isArray(items)?items:[]).slice(0,24).filter(p=>p&&typeof p.id==="string").map(p=>({
    id:p.id,title:String(p.title??"Info").slice(0,120),icon:iconRE.test(p.icon)?p.icon:"",
    ...(home?{frame:homeBox(p.frame??{})}:{
    stem:p.stem??!(p.kind==="pin"&&p.rows?.length===1&&p.rows[0]?.type==="value"&&p.layout!=="free"),
    occlusion:p.occlusion!==false,
    scene:p.scene??"site",building:p.building??"",floor:p.floor??"",
    attachment:["world","floor","roof","auto"].includes(p.attachment)?p.attachment:"auto",roofKey:typeof p.roofKey==="string"?p.roofKey.slice(0,200):"",
    x:clamp(p.x,-100000,100000,0),y:clamp(p.y,-100000,100000,0),z:clamp(p.z,-100000,100000,0),
    visibility:Object.prototype.hasOwnProperty.call(visibility,p.visibility)?p.visibility:"overview",
    distance:clamp(p.distance,0,200,45)}),
    kind:p.kind==="pin"?"pin":"card",design:known(themes,p.design)?p.design:"classic",
    solar:p.solar??(p.icon==="mdi:solar-power"&&(p.arrow==="heat"||p.tap==="heat")),
    collector:typeof p.collector==="string"?p.collector.slice(0,200):"",
    arrow:p.arrow==="building"?"home":known(destinations,p.arrow)?p.arrow:"same",
    width:clamp(p.width,120,420,210),opacity:clamp(p.opacity,15,100,88),
    layout:p.layout==="free"?"free":"grid",height:clamp(p.height,0,600,0),
    tap:p.tap==="building"?"home":known(destinations,p.tap)?p.tap:p.kind==="pin"?"details":"none",
    size:clamp(p.size,80,140,100),columns:clamp(Math.round(p.columns),1,3,1),
    background:color(p.background,"#172731"),accent:color(p.accent,"#a7e8db"),foreground:color(p.foreground,"#edf5f7"),
    iconPosition:p.iconPosition==="top"?"top":"left",
    rows:(Array.isArray(p.rows)?p.rows:[]).slice(0,12).filter(r=>r&&typeof r.id==="string").map(r=>({
      id:r.id,type:Object.prototype.hasOwnProperty.call(rowTypes,r.type)?r.type:"value",entity:idRE.test(r.entity)?r.entity:"",
      label:String(r.label??"").slice(0,120),icon:iconRE.test(r.icon)?r.icon:"",
      ...(r.box&&["x","y","w","h"].every(k=>Number.isFinite(r.box[k]))?{box:tileBox(r.box)}:{}),
      iconOnly:r.iconOnly===true&&r.type==="button",
      effect:["glow","pulse"].includes(r.effect)?r.effect:"none",
      part:["icon","text"].includes(r.part)?r.part:"both",
      when:["below","on","always"].includes(r.when)?r.when:"above",
      threshold:clamp(r.threshold,-1e9,1e9,0),source:idRE.test(r.source)?r.source:"",
      action:actionOf(r.action,r.entity??""),
      ...(Number.isInteger(r.slot)?{slot:clamp(r.slot,0,INFO_SLOTS-1,0)}:{}),
      ...(Number.isInteger(r.span)?{span:clamp(r.span,1,3,1)}:{}),
      iconPosition:["left","top","none"].includes(r.iconPosition)?r.iconPosition:"inherit",
    })),
  }));
}
export function rowEffect(row,states){
  if(!row.effect||row.effect==="none")return "";
  if(row.when==="always")return row.effect;
  const raw=states?.[row.source||row.entity]?.state;
  if(row.when==="on")return raw==="on"?row.effect:"";
  if(raw==null||!String(raw).trim()||!Number.isFinite(Number(raw)))return "";
  return (row.when==="below"?Number(raw)<row.threshold:Number(raw)>row.threshold)?row.effect:"";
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
    if(!r)return [];
    const raw=r.s??r.state,n=Number(raw),stamp=r.lu??r.lc??r.last_updated??r.last_changed;
    if(raw==null||!String(raw).trim()||!Number.isFinite(n))return [];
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
  const home=!!host._editingHome,key=home?"homeCards":"infoPins";
  const pins=infoPins(page.chrome,home),over=()=>host.renderRoot.querySelector("homestudio-overview");
  const set=next=>host.edit(layout=>{const p=layout.pages.find(p=>p.id===page.id);p.chrome={...p.chrome,[key]:next};});
  const update=(pin,patch)=>set(pins.map(p=>p.id===pin.id?{...p,...patch}:p));
  const opts=(o,value)=>Object.entries(o).map(([id,label])=>html`<option value=${id} ?selected=${value===id}>${label}</option>`);
  const text=(title,value,change,extra="")=>html`<label>${title}<input maxlength="120" .value=${value} placeholder=${extra} @change=${e=>change(e.target.value.trim())}></label>`;
  const num=(title,value,min,max,step,change)=>html`<label>${title}<input type="number" min=${min} max=${max} step=${step} .value=${String(value)} @change=${e=>{const v=e.target.valueAsNumber;if(Number.isFinite(v))change(clamp(v,min,max,value));else e.target.value=String(value);}}></label>`;
  const select=(title,choices,value,change)=>html`<label>${title}<select @change=${e=>change(e.target.value)}>${opts(choices,value)}</select></label>`;
  const picker=(pin,row,updateRow)=>html`<label>Entität<input list="hs-info-entities" .value=${row.entity} placeholder=${row.type==="button"?"Gerät oder Szene suchen":"Sensor suchen"} @change=${e=>{const v=e.target.value.trim();if(!v||idRE.test(v))updateRow({entity:v,action:actionOf(row.action,v)});else e.target.value=row.entity;}}></label>`;
  const pin=pins.find(p=>p.id===host._infoSelected)??pins[0];
  const frame=pin?.frame;
  const collectors=over()?.targets?.filter(i=>i.collector)??[];
  const resizeFrame=patch=>set(placeHome(pins,pin.id,{...frame,...patch}));
  const check=(label,active,fn)=>html`<label class="check"><input type="checkbox" .checked=${active} @change=${e=>fn(e.target.checked)}>${label}</label>`;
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
  const ids=Object.keys(host.hass?.states??{}).filter(id=>selected?.type!=="button"||
    (selected.action==="toggle"?toggleRE.test(id):selected.action!=="scene"||id.startsWith("scene."))).sort();
  const patchRow=(row,patch)=>setPin({rows:pin.rows.map(r=>r.id===row.id?{...r,...patch}:r)});
  const addRow=type=>{
    const row={id:uid(),type,entity:"",label:"",icon:type==="icon"?"mdi:flash":"",action:"more-info"};
    host._infoRow=row.id;setPin({rows:[...pin.rows,row]});
  };
  const changeArea=isHome=>{
    host._editingHome=isHome;host._infoRow="";host._infoSelected="";
    host._infoPlacement=null;host._cardTemplate=null;
    const ov=over();
    ov?.selectGroup("home");
    if(isHome&&ov?.renderRoot.querySelector(".mobileSearch")?.offsetWidth)ov.drawer=true;
    else if(ov)ov.drawer=false;
    ov?.requestUpdate();pickTab("content");
  };
  const template=host._cardTemplate??(home?"light":"empty");
  const addPin=()=>{
    const pos=home?{}:infoPosition(over());if(!pos)return;
    const preset=cardPreset(template,uid);
    if(home){
      const y=Math.max(0,...pins.map(p=>p.frame.y+p.frame.h+8));
      const h=({solar:148,climate:124,power:156,battery:156,pv:68})[template]??92;
      preset.frame={x:0,y:Math.min(y,36000),w:100,h};
    }
    const p=infoPins({[key]:[{id:uid(),visibility:pos.floor?"floor":"overview",...pos,...preset}]},home)[0];
    host._infoSelected=p.id;host._infoRow="";host._infoTab="content";
    set([...pins,p]);
    if(!home)openPlace(p);
    else over()?.selectGroup("home");
  };
  const ready=pins.length<24&&(home||!!over()?.viewer);
  const free=pin?.layout==="free";
  const setGraph=(row,on)=>{
    const rows=pin.rows.map(r=>r===row?{...r,type:on?"chart":"value"}:r);
    const height=on?Math.max(122,frame?.h??pin.height):68;
    const compact=pin.kind==="pin"&&rows.length===1&&!free;
    const next={...pin,rows,...(compact&&!home&&pin.height?{height:on?height:pin.height===122?60:pin.height}:{})};
    const cards=pins.map(p=>p===pin?next:p);
    set(compact&&home?placeHome(cards,pin.id,{...frame,h:on?height:frame.h===122?68:frame.h}):cards);
  };
  const sizeFields=()=>html`<div class="info-pair">
    ${home?num("Breite (%)",frame.w,30,100,1,w=>resizeFrame({w})):num("Breite (px)",pin.width,120,420,1,width=>setPin({width}))}
    ${home?num("Höhe (px)",frame.h,60,600,1,h=>resizeFrame({h})):num("Höhe (px)",pin.height,0,600,1,height=>setPin({height}))}
  </div>`;
  const hasButton=pin?.rows.length===1&&pin.rows[0].type==="button"&&pin.kind==="pin"&&!free;
  return html`<section class="prefs info-editor">
    <div class="info-areas">${["Im Modell","Home"].map((name,i)=>html`<button data-card-area=${i?"home":"model"} aria-pressed=${home===!!i} @click=${()=>changeArea(!!i)}>${name}</button>`)}</div>
    <div class="info-adds">
      <select aria-label="Vorlage" @change=${e=>{host._cardTemplate=e.target.value;host.requestUpdate();}}>${opts(templates,template)}</select>
      <button class="primary" data-info-add ?disabled=${!ready} @click=${addPin}>＋ Hinzufügen</button>
    </div>
    <datalist id="hs-mdi">${iconChoices("").map(i=>html`<option value=${i}></option>`)}</datalist>
    <datalist id="hs-info-entities">${ids.map(id=>html`<option value=${id}>${host.hass.states[id].attributes?.friendly_name??id}</option>`)}</datalist>
    ${pin?html`<select aria-label="Infokarte auswählen" @change=${e=>{
      host._infoSelected=e.target.value;host._infoPlacement=null;host._infoRow="";over()?.requestUpdate();host.requestUpdate();
    }}>${pins.map((p,i)=>html`<option value=${p.id} ?selected=${p===pin}>${i+1} · ${p.title||kinds[p.kind]}</option>`)}</select>
    <div class="info-config" data-info-config=${pin.id}>
      ${host._infoPlacement===pin.id?html`<div class="info-placement-note">Im Modell auf Dach oder Boden tippen. <button @click=${()=>{host._infoPlacement=null;over()?.requestUpdate();host.requestUpdate();}}>Abbrechen</button></div>`:nothing}
      <div class="info-preview" style=${home?"--board-width:"+((over()?.renderRoot.querySelector(".results")?.clientWidth||240)-6)+"px":""}>
        ${renderInfoCard(html,nothing,pin,{hass:host.hass,history:over()?.infoHistory,preview:true,selected:selected?.id,
          selectRow:chooseRow,resize:(row,box)=>{host._infoRow=row.id;patchRow(row,{box});},
          move:(id,slot)=>setPin({rows:moveInfoTile(pin,id,slot)})})}
      </div>
      <div class="info-tabs">${Object.entries({content:"Inhalt",design:"Design",place:"Position"}).map(([id,name])=>html`<button data-info-tab=${id} aria-pressed=${tab===id} @click=${()=>pickTab(id)}>${name}</button>`)}</div>
      <div class="info-form" ?hidden=${tab!=="content"}>
        ${text("Titel",pin.title,title=>setPin({title}))}
        ${pin.rows.length>1?html`<select aria-label="Element bearbeiten" @change=${e=>chooseRow(pin.rows.find(r=>r.id===e.target.value))}>
          ${pin.rows.map((r,i)=>html`<option value=${r.id} ?selected=${r===selected}>${i+1} · ${r.label||r.entity||rowTypes[r.type]}</option>`)}
        </select>`:nothing}
        ${pin.rows.map(row=>{
          const change=patch=>patchRow(row,patch);
          const cell=infoGrid(pin).cells.find(c=>c.row.id===row.id),box=freeBox(pin,cell);
          const shift=n=>setPin({rows:moveInfoTile(pin,row.id,n)});
          const sensor=["value","chart"].includes(row.type);
          return html`<div class="info-form info-row" ?hidden=${row!==selected} data-info-row=${row.id}>
            ${row.type==="icon"?text("Beschriftung",row.label,label=>change({label})):picker(pin,row,change)}
            ${sensor?check("24-Stunden-Graph",row.type==="chart",v=>setGraph(row,v)):nothing}
            ${row.type==="button"?select("Aktion",{"more-info":"Details öffnen",...(!row.entity||toggleRE.test(row.entity)?{toggle:"Ein / Aus"}:{}),...(!row.entity||row.entity.startsWith("scene.")?{scene:"Szene starten"}:{})},row.action,action=>change({action})):nothing}
            ${row.type==="button"?check("Nur Symbol",row.iconOnly,iconOnly=>change({iconOnly})):nothing}
            <details><summary>Effekt${row.effect==="none"?"":row.effect==="pulse"?" · Pulsieren":" · Leuchten"}</summary>
              ${select("Animation",{none:"Aus",glow:"Leuchten",pulse:"Pulsieren"},row.effect,effect=>change({effect}))}
              ${row.effect!=="none"?html`
                ${!row.iconOnly?select("Auf",{both:"Symbol und Text",icon:"Symbol",text:"Text"},row.part,part=>change({part})):nothing}
                ${select("Aktiv bei",{above:"Wert über",below:"Wert unter",on:"Eingeschaltet",always:"Immer"},row.when,when=>change({when}))}
                ${row.when!=="always"?html`<label>Auslöser<input list="hs-effect-sources" .value=${row.source} placeholder=${row.entity||"Sensor wählen"} @change=${e=>{
                  const source=e.target.value.trim();if(!source||idRE.test(source))change({source});else e.target.value=row.source;
                }}></label>${row===selected?html`<datalist id="hs-effect-sources">${Object.keys(host.hass?.states??{}).map(id=>html`<option value=${id}></option>`)}</datalist>`:nothing}`:nothing}
                ${["above","below"].includes(row.when)?num("Schwelle",row.threshold,-1e9,1e9,"any",threshold=>change({threshold})):nothing}
              `:nothing}
            </details>
            <details><summary>Element anpassen</summary>
              ${select("Typ",rowTypes,row.type,type=>change({type}))}
              ${row.type==="icon"?nothing:text("Beschriftung",row.label,label=>change({label}))}
              ${icons(row.icon,row.label+" "+pin.title,row.entity,icon=>change({icon}))}
              ${select("Symbolposition",{inherit:"Wie Karte",left:"Links",top:"Oben",none:"Ausblenden"},row.iconPosition,iconPosition=>change({iconPosition}))}
              ${free?html`<div class="info-pair">${Object.entries({x:"Links",y:"Oben",w:"Breite",h:"Höhe"}).map(([k,n])=>num(n+" (%)",box[k],0,100,1,v=>change({box:tileBox({...box,[k]:v})})))}</div>`:html`
                ${num("Breite (Spalten)",cell.span,1,pin.columns,1,span=>change({span:Math.round(span)}))}
                ${num("Zeile",Math.floor(cell.slot/pin.columns)+1,1,Math.floor(INFO_SLOTS/pin.columns),1,n=>shift((Math.round(n)-1)*pin.columns+cell.slot%pin.columns))}
                ${num("Spalte",cell.slot%pin.columns+1,1,pin.columns,1,n=>shift(Math.floor(cell.slot/pin.columns)*pin.columns+Math.round(n)-1))}`}
              <button @click=${()=>setPin({rows:pin.rows.filter(r=>r.id!==row.id)})}>Element entfernen</button>
            </details>
          </div>`;
        })}
        <select aria-label="Inhalt hinzufügen" ?disabled=${pin.rows.length>=12} @change=${e=>{if(e.target.value)addRow(e.target.value);e.target.value="";}}>
          <option value="">＋ Inhalt hinzufügen</option>${opts(rowTypes,"")}
        </select>
        <details><summary>Antippen · Karte und Pfeil</summary>
          ${hasButton?html`<small>Die Schaltfläche führt die gewählte Aktion aus.</small>`:select("Klick auf Karte",destinations,pin.tap,tap=>setPin({tap}))}
          ${select("Pfeil",{...destinations,none:"Ausblenden",same:"Wie Karte"},pin.arrow,arrow=>setPin({arrow}))}
          ${(pin.tap==="heat"||pin.arrow==="heat")&&collectors.length?select("Solarthermie",{"": "Automatisch",...Object.fromEntries(collectors.map(i=>[i.collector,i.planName+" · "+i.name]))},pin.collector,collector=>setPin({collector})):nothing}
        </details>
      </div>
      <div class="info-form" ?hidden=${tab!=="design"}>
        ${select("Design",themes,pin.design,id=>setPin(designValues(id)))}
        ${select("Darstellung",kinds,pin.kind,kind=>setPin({kind}))}
        ${sizeFields()}
        ${!home?html`<small>Höhe 0 passt sich dem Inhalt an.</small>
          ${check("Pin-Linie unter der Karte",pin.stem,stem=>setPin({stem}))}`:nothing}
        ${select("Anordnung",{grid:"Raster",free:"Frei verschieben"},pin.layout,layout=>setPin({layout}))}
        ${free?html`<small>Element ziehen. Am Griff unten rechts die Größe ändern.</small>`:num("Spalten",pin.columns,1,3,1,columns=>setPin({columns:Math.round(columns),rows:pin.rows.map(({slot,...r})=>r)}))}
        <details><summary>Farben, Symbole & Schrift</summary>
          ${icons(pin.icon,pin.title,selected?.entity??"",icon=>setPin({icon}))}
          ${select("Symbole",{left:"Links",top:"Oben"},pin.iconPosition,iconPosition=>setPin({iconPosition}))}
          <div class="info-pair">${num("Deckkraft (%)",pin.opacity,15,100,1,opacity=>setPin({opacity}))}
          ${num("Schriftgröße (%)",pin.size,80,140,1,size=>setPin({size}))}</div>
          <div class="numbers">${[["background","Fläche"],["accent","Akzent"],["foreground","Schrift"]].map(([key,label])=>html`<label>${label}<input type="color" .value=${pin[key]} @change=${e=>setPin({[key]:e.target.value})}></label>`)}</div>
        </details>
      </div>
      <div class="info-form" ?hidden=${tab!=="place"}>
        ${home?html`<small>Die Karte in der Home-Leiste ziehen. Am Griff unten rechts die Größe ändern.</small>
          <div class="info-pair">${num("Links (%)",frame.x,0,100-frame.w,1,x=>resizeFrame({x}))}${num("Oben (px)",frame.y,0,36000,1,y=>resizeFrame({y}))}</div>`:html`
          <button data-info-place @click=${()=>openPlace(pin)}>Position im 3D-Modell wählen</button>
          <small class="info-anchor-note">${({roof:"Am Dach befestigt",floor:"An Etage befestigt",auto:"Automatische Zuordnung",world:"Feste Grundstücksposition"})[pin.attachment]}</small>
          ${select("Sichtbar",visibility,pin.visibility,value=>setPin({visibility:value}))}
          ${num("Maximaler Kameraabstand (m)",pin.distance,0,200,1,distance=>setPin({distance}))}
          ${check("Durch Gebäude verdecken lassen",pin.occlusion,occlusion=>setPin({occlusion}))}
          <details><summary>Koordinaten</summary>
            <button @click=${()=>{const pos=infoPosition(over());if(pos)setPin(pos);}}>Kameramitte übernehmen</button>
            <div class="numbers">${num("X (m)",pin.x,-100000,100000,.1,x=>setPin({x}))}${num("Höhe Y (m)",pin.y,-100000,100000,.1,y=>setPin({y}))}${num("Z (m)",pin.z,-100000,100000,.1,z=>setPin({z}))}</div>
          </details>`}
        <button @click=${()=>{host._infoPlacement=null;set(pins.filter(p=>p.id!==pin.id));}}>Karte entfernen</button>
      </div>
    </div>`:html`<small>${home?"Wähle eine Vorlage für die Seitenleiste. Die Karten kannst du dort direkt verschieben und skalieren.":"Wähle eine Vorlage und tippe anschließend auf die gewünschte Stelle im Modell."}</small>`}
  </section>`;
}
function freeBox(pin,cell){
  const count=infoGrid(pin).rows;
  return cell.row.box??tileBox({x:cell.slot%pin.columns*100/pin.columns,y:Math.floor(cell.slot/pin.columns)*100/count,w:100*cell.span/pin.columns,h:100/count});
}
export function renderInfoCard(html,nothing,pin,{hass,history,preview=false,selected,selectRow,move,resize,disabled,action,open}){
  const ico=id=>id?html`<ha-icon icon=${id}></ha-icon>`:nothing;
  const {cells,used,rows}=infoGrid(pin),cols=pin.columns,free=pin.layout==="free";
  const home=!!pin.frame;
  const simple=!free&&pin.kind==="pin"&&cells.length===1&&cells[0].row.type!=="icon";
  const device=simple&&cells[0].row.type==="button";
  const arrow=pin.arrow==="same"?(device?"none":pin.tap):pin.arrow;
  const height=pin.frame?pin.frame.h-6:pin.height|| (free?Math.min(600,Math.max(165,rows*72+46)):0);
  const position=(slot,span=1)=>`grid-column:${slot%cols+1}/span ${span};grid-row:${Math.floor(slot/cols)+1}`;
  const drop=(event,slot)=>{event.preventDefault();const id=event.dataTransfer?.getData("text/plain");if(id)move?.(id,slot);};
  const available=target=>target!=="none"&&(target!=="details"||pin.rows.some(r=>r.entity&&r.type!=="icon"));
  const actionable=!device&&available(pin.tap),showArrow=available(arrow);
  const activate=e=>{
    if(preview||!actionable||e.target.closest("button"))return;
    if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;
    e.preventDefault();e.stopPropagation();
    open?.(pin,pin.tap,e.target.closest("[data-row-id]")?.dataset.rowId);
  };
  return html`<article class="info-card ${preview?"info-preview-card":home?"home-card":"info-pin"} ${pin.kind==="pin"?"compact":"card"}" data-info-id=${pin.id} ?hidden=${!preview&&!home}
    data-design=${pin.design} ?data-stem=${pin.stem} ?data-arrow=${showArrow} ?data-device=${device} ?data-home=${home} ?data-on=${device&&cells[0].row.action==="toggle"&&hass?.states?.[cells[0].row.entity]?.state==="on"}
    ?data-solar=${pin.solar&&!free&&!simple} ?data-simple=${simple} ?data-free=${free} ?data-tap=${actionable} @click=${activate} @keydown=${activate}
    tabindex=${actionable&&!preview&&open?"0":nothing} role=${actionable&&!preview&&open?"group":nothing}
    aria-label=${pin.title+(actionable?" · "+destinations[pin.tap]:"")}
    style=${`--info-bg:${pin.background}${Math.round(pin.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${pin.accent};--info-fg:${pin.foreground};--info-width:${home?"calc(var(--board-width,240px) * "+pin.frame.w/100+")":pin.width+"px"};--info-size:${14*pin.size/100}px;--info-cols:${simple||free?1:cols};--info-height:${height?height+"px":"auto"}`}>
    ${!simple&&(pin.title||pin.icon)?html`<div class="info-title">${ico(pin.icon)}<strong>${pin.title}</strong></div>`:nothing}
    <div class="info-content">${cells.map(cell=>{
      const {row,slot,span}=cell,box=free?freeBox(pin,cell):null;
      const style=free?tileStyle(box):simple?"":position(slot,span);
      const state=hass?.states?.[row.entity],label=(simple?pin.title:"")||row.label||state?.attributes?.friendly_name||row.entity||(row.type==="icon"?"":"Entität wählen");
      const toggle=row.type==="button"&&row.action==="toggle";
      const value=toggle?({on:"Ein",off:"Aus"}[state?.state]??"—"):row.type==="button"&&row.action==="scene"?"Starten":sensorValue(state,hass?.locale?.language);
      const iconPos=row.iconOnly?"only":row.iconPosition==="inherit"?pin.iconPosition:row.iconPosition;
      const curve=row.type==="chart"&&history?.[row.entity];
      const effect=rowEffect(row,hass?.states),part=row.iconOnly?"icon":row.part;
      const content=row.iconOnly?ico(row.icon||pin.icon||"mdi:power"):html`${iconPos!=="none"?ico(row.icon||(simple?pin.icon:"")):nothing}
        ${row.type==="icon"?label?html`<span><small title=${label}>${label}</small></span>`:nothing:html`<span><small title=${label}>${label}${simple&&!device&&!label.endsWith(":")?":":""}</small><b title=${value}>${value}</b></span>`}
        ${row.type==="chart"?curve?html`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${curve} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:html`<small>Keine Verlaufsdaten</small>`:nothing}`;
      if(!preview&&row.type==="button")return html`<button class="info-cell" title=${label+" · "+value} data-effect=${effect} data-part=${part} style=${style} data-icon-pos=${iconPos} ?disabled=${disabled||!row.entity||toggle&&!["on","off"].includes(state?.state)} aria-pressed=${toggle?String(state?.state==="on"):nothing} aria-label=${label} @click=${e=>{e.stopPropagation();action?.(row);}}>${content}</button>`;
      return html`<div class="info-cell ${row.type}" data-effect=${effect} data-part=${part} title=${row.iconOnly?label:nothing} style=${style} data-icon-pos=${iconPos} data-row-id=${row.id}
        ?data-selected=${preview&&selected===row.id&&!simple} draggable=${preview&&!free&&!simple?"true":"false"}
        role=${preview?"button":"presentation"} tabindex=${preview?"0":"-1"} @click=${()=>preview&&selectRow?.(row)}
        @keydown=${e=>{if(preview&&(e.key==="Enter"||e.key===" ")){e.preventDefault();selectRow?.(row);}}}
        @pointerdown=${e=>{if(preview&&free)dragTile(e,box,next=>resize(row,next));}}
        @dragstart=${e=>{if(preview)e.dataTransfer?.setData("text/plain",row.id);}}
        @dragover=${e=>{if(preview)e.preventDefault();}} @drop=${e=>preview&&drop(e,slot)}>${content}
        ${preview&&free?html`<i class="info-handle"></i>`:nothing}</div>`;
    })}
    ${preview&&!free&&!simple?Array.from({length:Math.min(INFO_SLOTS,(rows+(height?0:1))*cols)},(_,slot)=>used.has(slot)?nothing:html`<button type="button" class="info-empty" style=${position(slot)} aria-label=${"Position "+(slot+1)} @click=${()=>selected&&move?.(selected,slot)} @dragover=${e=>e.preventDefault()} @drop=${e=>drop(e,slot)}>+</button>`):nothing}
    </div>
    ${showArrow?html`<button class="info-arrow" aria-label=${destinations[arrow]+" öffnen"} ?disabled=${preview||!open}
      @click=${e=>{e.stopPropagation();open?.(pin,arrow);}}><i class="info-chevron"></i></button>`:nothing}
  </article>`;
}
export function renderInfoCards(html,nothing,over,pins){
  const host=over.hostPanel;
  const edit=host.editHome;
  const options={hass:over.hass,history:over.infoHistory,disabled:host.canEdit||over.effective.view?.view_only===true,
    open:host.canEdit?null:(pin,target,id)=>over.openInfo(pin,target,id),
    action:row=>host.runAction({kind:row.action,entityId:row.entity})};
  return pins.map(pin=>{
    const card=renderInfoCard(html,nothing,pin,options);
    if(!pin.frame)return card;
    const select=()=>{if(edit){host._infoSelected=pin.id;host._infoRow="";host.requestUpdate();over.requestUpdate();}};
    const grab=e=>{
      if(!edit)return;
      select();
      dragTile(e,pin.frame,b=>host.edit(layout=>{
        const chrome=layout.pages.find(p=>p.id===over.pageData.id).chrome;
        chrome.homeCards=placeHome(chrome.homeCards,pin.id,b);
      }),{box:homeBox,style:homeStyle});
    };
    return html`<div class="home-tile" data-home-id=${pin.id} style=${homeStyle(pin.frame)}
      ?data-edit=${edit} ?data-current=${edit&&pin.id===(host._infoSelected||pins[0].id)}
      @pointerdown=${grab} @click=${select}>${card}${edit?html`<i class="info-handle"></i>`:nothing}</div>`;
  });
}
export async function refreshInfoHistory(over,pins){
  const ids=[...new Set(pins.flatMap(p=>p.rows.filter(r=>(r.type==="chart"||over.group==="energy"&&linksEnergy(p)&&r.type==="value")&&r.entity).map(r=>r.entity)))].sort().slice(0,48);
  const key=ids.join("|"),now=Date.now();
  const prev=over.historyRequest,connection=over.hass?.connection;
  if(prev?.key===key&&prev.connection===connection&&now<prev.next)return;
  if(globalThis.document?.hidden||!over.isConnected)return;
  // Compare requests by identity. Home → Energie → Home can request the same
  // entity set twice and the older response may arrive last.
  const request=over.historyRequest={key,connection,next:now+300000};
  if(!ids.length){over.infoHistory={};return;}
  try{
    const result=await over.hass.callWS({type:"history/history_during_period",start_time:new Date(now-86400000).toISOString(),entity_ids:ids,minimal_response:true,no_attributes:true,significant_changes_only:false});
    if(!over.isConnected||over.historyRequest!==request)return;
    // Only the small SVG polylines are shared by the editor, Home and Energy.
    over.infoHistory=Object.fromEntries(ids.map(id=>[id,historyCurve(result?.[id])]));
  }catch{
    if(!over.isConnected||over.historyRequest!==request)return;
    request.next=Date.now()+60000;
    over.infoHistory={};
  }
  over.requestUpdate();
  if(over.hostPanel?.canEdit)over.hostPanel.requestUpdate();
}
