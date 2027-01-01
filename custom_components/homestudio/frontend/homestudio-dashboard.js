function _e({LitElement:s,html:i,css:x,nothing:c,weatherEntity:P,icon:C}){var N={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function k(h){let p=h.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),M=p.length?Math.min(...p):0,S=p.length?Math.max(...p):1;return{min:M,span:Math.max(1,S-M)}}function z(h){return N[h]?.[0]??"weather-cloudy-alert"}function T(h){return/sunny|partlycloudy/.test(h??"")?"sun":/rain|lightning|hail/.test(h??"")?"rain":/snow/.test(h??"")?"snow":"cloud"}class $ extends s{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let p of this._unsubs)Promise.resolve().then(()=>p()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let p=this.widget?.entityId||this.hass&&P(this.hass),M=this.hass?.connection,S=p&&this.hass?.states?.[p];if(!p||!M||!S){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(S.attributes?.supported_features??0),o=p+":"+e;if(o===this._key&&M===this._conn)return;this.stopForecasts(),this._conn=M,this._key=o,this._forecasts={};let r=this._generation;for(let[u,g]of[["daily",1],["hourly",2]])e&&!(e&g)||Promise.resolve().then(()=>M.subscribeMessage(f=>{if(r===this._generation&&this.isConnected){let m=f?.forecast??f?.event?.forecast;Array.isArray(m)&&(this._forecasts={...this._forecasts,[u]:m})}},{type:"weather/subscribe_forecast",entity_id:p,forecast_type:u})).then(f=>{if(r!==this._generation||!this.isConnected)return f();this._unsubs.push(f)}).catch(()=>{})}render(){let p=this.widget??{},M=p.entityId||this.hass&&P(this.hass),S=M&&this.hass?.states?.[M],e=S?.attributes??{},o=S?.state??"",r=this.hass?.language||"de",u=e.temperature_unit??"\xB0C",g=(I,d="\xB0")=>Number.isFinite(I)?Math.round(I)+d:"\u2013",f=I=>customElements.get("ha-icon")?i`<ha-icon class=${"wx-icon "+T(I)} icon=${"mdi:"+z(I)}></ha-icon>`:i`<span class="wx-icon symbol">${C(/rain|pour|hail|lightning/.test(I)?"rain":I==="sunny"?"sun":"cloud")}</span>`,m=(I,d)=>{let b=new Date(I);return Number.isFinite(b.getTime())?b.toLocaleString(r,d):"\u2013"},y=(this._forecasts.daily??[]).slice(0,5),D=(this._forecasts.hourly??[]).slice(0,6),K=k(y),W=Number.isFinite(e.temperature);return i`<section class="wx-card">${p.showTitle!==!1?i`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:c}<div class="current">${f(o)}<div class="reading"><strong>${W?g(e.temperature):"\u2013"}</strong><span>${N[o]?.[1]??"Keine Wetterdaten"} ${W&&u!=="\xB0C"?u:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?i`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:c}${Number.isFinite(e.wind_speed)?i`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:c}</div>
 ${D.length?i`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${D.map(I=>i`<div><span>${m(I.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${f(I.condition)}<b>${g(I.temperature)}</b></div>`)}</div></div>`:c}
 ${y.length?i`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${y.map(I=>{let d=I.temperature,b=I.templow,E=Number.isFinite(d)&&Number.isFinite(b),q=Math.min(b,d),H=Math.max(b,d),G=E?Math.max(0,Math.min(100,(q-K.min)/K.span*100)):0,R=E?Math.max(0,Math.min(100-G,(H-q)/K.span*100)):0;return i`<div class="day"><span>${m(I.datetime,{weekday:"short"})}</span>${f(I.condition)}<b class="low">${g(b)}</b><div class="track">${E?i`<i style=${"left:"+G+"%;width:"+R+"%"}></i>`:c}</div><b>${g(d)}</b></div>`})}</div>`:c}</section>`}static styles=x`
 :host{display:block;width:100%;height:100%;min-width:0;container-type:size;color:inherit;font-family:inherit}
 *{box-sizing:border-box}.wx-card{height:100%;overflow:auto;scrollbar-width:thin;scrollbar-color:#ffffff20 transparent;padding:clamp(10px,4cqw,20px);display:flex;flex-direction:column;gap:10px;font-size:calc(12px * var(--studio-font,1));font-variant-numeric:tabular-nums}
 header{display:flex;justify-content:space-between;align-items:center;color:#b8c5d2;font-size:.86em;font-weight:650;letter-spacing:1.6px}.live{display:flex;align-items:center;gap:5px;font-size:.85em;letter-spacing:0;font-weight:500}.live i{width:5px;height:5px;border-radius:50%;background:#75cbbb}
 .current{display:flex;align-items:center;gap:clamp(10px,5cqw,22px);min-height:44px}.current>.wx-icon{--mdc-icon-size:clamp(32px,24cqw,88px);flex:none;filter:drop-shadow(0 3px 8px #0002)}.reading{min-width:0;display:grid;gap:2px}.reading strong{font-size:calc(clamp(25px,19cqw,68px) * var(--studio-font,1));font-weight:550;letter-spacing:-.055em;line-height:1}.reading>span{font-size:.98em;color:#c3d0db;line-height:1.3}
 .wx-icon{color:#d2e0ed}.wx-icon.sun{color:#f3cb78}.wx-icon.rain{color:#8ac6e8}.wx-icon.snow{color:#d1efff}.meta{display:flex;flex-wrap:wrap;gap:6px 12px;color:#aabaca}.meta:empty{display:none}.meta span{display:flex;align-items:center;gap:4px}.meta ha-icon{--mdc-icon-size:15px}
 .forecast{border-top:1px solid #ffffff13;padding-top:9px;min-width:0}.section-title{font-size:.82em;letter-spacing:.7px;color:#aabaca;margin-bottom:8px}.hours{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}.hours>div{display:grid;justify-items:center;gap:5px;min-width:0}.hours span{color:#b4c1ce;font-size:.84em}.hours ha-icon{--mdc-icon-size:clamp(15px,9cqw,28px)}b{font-weight:600}.day{display:grid;grid-template-columns:2.3em 1.5em 2.4em minmax(12px,1fr) 2.4em;align-items:center;gap:5px;min-height:25px}.day>span{color:#c6d1dc}.day ha-icon{--mdc-icon-size:18px}.day b{text-align:right}.low{color:#a1b6cb}.track{height:6px;border-radius:99px;background:#ffffff0e;position:relative;overflow:hidden}.track i{position:absolute;height:100%;border-radius:99px;background:linear-gradient(90deg,#82b9de,#87cdbb,#eed092)}
 @container(max-height:150px){.wx-card{gap:5px}.forecast{display:none}.current>.wx-icon{--mdc-icon-size:clamp(28px,14cqh,48px)}.reading strong{font-size:calc(clamp(22px,25cqh,40px) * var(--studio-font,1))}}@container(max-width:150px){.meta{display:none}.current{gap:5px}.reading strong{font-size:calc(28px * var(--studio-font,1))}.day{gap:2px;grid-template-columns:1.8em 1.3em 2em minmax(5px,1fr) 2em}.hours{grid-template-columns:repeat(3,minmax(0,1fr))}}

 :host{font:400 14px/1.4 var(--primary-font-family,system-ui,sans-serif);--w-text:var(--hs-soft,#b8c5d2)}
 :host :is(header,.meta,.section-title,.reading span,.hours span){color:var(--w-text)}
 :host .live i{background:var(--hs-accent,#99edd0)}
 :host .forecast{border-color:var(--hs-line,#ffffff20)}
 :host .current .wx-icon{color:var(--hs-accent,#99edd0)}
 .wx-icon svg{height:100%;width:100%;display:block}
 :host([compact]) .wx-card{justify-content:center;gap:clamp(6px,6cqh,18px);padding:clamp(8px,8cqw,28px);overflow:hidden}
 :host([compact]) .current{gap:clamp(8px,5cqw,24px)}
 :host([compact]) .reading strong{font-size:clamp(24px,min(18cqw,33cqh),60px);letter-spacing:-.04em}
 :host([compact]) .forecast{display:none}
 :host([compact]) .wx-icon{color:var(--hs-accent);--mdc-icon-size:clamp(28px,min(21cqw,35cqh),72px)}
 .wx-icon.symbol{width:var(--mdc-icon-size,18px);height:var(--mdc-icon-size,18px);display:inline-flex}
 @container(max-height:165px){:host([compact]) .meta{display:none}}
 @container(max-height:122px){:host([compact]) header{display:none}:host([compact]) .wx-card{padding:8px}}
 @container(max-height:76px){:host([compact]) .reading span{display:none}}
 @container(max-width:128px){:host([compact]) .wx-icon{display:none}}


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",$);var F=class extends s{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return i`<div class="native-host"></div>${this._error?i`<p>${this._error}</p>`:c}`}updated(){this.card&&(this.card.hass=this.hass);let h=JSON.stringify(this.config);h!==this.key&&(this.key=h,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let h=++this.generation;this._error="";let p=this.renderRoot.querySelector(".native-host");if(p){p.replaceChildren(),this.card=void 0;try{let M=window.loadCardHelpers;if(!M)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let S=await(await M()).createCardElement(this.config);if(h!==this.generation||!this.isConnected)return;this.card=S,S.hass=this.hass,p.append(S)}catch(M){h===this.generation&&(this._error=String(M.message??M))}}}static styles=x`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",F);function A(h,p,M){return M==="desktop"||M==="tablet"||M==="phone"?M:h==="auto"?p:h??"tablet"}function B(h,p,M){return Number.isFinite(h)&&M>p?Math.max(0,Math.min(100,(h-p)/(M-p)*100)):0}function v(h){let p=JSON.parse(h);if(!p||typeof p!="object"||Array.isArray(p)||typeof p.type!="string"||!p.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(p.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return p}var _=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],O=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],L={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},w=h=>_.find(([p])=>p===h)?.[1]??h,t=()=>"w_"+Math.random().toString(36).slice(2,12),a=h=>String(h?.message??h),l=h=>h.callWS({type:"homestudio/dashboard/get"}),n=class extends s{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let h=Math.floor(this.clientHeight);h>100&&(this._height=h)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return i`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let h=this.widget,p=this.renderRoot.querySelector("homestudio-card");if(!h||!p?.setConfig)return;let M={type:"custom:homestudio-card",plan:h.planId||"main",floor:h.floorId||void 0,rooms:h.roomIds?.length?h.roomIds:void 0,roof:h.showRoof!==!1,plain:h.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...h.view,idle_return:h.view?.idle_return??300,studio_start_floor:h.view?.start_floor??null,weather:h.view?.weather!==!1,studio_weather:!0},S=JSON.stringify(M);S!==this.key&&(p.setConfig(M),this.key=S)}static styles=x`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",n),{forecastRange:k,weatherNames:N,loadLayout:l,errorText:a,resolveProfile:A,gaugePercent:B,parseCardConfig:v,widgetId:t,widgetTitle:w,widgetKinds:_,widgetIcons:L,viewFlags:O}}var ze={pin:"Kompakter Pin",card:"Infokarte"},Me={all:"In allen Ansichten",overview:"Geb\xE4ude / Grundst\xFCck",floor:"Nur Etagen / R\xE4ume",heat:"Nur W\xE4rme-Fokus",normal:"Au\xDFerhalb W\xE4rme-Fokus"},le={value:"Sensorwert",button:"Schaltfl\xE4che",chart:"24-Stunden-Verlauf"},ce=/^mdi:[a-z0-9-]{1,80}$/,Se=/^[a-z0-9_]+\.[a-z0-9_]+$/,Y=(s,i,x,c)=>Number.isFinite(s)?Math.max(i,Math.min(x,s)):c,ve=(s,i)=>/^#[\da-f]{6}$/i.test(s??"")?s:i,Pe=/^(light|switch|fan|input_boolean)\./,De=(s,i)=>s==="toggle"&&Pe.test(i)?"toggle":s==="scene"&&typeof i=="string"&&i.startsWith("scene.")?"scene":"more-info",Ie=()=>Math.random().toString(36).slice(2,12);function ne(s){return(Array.isArray(s?.infoPins)?s.infoPins:[]).slice(0,24).filter(i=>i&&typeof i.id=="string").map(i=>({id:i.id,title:String(i.title??"Info").slice(0,120),icon:ce.test(i.icon)?i.icon:"",scene:i.scene??"site",building:i.building??"",floor:i.floor??"",x:Y(i.x,-1e5,1e5,0),y:Y(i.y,-1e5,1e5,0),z:Y(i.z,-1e5,1e5,0),kind:i.kind==="pin"?"pin":"card",visibility:Object.prototype.hasOwnProperty.call(Me,i.visibility)?i.visibility:"overview",distance:Y(i.distance,0,200,45),width:Y(i.width,120,340,210),opacity:Y(i.opacity,15,100,88),size:Y(i.size,80,140,100),columns:Y(Math.round(i.columns),1,3,1),background:ve(i.background,"#172731"),accent:ve(i.accent,"#a7e8db"),foreground:ve(i.foreground,"#edf5f7"),iconPosition:i.iconPosition==="top"?"top":"left",occlusion:i.occlusion!==!1,rows:(Array.isArray(i.rows)?i.rows:[]).slice(0,12).filter(x=>x&&typeof x.id=="string").map(x=>({id:x.id,type:Object.prototype.hasOwnProperty.call(le,x.type)?x.type:"value",entity:Se.test(x.entity)?x.entity:"",label:String(x.label??"").slice(0,120),icon:ce.test(x.icon)?x.icon:"",action:De(x.action,x.entity??"")}))}))}function Ee(s,{scene:i,building:x,floor:c,group:P,heat:C}){return s.scene!==i||s.distance===0||s.building&&x&&s.building!==x||s.floor&&c&&s.floor!==c&&!P?.has(s.floor)?!1:s.visibility==="all"||s.visibility==="overview"&&!c||s.visibility==="floor"&&!!c||s.visibility==="heat"&&C||s.visibility==="normal"&&!C}function Je(s){let i=(Array.isArray(s)?s:[]).flatMap((z,T)=>{let $=z.s??z.state,F=Number($),A=z.lu??z.lc??z.last_updated??z.last_changed;if($==null||$===""||!Number.isFinite(F))return[];let B=typeof A=="number"?A:Date.parse(A);return[{n:F,t:Number.isFinite(B)?B:T}]});if(i.length<2)return"";let x=1/0,c=-1/0;for(let z of i)x=Math.min(x,z.n),c=Math.max(c,z.n);let P=i[0].t,C=i.at(-1).t-P||1,N=c-x||1,k=Math.max(1,Math.ceil(i.length/72));return i.filter((z,T)=>T%k===0||T===i.length-1).map(z=>[Math.round(Y((z.t-P)/C,0,1,0)*120),c===x?17:Math.round(30-(z.n-x)/N*26)].join(",")).join(" ")}function he(s,i,x){let c=s?.viewer,P=s?.card;if(!c||!P)return null;let C=P._floorId??P._config.floor??"",N=c.floorMap.get(C),k=x??c.controls.view.target;return{scene:s.widget.planId??"main",building:P.hsPlan??"",floor:C,x:Math.round(k.x*100)/100,y:Math.round((k.y-(N?.y??0)+.65)*100)/100,z:Math.round(k.z*100)/100}}function xe(s,i,x,c){s.edit(P=>{let C=P.pages.find(N=>N.id===i.id);C.chrome={...C.chrome,infoPins:ne(C.chrome).map(N=>N.id===x?{...N,...c}:N)}})}function Ce(s,i,x,c){let P=ne(c.chrome),C=()=>x.renderRoot.querySelector("homestudio-overview"),N=v=>x.edit(_=>{let O=_.pages.find(L=>L.id===c.id);O.chrome={...O.chrome,infoPins:v}}),k=(v,_)=>xe(x,c,v.id,_),z=(v,_)=>Object.entries(v).map(([O,L])=>s`<option value=${O} ?selected=${_===O}>${L}</option>`),T=(v,_,O,L="")=>s`<label>${v}<input maxlength="120" .value=${_} placeholder=${L} @change=${w=>O(w.target.value.trim())}></label>`,$=(v,_,O,L,w,t)=>s`<label>${v}<input type="number" min=${O} max=${L} step=${w} .value=${String(_)} @change=${a=>{let l=a.target.valueAsNumber;Number.isFinite(l)?t(Y(l,O,L,_)):a.target.value=String(_)}}></label>`,F=(v,_,O,L)=>s`<label>${v}<select @change=${w=>L(w.target.value)}>${z(_,O)}</select></label>`,A=(v,_,O)=>s`<label>Entität<input list="hs-info-entities" .value=${_.entity} placeholder="sensor.pv_leistung" @change=${L=>{let w=L.target.value.trim();!w||Se.test(w)?O({entity:w,action:De(_.action,w)}):L.target.value=_.entity}}></label>`,B=v=>{x._infoSelected=v.id,x._infoPlacement=v.id,C()?.requestUpdate(),x.requestUpdate()};return s`<section class="studio-section prefs">
    <h3>3D-Infokarten & Pins</h3>
    <small>Sensorwerte, Bedienung und Verläufe direkt im Haus oder auf dem Grundstück platzieren. Die Einstellungen gelten auch im Live-Dashboard.</small>
    <button class="primary" data-info-add ?disabled=${P.length>=24||!C()?.viewer} @click=${()=>{let v=he(C());if(!v)return;let _=ne({infoPins:[{id:Ie(),title:"Infokarte",visibility:v.floor?"floor":"overview",...v}]})[0];N([...P,_]),B(_)}}>＋ Infokarte / Pin hinzufügen</button>
    <datalist id="hs-info-entities">${Object.keys(x.hass?.states??{}).sort().map(v=>s`<option value=${v}>${x.hass.states[v].attributes?.friendly_name??v}</option>`)}</datalist>
    ${P.map(v=>s`<details class="studio-section prefs info-config" ?open=${x._infoSelected===v.id} data-info-config=${v.id}>
      <summary>${v.title||"Info"} · ${ze[v.kind]}</summary>
      ${T("Titel",v.title,_=>k(v,{title:_}))}
      ${F("Darstellung",ze,v.kind,_=>k(v,{kind:_}))}
      ${T("Symbol (mdi:\u2026)",v.icon,_=>k(v,{icon:ce.test(_)?_:""}),"mdi:solar-power")}
      <button data-info-place @click=${()=>B(v)}>Position im 3D-Modell wählen</button>
      ${x._infoPlacement===v.id?s`<small>Auf die gewünschte Dach- oder Bodenposition in der Vorschau klicken.</small><button @click=${()=>{x._infoPlacement=null,C()?.requestUpdate(),x.requestUpdate()}}>Abbrechen</button>`:i}
      <button @click=${()=>{let _=he(C());_&&k(v,_)}}>Kameramitte übernehmen</button>
      <div class="numbers">${$("X (m)",v.x,-1e5,1e5,.1,_=>k(v,{x:_}))}${$("H\xF6he Y (m)",v.y,-1e5,1e5,.1,_=>k(v,{y:_}))}${$("Z (m)",v.z,-1e5,1e5,.1,_=>k(v,{z:_}))}</div>
      ${F("Sichtbar",Me,v.visibility,_=>k(v,{visibility:_}))}
      ${$("Maximaler Kameraabstand (m)",v.distance,0,200,1,_=>k(v,{distance:_}))}
      <label class="check"><input type="checkbox" .checked=${v.occlusion} @change=${_=>k(v,{occlusion:_.target.checked})}>Durch Gebäude verdecken lassen</label>
      <details><summary>Design & Anordnung</summary>
        ${$("Breite (px)",v.width,120,340,10,_=>k(v,{width:_}))}
        ${$("Deckkraft (%)",v.opacity,15,100,5,_=>k(v,{opacity:_}))}
        ${$("Schriftgr\xF6\xDFe (%)",v.size,80,140,5,_=>k(v,{size:_}))}
        ${$("Spalten",v.columns,1,3,1,_=>k(v,{columns:_}))}
        ${F("Symbole",{left:"Links",top:"Oben"},v.iconPosition,_=>k(v,{iconPosition:_}))}
        ${[["background","Hintergrund"],["accent","Akzent"],["foreground","Schrift"]].map(([_,O])=>s`<label>${O}<input type="color" .value=${v[_]} @change=${L=>k(v,{[_]:L.target.value})}></label>`)}
      </details>
      <h4>Inhalte</h4>
      ${v.rows.map((_,O)=>{let L=t=>k(v,{rows:v.rows.map(a=>a.id===_.id?{...a,...t}:a)}),w=t=>{let a=v.rows.slice();a.splice(O+t,0,...a.splice(O,1)),k(v,{rows:a})};return s`<details class="dock-item" data-info-row=${_.id}><summary>${_.label||_.entity||le[_.type]}</summary>
          ${F("Typ",le,_.type,t=>L({type:t}))}
          ${A(v,_,L)}
          ${T("Beschriftung",_.label,t=>L({label:t}))}
          ${T("Symbol",_.icon,t=>L({icon:ce.test(t)?t:""}),"mdi:flash")}
          ${_.type==="button"?F("Aktion",{"more-info":"Details \xF6ffnen",...Pe.test(_.entity)?{toggle:"Ein / Aus"}:{},..._.entity.startsWith("scene.")?{scene:"Szene starten"}:{}},_.action,t=>L({action:t})):i}
          <div class="button-order"><button ?disabled=${O===0} @click=${()=>w(-1)}>↑</button><button ?disabled=${O===v.rows.length-1} @click=${()=>w(1)}>↓</button><button @click=${()=>k(v,{rows:v.rows.filter(t=>t.id!==_.id)})}>Entfernen</button></div>
        </details>`})}
      <select aria-label="Inhalt hinzufügen" ?disabled=${v.rows.length>=12} @change=${_=>{_.target.value&&k(v,{rows:[...v.rows,{id:Ie(),type:_.target.value,entity:"",label:"",icon:"",action:"more-info"}]}),_.target.value=""}}>
        <option value="">＋ Inhalt hinzufügen</option>${z(le,"")}
      </select>
      <button @click=${()=>N(P.filter(_=>_.id!==v.id))}>Infokarte entfernen</button>
    </details>`)}
  </section>`}function Ne(s,i,x,c){let P=x.hostPanel.canEdit,C=x.effective.view?.view_only===!0,N=x.hass,k=z=>z?s`<ha-icon icon=${z}></ha-icon>`:i;return c.map(z=>s`<article class="info-pin ${z.kind==="pin"?"compact":"card"}" data-info-id=${z.id} hidden
    style=${`--info-bg:${z.background}${Math.round(z.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${z.accent};--info-fg:${z.foreground};--info-width:${z.width}px;--info-size:${z.size}%;--info-cols:${z.columns}`} data-icons=${z.iconPosition}>
    ${z.title||z.icon?s`<div class="info-title">${k(z.icon)}<strong>${z.title}</strong></div>`:i}
    <div class="info-content">${z.rows.map(T=>{let $=N?.states?.[T.entity],F=T.label||$?.attributes?.friendly_name||T.entity||"Entit\xE4t w\xE4hlen",A=$&&$.state!=="unavailable"&&$.state!=="unknown"?[$.state,$.attributes?.unit_of_measurement].filter(Boolean).join(" "):"\u2014",B=()=>x.hostPanel.runAction({kind:T.action,entityId:T.entity});if(T.type==="button")return s`<button class="info-cell" ?disabled=${P||C||!T.entity} aria-label=${F} @click=${B}>${k(T.icon)}<span>${F}<b>${A}</b></span></button>`;let v=T.type==="chart"?Je(x.infoHistory?.[T.entity]):"";return s`<div class="info-cell ${T.type}">${k(T.icon)}<span>${F}<b>${A}</b></span>${T.type==="chart"?v?s`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${v} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:s`<small>Keine Verlaufsdaten</small>`:i}</div>`})}</div>
  </article>`)}async function Ae(s,i){let x=[...new Set(i.flatMap(C=>C.rows.filter(N=>N.type==="chart"&&N.entity).map(N=>N.entity)))].sort().slice(0,48),c=x.join("|"),P=Date.now();if(!(s.infoHistoryKey===c&&P-(s.infoHistoryTime??0)<3e5)&&!globalThis.document?.hidden){if(s.infoHistoryKey=c,s.infoHistoryTime=P,!x.length){s.infoHistory={};return}try{let C=await s.hass.callWS({type:"history/history_during_period",start_time:new Date(P-864e5).toISOString(),entity_ids:x,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});s.isConnected&&s.infoHistoryKey===c&&(s.infoHistory=C??{},s.requestUpdate())}catch{s.isConnected&&s.infoHistoryKey===c&&(s.infoHistory={},s.requestUpdate())}}}var ee={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},we={...ee,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},pe=s=>({action:s,icon:s,label:ee[s],visible:!0,showLabel:!1}),ue={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],pathOpacity:[0,100,92],floorPinDistance:[2,120,36],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,120,8],thermalCardDistance:[0,120,16],thermalPipeDistance:[0,120,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function ge(s={},i=[]){let x=C=>i.some(N=>N.kind===C),c={sidebarMode:"context",showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:x("clock"),showDate:x("clock"),showWeather:x("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...s};for(let[C,[N,k,z]]of Object.entries(ue))c[C]=Number.isFinite(s[C])?Math.min(k,Math.max(N,s[C])):z;["context","overview"].includes(c.sidebarMode)||(c.sidebarMode="context");let P=(C,N)=>Array.isArray(C)?C.filter(k=>k&&Object.prototype.hasOwnProperty.call(ee,k.action)).slice(0,12).map(k=>({...pe(k.action),...k,icon:Object.prototype.hasOwnProperty.call(we,k.icon)?k.icon:k.action})):N.map(pe);return c.buttons=P(s.buttons,["reset","roof","furniture","heat","settings"]),c.cameraButtons=P(s.cameraButtons,["plus","minus","top","fit"]),c}function Te(s,i,x){let c=i.x-s.x,P=i.z-s.z,C=Math.cos(s.angle),N=Math.sin(s.angle),k=Math.max(0,Math.abs(c*C+P*N)-s.halfX),z=Math.max(0,Math.abs(P*C-c*N)-s.halfZ),T=Math.max(0,x-i.y,i.y-x-s.height);return Math.hypot(k,z,T)}function Re(s,i,x,c,P){let C=[],N=(k,z)=>k.x-k.width/2<z.x+z.width/2+5&&k.x+k.width/2>z.x-z.width/2-5&&k.y-k.h<z.y+5&&k.y>z.y-z.h-5;for(let k of s.slice().sort((z,T)=>z.y-T.y)){let z=k.height||28,T=k.width||100,$=i-k.right>=k.left?"right":"left",F=[$,$==="left"?"right":"left"],A;for(let B of[0,-12,12,-24,24,-36,36]){for(let v of F){let _=Math.min(i-T/2-8,Math.max(T/2+8,v==="right"?k.right+T/2+10:k.left-T/2-10)),O=Math.min(c,Math.max(x+z,k.y+z/2+B)),L={...k,x:_,y:O,h:z,width:T,side:v};if(!(P&&_+T/2>P.left-4&&_-T/2<P.right+4&&O>P.top-5&&O-z<P.bottom+5)&&!C.some(w=>N(L,w))){A=L;break}}if(A)break}A&&C.push(A)}return C}var re=s=>s.trim().normalize("NFC").toLocaleLowerCase("de"),Ye=/\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;function Fe(s){let i=new Set(s.map(c=>re(c.display_level?.trim()||c.name))),x=new Map;for(let c of[...s].sort((P,C)=>P.elevation-C.elevation)){let P=c.name.trim()||"Etage",C=P.replace(Ye,"").trim(),N=c.display_level?.trim()||(C!==P&&i.has(re(C))?C:P),k=re(N),z=x.get(k);z?(z.floors.push(c),re(P)===k&&re(z.primary.name)!==k&&(z.primary=c,z.name=N)):x.set(k,{name:N,primary:c,floors:[c]})}return[...x.values()]}function We(s,i,x){if(!i||i==="main")return s.id;let c=i+":"+s.id,P=s.rooms[0];return x.find(C=>C.id===c||P&&C.rooms.some(N=>N.id===i+":"+P.id))?.id??c}function Be({LitElement:s,html:i,css:x,nothing:c,indexBuilding:P,weatherEntity:C,weatherNames:N,hsHeatCatalog:k,hsPipeAt:z}){if(customElements.get("homestudio-overview"))return;let T={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",sensor:"M12 3v10a4 4 0 1 1-4 4c0-1.7.8-2.9 2-3.6V3a1 1 0 1 1 2 0z",switch:"M4 8h16v8H4zM9 8v8",cover:"M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",media:"M3 5h18v13H3zM9 21h6",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},$=w=>i`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${T[w]}></path>
    </svg>`,F=w=>String(w??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),A=(w,t)=>{let a=t&&w?.states?.[t];if(!a)return"";try{if(w.formatEntityState)return w.formatEntityState(a)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[a.state]??[a.state,a.attributes?.unit_of_measurement].filter(Boolean).join(" ")},B=(w,t)=>{let a=1/0,l=-1/0,n=1/0,h=-1/0;for(let e of w.rooms)for(let[o,r]of e.points)a=Math.min(a,o),l=Math.max(l,o),n=Math.min(n,r),h=Math.max(h,r);if(!Number.isFinite(a))return null;let p=(a+l)/2,M=(n+h)/2,S=(t?.rot??0)*Math.PI/180;return{x:p*Math.cos(S)-M*Math.sin(S)+(t?.x??0),z:p*Math.sin(S)+M*Math.cos(S)+(t?.y??0),y:w.elevation+w.height+1,halfX:(l-a)/2,halfZ:(h-n)/2,angle:S,elevation:w.elevation,height:w.height}};function v(w,t,a){let l=t.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z));if(!l.length)return[];let n=p=>z(l,p),h=w.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[w.role]||"Leitung";return[{...a,...n(.5),name:h,entity:w.entity},...(w.attachments??[]).map(p=>({...a,...n(Number.isFinite(p.position)?p.position:.5),entity:p.entity,name:p.name||p.kind||"Sensor",where:[h,a.where].join(" \xB7 ")}))]}function _(w,t){if(!w?.data.building)return[];let{data:a,watch:l}=w,n=l.all(a),h=[],p=w.roomsLocked||!!w._config.floor,M=w.isSite&&!p,S=M?a.plans.filter(e=>e.id==="main"||e.site?.on):[a.plans.find(e=>e.id===a.planId)??{id:a.planId}];for(let e of S){let o=M?n.get(e.id):w.hsShownPlan();if(!o)continue;let r=o.floors.filter(b=>(!w._config.floor||b.id===w._config.floor)&&b.rooms.some(E=>w.allowed(E.id)&&E.points.length>=3));if(!r.length)continue;let u=M?e.id:null,g=w.isSite&&p?"Grundst\xFCck":e.name||"Mein Zuhause",f={planId:u,planName:g},m=P(t,{...o,floors:r}).filter(b=>!w.roomsLocked||b.roomId&&w.allowed(b.roomId)),y=m.filter(b=>b.kind==="room"),D=Fe(r),K=new Map(D.flatMap(b=>b.floors.map(E=>[E.id,b.name]))),W=new Map(y.map(b=>[b.roomId,b.name])),I=b=>b===1?"1 Raum":b+" R\xE4ume",d=r.find(b=>b.elevation>=0)??r[0];h.push({...f,kind:"building",name:g,where:(D.length===1?"1 Etage":D.length+" Etagen")+" \xB7 "+I(y.length),anchor:B(r.reduce((b,E)=>b.elevation+b.height>E.elevation+E.height?b:E,d),e.id==="main"?null:e.site)});for(let b of D){let E=b.floors.map(R=>R.id),q=Math.min(...b.floors.map(R=>R.elevation)),H=Math.max(...b.floors.map(R=>R.elevation+R.height))-q,G={...b.primary,elevation:q,height:H,rooms:b.floors.flatMap(R=>R.rooms)};h.push({...f,kind:"floor",floorId:b.primary.id,floorIds:E,name:b.name,anchor:B(G,e.id==="main"?null:e.site),where:g+" \xB7 "+I(y.filter(R=>E.includes(R.floorId)).length)})}for(let b of r){let E=[g,K.get(b.id)].filter(Boolean).join(" \xB7 "),q=b.id;if(w.roomsLocked)continue;let H={...f,floorId:q,kind:"heat",where:E};for(let R of b.rooms){let Z=y.find(j=>j.floorId===q&&j.roomId===R.id);if(!Z||R.heating?.mode==="off")continue;let X=R.heating,V=new Set([X?.entity,...X?.circuitEntities??[],o.settings?.homestudio_heating?.entities?.[R.id]]);for(let j of V){if(!j||j==="none"||!t.states[j])continue;let J=m.find(U=>U.entity===j&&U.floorId===q);if(J){J.heating=!0;continue}h.push({...H,x:Z.x,z:Z.z,y:.1,entity:j,name:t.states[j].attributes?.friendly_name||j,where:E+" \xB7 "+R.name})}}let G=new Map(k({floors:[b]},[]).ports.map(R=>[R.ref.tank+":"+R.ref.port,{...R.point,y:R.localHeight}]));for(let R of b.thermal?.tanks??[])h.push({...H,name:R.name||"Speicher",x:R.x,z:R.z,y:(R.y??0)+(R.height??1.6)/2,entity:R.top||R.middle||R.bottom,refs:[...new Set([R.top,R.middle,R.bottom,R.infoCard?.supply,R.infoCard?.return,R.infoCard?.status,R.infoCard?.rate,R.infoCard?.extra,...(R.heaters??[]).map(Z=>Z.entity)].filter(Boolean))]});for(let R of b.thermal?.pipes??[])h.push(...v(R,(R.points??[]).map(Z=>G.get(Z.port)??Z),H))}for(let b of m)h.push({...f,...b,roomName:W.get(b.roomId),levelName:K.get(b.floorId),where:[g,K.get(b.floorId),b.kind==="device"?W.get(b.roomId):null].filter(Boolean).join(" \xB7 ")})}if(M)for(let e of l.site(a)?.siteThermalPipes??[])h.push(...v(e,e.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return h}let O={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"};class L extends s{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(a=>a.isContentEditable||["textarea","select","input"].includes(a.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let a=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==a&&(this.pageKey=a,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let a=t.detail;if(a!==this.card||!a._config?.studio_overview)return;this.tapCard!==a&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=a,a.addEventListener("room-tap",this.tapRoom,!0));let l=[a,a.data.building,a.data.plans,a.watch.others,a._config.floor,a._config.rooms,this.hass?.entities];if((!this.modelKey||l.some((p,M)=>p!==this.modelKey[M]))&&(this.modelKey=l,this.targets=_(a,this.hass),this.selection&&(this.selection=this.targets.find(p=>p.planId===this.selection.planId&&p.kind===this.selection.kind&&p.floorId===this.selection.floorId&&p.roomId===this.selection.roomId&&p.name===this.selection.name&&p.entity===this.selection.entity)??null),a.hsPlan&&!this.targets.some(p=>p.planId===a.hsPlan))){a.returnHome();return}let n=a.currentFloor(),h=JSON.stringify([a.hsPlan,n,a._roomId]);if(h!==this.scope){this.scope=h;let p=this.selection;if(a._roomId){let M=this.targets.find(S=>S.kind==="room"&&this.sceneRoom(S)===a._roomId&&(!n||this.sceneFloor(S)===n));M&&M!==p&&this.selectTarget(M)}else if(p&&(p.planId??null)!==(a.hsPlan??null)||p?.kind==="room"||p?.floorId&&!this.matchesLevel(p,n)||a._floorId&&(!p||p.kind==="building")){let M=a._floorId&&this.targets.find(S=>S.kind==="floor"&&(!a.hsPlan||S.planId===a.hsPlan)&&this.matchesLevel(S,n));this.selectTarget(M??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let a=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!a){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===a)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=a,a.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let l=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(l){let h=()=>this.toggleAttribute("has-alerts",l.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(h),this.alertObserver.observe(l,{attributeFilter:["class"]}),h()}let n=0;this.frameObserver=new ResizeObserver(([h])=>{if(this.positionBars(),this.layoutPins(),!h.target.classList.contains("stage"))return;let{width:p,height:M}=h.contentRect;if(!p||!M)return;let S=p/M;n&&Math.abs(S/n-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===a&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&a.fit(0,!0)},160)),n=S}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&a.fit(0,!0),a.placeGround(),a.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let a=this.renderRoot.querySelector(".result[aria-current]");a?.offsetWidth&&a.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let a=this.renderRoot.querySelector(".crumbs");a&&(a.scrollLeft=a.scrollWidth)}this.positionBars(),this.layoutPins(),Ae(this,this.infoItems??[])}grip(t){return this.moving?i`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:c}barArea(){let t=this.renderRoot.querySelector(".hud"),a=t.getBoundingClientRect(),l=a.width/t.offsetWidth||1,n=this.hasAttribute("has-alerts")?48:6;return{scale:l,x:a.left+6*l,y:a.top+n*l,w:a.width-12*l,h:a.height-(n+6)*l}}placeBar(t,a,l){let n=t.getBoundingClientRect(),h=+(t.dataset.dx||0),p=+(t.dataset.dy||0),M=l.x+Math.max(0,l.w-n.width)*a.x/100,S=l.y+Math.max(0,l.h-n.height)*a.y/100;t.dataset.dx=String(h+(M-n.left)/l.scale),t.dataset.dy=String(p+(S-n.top)/l.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let a=this.barArea();for(let l of["identity","context","camera","crumbs","dock"]){let n=this.renderRoot.querySelector("."+l);!n||this.drag?.el===n||(t?.[l]&&n.offsetWidth?this.placeBar(n,t[l],a):n.dataset.dx&&(n.style.translate="",delete n.dataset.dx,delete n.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let a=t.currentTarget,l=a.parentElement,n=l.getBoundingClientRect();a.setPointerCapture(t.pointerId),this.drag={el:l,key:a.dataset.grip,id:t.pointerId,x:t.clientX-n.left,y:t.clientY-n.top}}moveBar(t){let a=this.drag;if(!a||a.id!==t.pointerId)return;let l=this.barArea(),n=a.el.getBoundingClientRect(),h=(p,M)=>Math.round(Math.max(0,Math.min(100,100*p/Math.max(1,M)))*100)/100;a.pos={x:h(t.clientX-a.x-l.x,l.w-n.width),y:h(t.clientY-a.y-l.y,l.h-n.height)},this.placeBar(a.el,a.pos,l)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let a=this.drag;!a||t.pointerId!==a.id||(this.drag=null,!(!a.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(l=>{let n=l.pages.find(h=>h.id===this.pageData.id);n.chrome??={},n.chrome.positions={...n.chrome.positions,[a.key]:a.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t){this.pinBounds=null;return}let a=this.renderRoot.querySelector(".rack"),l=this.renderRoot.querySelector(".dock"),n=a.offsetTop,h=Array.from(t.children,p=>({button:p,width:p.offsetWidth,height:p.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:h,info:Array.from(this.renderRoot.querySelectorAll(".info-pin"),p=>({el:p,w:p.offsetWidth,h:p.offsetHeight})),top:n,bottom:n+a.offsetHeight,dock:l?.offsetWidth?{left:l.offsetLeft,right:l.offsetLeft+l.offsetWidth,top:l.offsetTop,bottom:l.offsetTop+l.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds)return;let{width:a,height:l,buttons:n,info:h,top:p,bottom:M,dock:S}=this.pinBounds;if(!a||!l)return;let e=t.controls.view.target.clone(),o=t.camera.position,r=(I,d,b)=>{let E=e.set(I,d,b).project(t.camera);return{x:(E.x+1)*a/2,y:(1-E.y)*l/2,z:E.z}},u=[];for(let[I,d]of n.entries()){let b=this.anchors[I],E=b?.anchor;if(b?.kind!=="floor"||!E)continue;let q=t.floorMap.get(this.sceneFloor(b));if(!q?.group.visible)continue;let H=E.elevation+q.y,G=Te(E,o,H);if(G>this.labelSettings.floorPinDistance)continue;let R=r(E.x,H+E.height*.55,E.z);if(R.z<-1||R.z>1)continue;let Z=Math.cos(E.angle),X=Math.sin(E.angle),V=[];for(let U of[-E.halfX,E.halfX])for(let $e of[-E.halfZ,E.halfZ])V.push(r(E.x+U*Z-$e*X,H+E.height*.55,E.z+U*X+$e*Z));let j=Math.min(...V.map(U=>U.x)),J=Math.max(...V.map(U=>U.x));J<0||j>a||R.y<-80||R.y>l+80||u.push({...d,index:I,item:b,distance:G,left:j,right:J,y:R.y})}let g=u.slice().sort((I,d)=>I.distance-d.distance)[0],f=g?.item.planId,m=g&&(!this.wholeSite||t.controls.view.radius<=this.labelSettings.floorPinDistance)?u.filter(I=>I.item.planId===f):[],y=new Map;if(m.length)for(let I of Re(m,a,p+8,M-8,S))y.set(I.index,I);let D=[...y.values()].map(I=>({x:I.x,y:I.y,w:I.width,h:I.h})),K=t.labelRoofMeshes();for(let[I,{button:d,width:b,height:E}]of n.entries()){let q=this.anchors[I],H=q?.anchor,G=y.get(I);if(q?.kind==="floor"){if(d.hidden=!G,G){d.dataset.side=G.side;let U="translate("+Math.round(G.x)+"px,"+Math.round(G.y)+"px) translate(-50%,-100%)";d.style.transform!==U&&(d.style.transform=U)}continue}if(!H||q.kind==="building"&&y.size&&q.planId===f){d.hidden=!0;continue}let R=e.set(H.x,H.y,H.z);q.focus||t.raiseBuildingLabel(R,K);let Z=!q.focus&&t.buildingBlocked(R,K),X=R.project(t.camera),V=(X.x+1)*a/2,j=(1-X.y)*l/2,J=Z||X.z>1||X.z<-1||V<b/2||V>a-b/2||j<p+46||j>M-26||S&&V+b/2>S.left-4&&V-b/2<S.right+4&&j+26>S.top&&j-46<S.bottom||D.some(U=>Math.abs(V-U.x)<(b+U.w)/2+8&&Math.abs(j-U.y)<Math.max(E,U.h)+4);if(d.hidden!==J&&(d.hidden=J),!J){D.push({x:V,y:j,w:b,h:E});let U="translate("+Math.round(V)+"px,"+Math.round(j)+"px) translate(-50%,-100%)";d.style.transform!==U&&(d.style.transform=U)}}let W={scene:this.widget.planId??"main",building:this.card?.hsPlan,floor:this.card?._floorId??this.card?._config?.floor,group:t.floorGroup,heat:t.thermalMode==="focus"};for(let[I,d]of h.entries()){let b=this.infoItems?.[I],{el:E,w:q,h:H}=d,G=!!b&&Ee(b,W),R=b?.floor?t.floorMap.get(b.floor):null;if(b?.floor&&(!R||!R.group.visible)&&(G=!1),G){let Z=e.set(b.x,b.y+(R?.y??0),b.z);G=Z.distanceTo(o)<=b.distance&&(!b.occlusion||!t.buildingBlocked(Z,K));let X=Z.project(t.camera),V=(X.x+1)*a/2,j=(1-X.y)*l/2;G=G&&X.z>=-1&&X.z<=1&&V>=q/2&&V<=a-q/2&&j-H>=p&&j<=M&&(!S||V+q/2<S.left||V-q/2>S.right||j<S.top||j-H>S.bottom)&&!D.some(J=>Math.abs(V-J.x)<(q+J.w)/2+6&&j>J.y-J.h-6&&j-H<J.y+6),G&&(E.style.transform=`translate(${Math.round(V)}px,${Math.round(j)}px) translate(-50%,-100%)`,D.push({x:V,y:j,w:q,h:H}))}E.hidden=!G}};placeInfo(t){let a=this.hostPanel,l=a._infoPlacement,n=this.viewer;if(!a.canEdit||!l||!n)return;let h=n.renderer.domElement.getBoundingClientRect(),p=n.rayAt(t.clientX-h.left,t.clientY-h.top),M=[...n.labelRoofMeshes(),...n.floors.filter(r=>r.group.visible&&r.to>.99).map(r=>r.floorMesh)],e=p.intersectObjects(M,!1)[0]?.point;if(!e){let r=n.controls.view.target.y,u=p.ray.direction,g=(r-p.ray.origin.y)/u.y;if(!Number.isFinite(g)||g<=0)return;e=p.ray.at(g,n.controls.view.target.clone())}let o=he(this,e);o&&(xe(a,this.pageData,l,o),a._infoPlacement=null,a.requestUpdate(),this.requestUpdate())}restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let a=t.detail;if(!a?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===a.roomId)return;let l=this.targets.find(n=>n.kind==="room"&&this.sceneRoom(n)===a.roomId&&(!a.floorId||this.sceneFloor(n)===a.floorId));l&&(t.stopPropagation(),this.go(l))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let a=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(l=>l.id===t.floorId);return a?We(a,t.planId,this.card.hsShownPlan()?.floors??[]):t.planId+":"+t.floorId}matchesLevel(t,a){return(t.floorIds??[t.floorId]).some(l=>this.sceneFloor({...t,floorId:l})===a)}levelForItem(t){return t&&this.targets.find(a=>a.kind==="floor"&&a.planId===t.planId&&a.floorIds.includes(t.floorId))}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let a=this.card.data.plans.find(n=>n.id===t.planId)?.site,l=(a?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(l)-t.z*Math.sin(l)+(a?.x??0),z:t.x*Math.sin(l)+t.z*Math.cos(l)+(a?.y??0)}}focusBuilding(t,a){let l=a.planId==="main"?"":a.planId+":",n=f=>l?f.startsWith(l):!f.includes(":"),h=t.controls.view.target.clone(),p=h.clone(),M=1/0,S=1/0,e=1/0,o=-1/0,r=-1/0,u=-1/0,g=this.sceneFloor(a);for(let f of t.floors)if(!g||f.floor.id===g){for(let m of f.floor.rooms)if(n(m.id))for(let[y,D]of m.points)M=Math.min(M,y),S=Math.min(S,D),o=Math.max(o,y),r=Math.max(r,D),e=Math.min(e,f.floor.elevation+f.ty),u=Math.max(u,f.floor.elevation+f.ty+f.floor.height)}if(!Number.isFinite(M))return t.fit(650,!0);h.set((M+o)/2,e+(u-e)*.45,(S+r)/2),p.set(o-M,u-e,r-S),t.controls.flyTo({target:h,radius:Math.max(4,t.distanceFor(p)*1.12)},650,!0),t.invalidate()}selectTarget(t){this.selection=t??null,t&&(this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="")}async go(t){if(!t||!this.card)return;let a=this.card,l=this.levelForItem(t);t.kind==="room"&&!a.roomsLocked&&!a._config.floor&&((a.hsPlan??null)!==(t.planId??null)||!a._floorId||!(l?this.matchesLevel(l,a._floorId):a._floorId===this.sceneFloor(t)))&&(t=l??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let n=this.card,h=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),n.touch(),n.hsPlan=t.planId??null;let p=this.sceneFloor(t),M=this.sceneRoom(t),S=this.scenePoint(t);n._floorId=p??n._config.floor??null,n._roomId=t.kind==="room"?M:null,n.roomApplied=!0,n.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await n.updateComplete;let e=n.view3d();await e?.updateComplete;for(let o=0;o<65&&this.isConnected&&this.seq===h;o++){let r=e?.viewer;if(r&&(!p||r.floorMap.has(p))){if(t.world){let u=r.controls.view.target.clone().set(t.x,t.y,t.z);r.controls.flyTo({target:u,radius:10,phi:.58},650),r.invalidate()}else if(t.kind==="device"||t.kind==="heat")r.focus(p,S.x,S.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let u=r.floorMap.get(p)?.floor.rooms.find(W=>W.id===M),g=u?Math.max(...u.points.map(([W,I])=>Math.hypot(W-S.x,I-S.z))):3,f=l?.anchor,m=r.controls.view.target.clone(),y=f?r.distanceFor(m.set(f.halfX*2,f.height,f.halfZ*2))*1.07:r.controls.view.radius,D=1/Math.min(1,Math.max(.5,r.camera.aspect||1)),K=m.set(S.x,r.floorMap.get(p).floor.elevation+r.floorMap.get(p).ty+.35,S.z);r.controls.flyTo({target:K,radius:Math.max(4.6*D,g*2.1*D,y*.8)},650),r.invalidate()}else if(t.kind==="floor"&&t.anchor){let u=t.anchor,g=r.floorMap.get(p),f=r.controls.view.target.clone().set(u.x,u.elevation+g.ty+u.height*.3,u.z),m=f.clone().set(u.halfX*2,u.height,u.halfZ*2),y=r.controls.view.phi;r.controls.flyTo({target:f,radius:Math.max(4,r.distanceFor(m)*1.07),phi:Math.min(.68,Math.max(.45,y))},650,!0),r.invalidate()}else n.isSite&&t.planId&&t.kind==="building"?this.focusBuilding(r,t):r.fit(650,!0);return}await new Promise(u=>setTimeout(u,80))}this.seq===h&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let a=this.viewer;if(!a)return;this.card.touch();let l=a.controls.view;if(t==="fit"){a.fit(550,!0);return}t==="top"?a.controls.flyTo({phi:l.phi<.2?.88:.06},450,!0):a.controls.flyTo({radius:Math.min(a.controls.maxRadius,Math.max(1,l.radius*(t==="plus"?.75:1.33)))},300,!0),a.invalidate()}button(t,a,l){return i`<button
        class="tool"
        aria-label=${a}
        title=${a}
        @click=${l}
      >
        ${$(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(p=>p.kind==="weather"),a=this.hass?.states?.[t?.entityId||C(this.hass)],l=a?.attributes?.temperature,n=a?.state,h=/rain|pour|hail|lightning/.test(n)?"rain":n==="sunny"?"sun":"cloud";return i`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${$(h)}<b
          >${Number.isFinite(l)?Math.round(l)+(a.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${N[n]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,a=this.targets.filter(n=>!t||n.planId===t),l=F(this.query).trim().split(/\s+/).filter(Boolean);return l.length?this.targets.filter(n=>{let h=n.refs??[n.entity],p=F([n.name,...h,...h.map(M=>this.hass?.states?.[M]?.attributes?.friendly_name),n.where,n.kind==="room"?"R\xE4ume":n.kind==="floor"?"Etage":O[n.kind]].join(" "));return l.every(M=>p.includes(M))}).sort((n,h)=>Number(F(h.name).startsWith(l[0]))-Number(F(n.name).startsWith(l[0]))):this.group==="building"?this.targets.filter(n=>n.kind==="building"):this.group==="heat"?this.targets.filter(n=>n.kind==="heat"||n.kind==="device"&&(n.heating||/^(climate|water_heater|valve)\./.test(n.entity)||this.hass?.states?.[n.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(n.entity+" "+n.name))):a.filter(n=>n.kind===this.group)}deviceSections(t){let a=new Map;for(let n of t){let h=n.roomName||"Ohne Raum",p=JSON.stringify([n.planId,n.levelName,n.roomId]);a.has(p)||a.set(p,{heading:h,where:[n.planName,n.levelName].filter(Boolean).join(" \xB7 "),items:[]}),a.get(p).items.push(n)}let l=[...a.values()].sort((n,h)=>n.where.localeCompare(h.where,"de")||n.heading.localeCompare(h.heading,"de"));return i`${l.map((n,h)=>i`<details class="device-section" ?open=${h===0||l.length<=4||n.items.some(p=>p===this.selection||this.card?._roomId===this.sceneRoom(p))}>
        <summary>${$("room")}<span><b>${n.heading}</b><small>${n.where}</small></span><em>${n.items.length}</em>${$("next")}</summary>
        <div class="device-list">${n.items.slice().sort((p,M)=>p.name.localeCompare(M.name,"de")).map(p=>this.row(p,!0))}</div>
      </details>`)}`}deviceIcon(t){let a=t.entity?.split(".")[0];return{sensor:"sensor",binary_sensor:"sensor",climate:"heat",water_heater:"heat",switch:"switch",input_boolean:"switch",cover:"cover",media_player:"media"}[a]??"device"}row(t,a=!1){let l=A(this.hass,t.entity);return i`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":c}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${$(t.kind==="device"?this.deviceIcon(t):t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!a||t.kind==="building"?i`<small>${t.where}</small>`:c}
        </span>
        ${l?i`<span class="value">${l}</span>`:a?c:$("next")}
      </button>`}buildingNavigation(t){let a=this.activePlan,l=!!a&&(!this.wholeSite||!!this.card?.hsPlan),n=this.card?._floorId?this.floors.find(S=>this.matchesLevel(S,this.card.currentFloor())):null,h=n?this.targets.filter(S=>S.kind==="room"&&S.planId===n.planId&&n.floorIds.includes(S.floorId)):[],p=this.labelSettings.sidebarMode==="overview";return i`
        ${!l||p?i`<h3>Gebäude <span>${t.length}</span></h3><div class="building-list">${t.map(S=>this.row(S))}</div>`:c}
        ${l?i`
          ${!p&&(t.length>1||this.card?.isSite)?i`<label class="building-switch"><span>Gebäude wechseln</span><select aria-label="Gebäude wechseln"
            .value=${a.planId??""} @change=${S=>{let e=S.target.value;if(e==="__site"){this.home();return}this.go(t.find(o=>(o.planId??"")===e))}}>
            ${this.card?.isSite?i`<option value="__site">Gesamtes Grundstück</option>`:c}
            ${t.map(S=>i`<option value=${S.planId??""} ?selected=${S.planId===a.planId}>${S.name}</option>`)}
          </select></label>`:c}
          <h3>Etagen <span>${this.floors.length}</span></h3>
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!n} @click=${()=>this.go(a)}>${$("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map(S=>i`<button class="level-choice" data-kind="floor" aria-pressed=${n===S} @click=${()=>this.go(S)}>${$("floor")}<span>${S.name}</span></button>`)}
          </div>
          ${n?i`<h3>Räume <span>${h.length}</span></h3><div class="room-list">${h.map(S=>this.row(S,!0))}</div>`:c}
        `:c}`}get activePlan(){let t=this.targets.filter(a=>a.kind==="building");return t.find(a=>a.planId===(this.card?.hsPlan??null))??(t.length===1?t[0]:void 0)}get floors(){let t=this.activePlan;return t?this.targets.filter(a=>a.kind==="floor"&&a.planId===t.planId):[]}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let a=this.renderRoot.querySelector(".results");a&&(a.scrollTop=0)}sidebar(){let t=this.filters(),a=!!this.query.trim(),l=Object.keys(O).filter(h=>h==="building"||h==="heat"||h==="energy"||this.targets.some(p=>p.kind===h)),n=a?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return i`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${$("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${h=>{this.query=h.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${h=>{h.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):i`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${l.map(h=>i`<button data-group=${h} aria-pressed=${!a&&this.group===h} @click=${()=>this.selectGroup(h)}>${$(h)}${O[h]}</button>`)}
        </div>
        <section class="results">
          ${!a&&this.group==="energy"?i`<div class="energyEmpty" role="status">${$("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:!a&&this.group==="building"&&t.length?this.buildingNavigation(t):i`<h3 aria-live="polite">${n} <span>${t.length}</span></h3>
              ${t.length?!a&&this.group==="device"?this.deviceSections(t):t.map(h=>this.row(h)):i`<p>${this.card?.data?.error||(this.card?.data?.building?a?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?c:i`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${$("grid")}Freies Layout${$("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",a=this.effective,l=a.view??{},n=this.card?._config?.room_names??!0,h=[["room_names","Raumnamen",n],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],p=()=>this.popup="";return i`<div class="shade" @click=${p}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",p)}
          </div>
          ${t?i`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?i`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:c}
                    ${h.map(([M,S,e])=>i`<button role="switch" aria-checked=${M==="room_names"?n:l[M]??e} @click=${()=>this.change({view:{[M]:!(M==="room_names"?n:l[M]??e)}})}>${S}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${l.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:l.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let M={...this.hostPanel._overrides};delete M[this.widget.id],this.hostPanel._overrides=M,this.home()}}
                  >
                    ${$("reset")}Standard wiederherstellen
                  </button>`:i`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(M=>M.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let a=new Date(this.tick??Date.now()),l=t.showTitle||t.showGreeting,n=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(p=>p.visible&&p.action==="expand"),h=t.showWeather||t.showDate||t.showClock||n;return!l&&!h?c:i`<header data-align=${t.headerAlign}>
        ${l?i`<div class="identity">${this.grip("identity")}
          <span class="logo">${$("home")}</span>
          <div>
            ${t.showGreeting?i`<span class="greeting">${t.greeting}</span>`:c}
            ${t.showTitle?i`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:c}
          </div>
        </div>`:c}
        ${h?i`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?i`<div class="clock">
            ${t.showClock?i`<b>${a.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:c}
            ${t.showDate?i`<span class="date">${a.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:c}
          </div>`:c}
          ${t.showWeather?this.weather():c}
          ${n?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):c}
        </div>`:c}
      </header>`}toolbar(t,a,l=!1){let n=(l?t.cameraButtons:t.buttons).filter(e=>e.visible&&(e.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!n.length)return c;let h=a.view.thermal_mode==="focus",p={explode:!!a.view.explode,roof:!this.card?._floorId&&!h&&a.showRoof!==!1,heat:h,furniture:a.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},M={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!p.explode}})},roof:()=>{let e=!!(this.card?._floorId||this.card?._roomId),o=e||!(this.viewer?.roof?.group.visible??p.roof);o&&e&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:o,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!p.furniture}),heat:()=>this.change({view:{thermal_mode:h?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},S=n.map(({action:e,label:o,icon:r,showLabel:u})=>{let g=e==="expand"&&this.kiosk,f=g?"Kiosk beenden":o,m=e==="roof"&&h;return i`<button data-action=${e} aria-label=${f} ?disabled=${m}
          title=${m?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":f}
          aria-pressed=${e in p?String(p[e]):c}
          @click=${M[e]??(()=>this.camera(e))}>
          ${$(g&&r==="expand"?"shrink":r)}
          ${u?i`<span>${f}</span>`:c}
        </button>`});return l?i`<div class="camera" ?hidden=${!!this.card?._roomId&&a.view.room_panel!==!1}>${this.grip("camera")}${S}</div>`:i`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${S}</footer>`}chromeStyle(t){let a="0 6px 22px #030b1933, 0 2px 5px #02061222",l=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",n=[1,3,5].map(M=>parseInt(l.slice(M,M+2),16)),h=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${n[0]*.299+n[1]*.587+n[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${h};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?a:"none"};--dock-shadow:${t.dockShadow?a:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${l};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=ge(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t,this.infoItems=ne(this.pageData.chrome);let a=this.effective,l=a.view??{},n=this.selection,h=this.card?._roomId&&l.room_panel!==!1,p=this.autoCutaway,M=a.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(W=>W.kind==="building").length>1;this.wholeSite=M;let S={...a,showRoof:l.roof_mode==="always"?!0:l.roof_mode==="hidden"||p?!1:a.showRoof,view:{studio_transparent:!0,surroundings:!1,...l,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,thermal_label_distances:{badges:t.thermalBadgeDistance,cards:t.thermalCardDistance,pipes:t.thermalPipeDistance},room_names:M?this.overrides?.[a.id]?.view?.room_names===!0:l.room_names!==!1,markers:M&&l.markers==null?"none":l.markers??"important"}},e=a.planId==="site",o=this.activePlan,r=this.levelForItem(n)??(this.card?._floorId&&this.floors.find(W=>this.matchesLevel(W,this.card.currentFloor()))),u=e?"Grundst\xFCck":o?.name||"Mein Zuhause",g=e&&o?.planId&&this.card?.hsPlan?o:null,f=n&&(n.kind==="device"||n.kind==="heat"),m=this.targets.filter(W=>W.kind==="building"&&W.planId&&W.anchor),y=l.thermal_mode!=="focus"&&t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!f&&!this.card?.roomsLocked?this.targets.filter(W=>W.kind==="floor"&&W.anchor&&(!this.card?.hsPlan||W.planId===this.card.hsPlan)):[];this.anchors=M&&!f?[...m,...y]:y;let D=f&&!n.world&&this.viewer?.floorMap.get(this.sceneFloor(n));if(D){let W=this.scenePoint(n);this.anchors=[{...n,anchor:{x:W.x,y:(n.y??0)+D.floor.elevation+D.ty+.35,z:W.z},focus:!0}]}let K=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return i`<div class="shell ${h?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${K} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?i`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:c}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${S}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(W=>i`<button data-kind=${W.kind} class=${W.focus?"pin selected":W.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(W)}>${$(W.focus?"mark":W.kind==="floor"?"floor":"building")}<span>${W.name}</span></button>`)}
            </div>
            <div class="info-layer">${Ne(i,c,this,this.infoItems)}</div>
            ${this.hostPanel.canEdit&&this.infoItems.some(W=>W.id===this.hostPanel._infoPlacement)?i`<div class="info-placement" @click=${this.placeInfo}><span>Position für Infokarte wählen</span></div>`:c}
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${$("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${$("home")}<span>${u}</span></button>
                ${g?i`${$("next")}<button @click=${()=>this.go(g)}>${g.name}</button>`:c}
                ${r?i`${$("next")}<button @click=${()=>this.go(r)}>${r.name}</button>`:c}
                ${n&&!["building","floor"].includes(n.kind)?i`${$("next")}<button aria-current="location" @click=${()=>this.go(n)}>${n.name}</button>`:c}
              </div>
              ${this.toolbar(t,S,!0)}
            </div>
            <div class="rack">${this.toolbar(t,S)}</div>
            ${this.notice?i`<span class="notice" role="status">${this.notice}</span>`:c}
            ${f?i`<div class="focusDetail" role="status">
                    ${$(n.kind)}
                    <div class="info"><b>${n.name}</b><small>${n.where}</small></div>
                    <span class="reading"
                      >${(n.refs?.length?n.refs:[n.entity]).map(W=>A(this.hass,W)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>r?this.go(r):this.home())}
                  </div>`:c}
          </div>
        </main>
        ${this.popup?this.inspector():c}
      </div>`}static styles=x`
      :host {
        display: block;
        height: 100%;
        width: 100%;
        container: studio / size;
        color: var(--hs-fg,#f2f6fa);
        --fg: var(--hs-fg,#f2f6fa);
        --soft: var(--hs-soft,#a3b5c5);
        --accent: var(--hs-accent,#a1ebd5);
        --line: var(--hs-line,#c9eaff18);
        --panel: var(--hs-panel,#192631);
        --selected: var(--hs-selected,#24423f);
        font: 400 14px/1.4 var(--primary-font-family, system-ui, sans-serif);
        font-variant-numeric: tabular-nums;
        color-scheme:var(--hs-scheme,dark);
      }
      * {
        box-sizing: border-box;
      }
      [hidden],
      .mobileHead,
      .mobileSearch,
      .scrim {
        display: none !important;
      }
      svg {
        width: 20px;
        height: 20px;
        flex: none;
      }
      button,
      input,
      select {
        border: 0;
        color: inherit;
        font: inherit;
        background: transparent;
        min-width: 0;
      }
      button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        touch-action: manipulation;
        min-height: 44px;
        border-radius: 12px;
        font-weight: 500;
        transition:
          background 0.14s,
          color 0.14s;
        padding: 0 12px;
      }
      button:hover {
        background: #ffffff0c;
        color: white;
      }
      button[aria-pressed="true"],
      button[aria-current="true"] {
        background: var(--selected);
        color: var(--accent);
      }
      button:focus-visible,
      input:focus-visible,
      select:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: -2px;
      }
      .shell {
        width: 100%;
        height: 100%;
        display: grid;
        grid-template-columns: min(var(--sidebar), 34%) minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
        background: var(--hs-base, #121f2b);
        isolation: isolate;
        position: relative;
        overflow: hidden;
      }
      .tool {
        padding: 0;
        min-width: 44px;
        width: 44px;
        flex: none;
      }
      aside {
        display: flex;
        flex-direction: column;
        min-height: 0;
        overflow: hidden;
        margin: 8px 0 8px 8px;
        border-radius: 20px;
        border: 1px solid var(--line);
        background: color-mix(in srgb,var(--panel) 88%,transparent);
        backdrop-filter: var(--dock-blur);
        box-shadow: var(--dock-shadow);
        padding: clamp(8px, 1cqw, 16px);
        padding-top: max(16px, env(safe-area-inset-top));
        padding-bottom: max(8px, env(safe-area-inset-bottom));
        container: sidebar / inline-size;
      }
      .search, .groups, .panelHead, .focusDetail {
        display: flex;
        align-items: center;
      }
      .search {
        background: var(--hs-field,#101c27);
        border-radius: 14px;
        border: 1px solid var(--hs-line,#ffffff1f);
        padding: 0 10px 0 13px;
        gap: 8px;
        min-height: 48px;
        color: var(--soft);
      }
      .search:focus-within {
        border-color: var(--accent);
      }
      .search input {
        flex: 1;
        outline: 0;
        font-size: 14px;
        color: var(--fg);
        width: 100%;
        height: 42px;
      }
      input::-webkit-search-cancel-button {
        display: none;
      }
      input::placeholder {
        color: var(--hs-soft,#91a6b9);
      }
      kbd {
        font-size: 13px;
        border: 1px solid var(--line);
        padding: 1px 6px;
        border-radius: 6px;
      }
      .groups {
        gap: 3px;
        padding: 14px 0;
        border-bottom: 1px solid var(--line);
        color: var(--soft);
      }
      .groups button {
        flex: 1;
        flex-direction: column;
        gap: 5px;
        min-height: 62px;
        font-size: 12px;
        padding: 0 2px;
      }
      @container sidebar (max-width:244px) {
        .groups { gap: 0; }
        .groups button { font-size: 11px; padding: 0; }
        kbd { display: none; }
      }
      .results {
        min-height: 0;
        flex: 1;
        overflow: auto;
        scrollbar-width: thin;
        scrollbar-color: #ffffff25 transparent;
        overscroll-behavior: contain;
        padding-bottom: 10px;
      }
      .results p {
        color: var(--soft);
        padding: 0 6px;
        font-size: 14px;
      }
      h3 {
        font-size: 13px;
        color: var(--hs-label,#c3d1df);
        letter-spacing: 0.2px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin: 18px 4px 11px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      h3 span {
        font-size: 12px;
        background: var(--hs-raised);
        color: var(--soft);
        padding: 1px 8px;
        border-radius: 9px;
      }
      .result {
        width: 100%;
        text-align: left;
        border: 1px solid var(--hs-line,#e1f3ff0a);
        background: var(--hs-raised);
        gap: 10px;
        padding: 12px 10px;
        margin-bottom: 7px;
        border-radius: 15px;
      }
      .result:focus-visible,
      .result:hover {
        border-color: var(--hs-line,#a7e9d54f);
        background: #ffffff09;
      }
      .info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .info b,
      .info small {
        display: block;
        overflow-wrap: anywhere;
      }
      .info b {
        font-weight: 550;
        font-size: 15px;
      }
      .info small {
        font-size: 12px;
        font-weight: 400;
        color: var(--soft);
      }
      .result > svg,
      .free svg:last-child {
        color: var(--soft);
        width: 16px;
      }
      .glyph {
        flex: none;
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        color: var(--hs-accent,#a4d2fa);
        border-radius: 11px;
        background: var(--hs-selected);
      }
      [data-kind="building"] {
        background: linear-gradient(130deg, var(--hs-raised,#203441), var(--hs-panel,#1a2c39));
        padding-block: 15px;
      }
      [data-kind="building"] .glyph {
        background: var(--hs-selected);
        color: var(--accent);
      }
      [data-kind="heat"] .glyph {
        color: var(--hs-heat,#ffc4a1);
        background: #fa956617;
      }
      [data-kind="device"] .glyph {
        color: var(--hs-gold,#f0d99a);
        background: #ffaa4015;
      }
      .value,
      .reading {
        max-width: 37%;
        overflow-wrap: anywhere;
        color: var(--accent);
        font-size: 13px;
      }
      .free {
        justify-content: flex-start;
        padding: 0 8px;
        min-height: 48px;
        border-top: 1px solid var(--line);
        border-radius: 0;
        font-size: 13px;
        gap: 12px;
      }
      .free svg:last-child {
        margin-left: auto;
      }
      .building-switch { display:grid; gap:6px; margin:12px 4px 4px; color:var(--soft); font-size:12px; }
      .building-switch select { width:100%; padding:10px; border:1px solid var(--line); border-radius:11px;
        background:var(--hs-panel); color:var(--fg); font:inherit; font-size:14px; }
      .building-list .result { min-height:56px; }
      .level-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
      .level-choice { min-width:0; min-height:54px; padding:8px 6px; display:flex; gap:6px;
        justify-content:flex-start; text-align:left; border:1px solid var(--line); border-radius:11px;
        background:var(--hs-raised); font-size:12px; overflow-wrap:anywhere; }
      .level-choice svg { width:17px; flex:none; color:var(--soft); }
      .level-choice[aria-pressed=true],.result[aria-current=true] { background:var(--selected); border-color:var(--accent); }
      .room-list .result { min-height:44px; padding:6px 8px; margin-bottom:4px; background:transparent; }
      .room-list .glyph { width:28px; height:28px; }
      .room-list .info b { font-size:14px; font-weight:500; }
      .device-section { border:1px solid var(--line); border-radius:12px; margin:6px 0; overflow:hidden; background:var(--hs-raised); }
      .device-section summary { display:flex; align-items:center; gap:8px; padding:10px 9px; list-style:none; cursor:pointer; }
      .device-section summary::-webkit-details-marker { display:none; }
      .device-section summary>svg { flex:none; width:16px; color:var(--soft); }
      .device-section[open] summary>svg:last-child { transform:rotate(90deg); }
      .device-section summary span { display:grid; gap:2px; flex:1; min-width:0; overflow-wrap:anywhere; }
      .device-section summary b { font-weight:600; font-size:13px; }
      .device-section summary small { font-size:11px; color:var(--soft); }
      .device-section summary em { font-size:11px; font-weight:500; font-style:normal; color:var(--soft); }
      .device-list { padding:0 5px 4px; }
      .device-list .result { min-height:40px; padding:6px; margin:0; border:0; border-radius:8px; background:transparent; }
      .device-list .result+.result { border-top:1px solid var(--line); }
      .device-list .result:hover,.device-list .result[aria-current=true] { background:var(--selected); }
      .device-list .glyph { width:26px; height:26px; border-radius:8px; }
      .device-list .info b { font-size:13px; }
      .device-list .value { font-size:12px; }
      .energyEmpty { text-align: center; margin: 12% auto; max-width: 210px; }
      .energyEmpty svg { color: var(--accent); display: block; margin: 0 auto 12px; width: 28px; height: 28px; }
      main {
        position: relative;
        min-width: 0;
        background: radial-gradient(ellipse at 49% 47%, var(--hs-glow,#304655), var(--hs-raised,#1d303e) 46%, var(--hs-panel,#15232f) 80%);
        overflow: hidden;
        container: scene / size;
      }
      .stage, homestudio-studio-building, .hud { position: absolute; inset: 0; }
      .hud {
        --edge: clamp(8px, 1.5cqw, 22px);
        --gap: clamp(6px, 1.4cqh, 14px);
        padding: max(var(--edge), env(safe-area-inset-top)) max(var(--edge), env(safe-area-inset-right))
          max(var(--edge), env(safe-area-inset-bottom)) max(var(--edge), env(safe-area-inset-left));
        display: flex;
        flex-direction: column;
        gap: var(--gap);
        z-index: 2;
        pointer-events: none;
      }
      :host([has-alerts]) .hud { padding-top: max(48px, env(safe-area-inset-top)); }
      .hud :is(button, .crumbs, .camera, .dock, .focusDetail, .notice) { pointer-events: auto; }
      header, .identity, .context, .tools, .camera, .crumbs, .dock {
        display: flex;
        align-items: center;
        min-width: 0;
      }
      .camera, .crumbs, .mobileSearch, .notice, .focusDetail {
        background: var(--hs-chrome, #11202d);
        background: color-mix(in srgb, var(--hs-chrome) 92%, transparent);
        border: 1px solid var(--line);
        border-radius: 15px;
      }
      header {
        justify-content: space-between;
        gap: var(--header-gap);
        flex: none;
        font-size: calc(14px * var(--header-scale));
        --glass: color-mix(in srgb, var(--hs-chrome) var(--header-alpha), transparent);
      }
      header[data-align=right] { flex-direction: row-reverse; }
      .identity, .context, [data-header=classic] header {
        border: 1px solid var(--line);
        border-radius: 18px;
        padding: 7px 12px;
        gap: var(--header-gap);
        background: var(--glass, var(--panel));
        backdrop-filter: var(--header-blur);
        box-shadow: var(--header-shadow);
        min-height: 60px;
      }
      [data-header=classic] :is(.identity, .context) {
        border: 0;
        padding: 0;
        min-height: 44px;
        background: none;
        box-shadow: none;
        backdrop-filter: none;
      }
      .identity div { min-width: 0; }
      .identity strong, .greeting, .dock span {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .identity strong { font-size: 1.37em; font-weight: 600; letter-spacing: -.025em; }
      .greeting { color: var(--accent); font-size: .91em; }
      .logo { color: var(--accent); display: grid; }
      .logo svg { width: 1.65em; height: 1.65em; }
      .context { flex: none; margin-left: auto; }
      header[data-align=right] .context { margin: 0 auto 0 0; }
      .context span, .free, .tool { color: var(--soft); }
      .context span { font-size: .91em; }
      .context .weather { padding: 0 4px; }
      .weather svg { color: var(--accent); width: 1.7em; height: 1.7em; }
      .weather b { font-size: 1.15em; font-weight: 550; }
      .clock { display: grid; gap: 2px; text-align: center; line-height: 1.12; white-space: nowrap; }
      .clock b { font-size: 1.64em; letter-spacing: -.035em; font-weight: 550; }
      .hud .grip { min-width:28px; min-height:34px; cursor:grab; color:var(--accent); touch-action:none; padding:0; font-size:23px; }
      .grip:active { cursor:grabbing; }
      .tools { gap: 8px; flex: none; }
      .crumbs {
        background: color-mix(in srgb, var(--hs-chrome) var(--path-alpha, 92%), transparent);
        color: var(--soft);
        overflow: auto;
        scrollbar-width: none;
        overscroll-behavior: contain;
      }
      .crumbs button { font-size: 13px; white-space: nowrap; flex: none; }
      .crumbs button:last-child { color: var(--fg); }
      .crumbs button svg { width: 17px; color: var(--accent); }
      .crumbs > svg { width: 13px; }
      .camera {
        margin-left: auto;
        flex: none;
        max-width: calc(100% - 120px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior: contain;
      }
      .camera button {
        min-width: 44px;
        padding: 0 6px;
        flex: none;
        color: var(--hs-label,#d9e6f2);
      }
      .camera span { max-width: 124px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      button:disabled { opacity: .48; cursor: not-allowed; }
      .info-layer,.info-placement { position:absolute; inset:0; z-index:2; pointer-events:none; overflow:hidden; }
      .info-placement { z-index:8; cursor:crosshair; pointer-events:auto; background:#1018200b; }
      .info-placement span { position:absolute;top:18%;left:50%;transform:translateX(-50%);padding:9px 14px;border-radius:12px;background:var(--hs-chrome,#172731); }
      .info-pin { position:absolute;top:0;left:0;pointer-events:auto;width:var(--info-width);max-width:65%;box-sizing:border-box;
        border:1px solid #ffffff20;border:1px solid color-mix(in srgb,var(--info-accent) 32%,transparent);border-radius:14px;padding:11px;
        background:var(--info-bg);color:var(--info-fg);font-size:var(--info-size);
        box-shadow:0 6px 24px #0004;backdrop-filter:blur(10px); }
      .info-pin.compact { display:flex;align-items:center;width:max-content;max-width:min(var(--info-width),70%);gap:10px;padding:8px 12px; }
      .info-pin[hidden] { display:block!important;visibility:hidden;pointer-events:none; }
      .info-pin.compact[hidden] { display:flex!important; }
      .info-pin:after { content:"";position:absolute;left:50%;top:100%;height:12px;border-left:1px solid var(--info-accent); }
      .info-title { display:flex;align-items:center;gap:7px;font-size:.84em;line-height:1.2;margin-bottom:7px;overflow-wrap:anywhere; }
      .info-pin.compact .info-title { margin:0;white-space:normal; }
      .info-pin ha-icon { color:var(--info-accent);--mdc-icon-size:18px;flex:none; }
      .info-content { display:grid;grid-template-columns:repeat(var(--info-cols),minmax(0,1fr));gap:6px; }
      .info-pin.compact .info-content { display:flex;flex-wrap:wrap; }
      .info-cell { display:flex;align-items:center;gap:6px;position:relative;flex-wrap:wrap;min-width:0;padding:5px 7px;border-radius:8px;background:#ffffff0b;color:inherit;font:inherit;text-align:left; }
      .info-cell span { display:grid;gap:3px;min-width:0;font-size:.72em;overflow-wrap:anywhere; }
      .info-cell b { font-size:1.45em;line-height:1.15;font-weight:650; }
      .info-cell.chart { grid-column:1/-1; }
      .info-cell svg { width:100%;height:34px;color:var(--info-accent); }
      .info-cell small { font-size:.7em; }
      .info-cell:is(button) { border:1px solid #ffffff23;min-height:44px;cursor:pointer; }
      .info-pin[data-icons="top"] .info-cell { align-items:flex-start;flex-direction:column; }
      .pins {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 1;
      }
      .pin {
        position: absolute;
        top: 0;
        left: 0;
        pointer-events: auto;
        min-height: 44px;
        border: 1px solid var(--hs-line,#a0f2d84d);
        background: var(--hs-chrome,#11212ef0);
        color: var(--hs-fg,#f1faf9);
        box-shadow: 0 6px 22px #030d193b;
        border-radius: 13px;
        font-weight: 550;
        font-size: 13px;
        max-width: 42%;
        padding: 0 12px;
      }
      /* Keep the width of a hidden pin measurable until it re-enters the scene. */
      .pin[hidden] { display: flex !important; visibility: hidden; pointer-events: none; }
      .pin span {
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .pin svg {
        width: 16px;
        color: var(--accent);
      }
      .pin:after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
        height: 18px;
        border-left: 1px solid var(--hs-accent,#adead9bd);
      }
      .pin:before {
        content: "";
        position: absolute;
        top: calc(100% + 16px);
        left: calc(50% - 3px);
        background: var(--hs-accent,#b1f6df);
        width: 7px;
        height: 7px;
        border-radius: 50%;
        box-shadow: 0 0 0 4px #a4ffe42b;
      }
      .floor-pin {
        min-height: calc(28px * var(--floor-pin-size));
        padding:5px 9px; gap:5px;
        font-size: calc(12px * var(--floor-pin-size));
        background: color-mix(in srgb, var(--hs-chrome) var(--floor-pin-alpha), transparent);
      }
      .floor-pin:before { display:none; }
      .floor-pin:after { top:50%; height:0; width:12px; border-left:0; border-top:1px solid var(--accent); }
      .floor-pin[data-side=right]:after { left:auto; right:100%; }
      .floor-pin[data-side=left]:after { left:100%; }
      .pin:hover,
      .pin.selected {
        background: var(--hs-selected,#214840);
      }
      .rack {
        flex: 1 1 0;
        min-height: 0;
        display: grid;
        grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      }
      .dock {
        place-self: end center;
        width: max-content;
        height: max-content;
        max-width: 100%;
        max-height: 100%;
        overflow: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        padding: 6px;
        gap: var(--dock-gap);
        border-radius: 20px;
        background: var(--dock-color);
        background: color-mix(in srgb, var(--dock-color) var(--dock-alpha), transparent);
        border: 1px solid #ffffff30;
        box-shadow: var(--dock-shadow);
        backdrop-filter: var(--dock-blur);
      }
      .dock[data-position=top] { align-self: start; }
      .dock[data-position=left] { place-self: center start; }
      .dock[data-position=right] { place-self: center end; }
      .dock:where([data-position=top],[data-position=bottom]) { justify-self: var(--dock-align); }
      .dock:is([data-position=left],[data-position=right]) { align-self: var(--dock-align); }
      .dock[data-direction=vertical] { flex-direction: column; }
      .dock button {
        flex: none;
        min-width: 44px;
        min-height: 44px;
        padding: 6px;
        color: var(--dock-fg);
      }
      .dock button[aria-pressed=true] { color: var(--accent); }
      .dock button svg { width: var(--dock-icon); height: var(--dock-icon); }
      .dock span { max-width: 124px; padding-right: 4px; }
      .focusDetail, .notice {
        align-self: center;
        flex: none;
        max-width: 100%;
        max-height: 29%;
        overflow: auto;
        gap: 12px;
        padding: 6px 10px 6px 14px;
        box-shadow: 0 8px 18px #0002;
      }
      .focusDetail > svg { color: var(--accent); }
      .reading { font-size: 15px; }
      .shade,
      .scrim {
        position: absolute;
        inset: 0;
        z-index: 5;
        background: #030d1755;
      }
      .panel {
        position: absolute;
        inset: 0;
        margin: auto;
        width: min(380px, calc(100% - 20px));
        height: max-content;
        max-height: calc(100% - 20px);
        border: 1px solid var(--line);
        border-radius: 22px;
        background: var(--panel);
        padding: 0 16px 14px;
        z-index: 7;
        box-shadow: 0 16px 50px #0004;
        overflow: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
      }
      .panelHead, .prefs button { justify-content: space-between; gap: 10px; }
      .panelHead { position: sticky; top: 0; z-index: 1; padding: 8px 0; background: var(--panel); }
      .panelHead strong { font-size: 18px; font-weight: 550; }
      .prefs {
        margin: 8px 0;
      }
      .prefs button {
        min-height: 48px;
        width: 100%;
        padding: 0 4px;
        font-size: 14px;
        text-align: left;
      }
      .prefs i {
        width: 36px;
        border-radius: 18px;
        padding: 3px;
        background: var(--hs-hint,#506270);
        flex: none;
      }
      .prefs i:before {
        content: "";
        display: block;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #fff;
      }
      [aria-checked="true"] i {
        background: var(--accent);
      }
      [aria-checked="true"] i:before {
        margin-left: auto;
        background: var(--hs-mark,#143630);
      }
      homestudio-studio-weather {
        display: block;
        height: min(480px, 65cqh);
        margin-top: 8px;
      }
      .shell button:hover { color: var(--fg); background-color: var(--hs-raised); }
      .shell button:is([aria-current=true],[aria-pressed=true]):hover { color: var(--accent); background-color: var(--selected); }
      .shell[data-compact] :is(header, .identity, .context, .dock) {
        backdrop-filter: none;
        box-shadow: none;
      }
      @media (prefers-reduced-transparency: reduce) {
        .shell { --header-alpha: 100% !important; --dock-alpha: 100% !important; }
        .shell :is(header, .identity, .context, .dock) { backdrop-filter: none; }
      }
      /* Leave the card's native room sheet and its close button unobstructed. */
      .room-open .hud { right: 356px; }
      .room-open header { display: none; }
      .room-open .dock { flex-direction: row; place-self: end center; }
      .room-open .dock span { display: none; }
      @container scene (max-width:700px) or ((orientation:portrait) and (max-width:1000px)) {
        .room-open .hud { right: 0; bottom: calc(55% + 8px); }
      }
      @container scene (min-width:720px) {
        header[data-align=center] {
          display: grid;
          grid-template-columns: 1fr 26% 1fr;
          column-gap: 0;
        }
        header[data-align=center] .identity { grid-column: 2; justify-self: center; max-width: 100%; }
        header[data-align=center] .context { grid-column: 3; }
      }
      @container scene (max-width:1210px) {
        header[data-align=center] .context .weather span { display: none; }
      }
      @container scene (max-width:880px) {
        .context .weather span { display: none; }
        header { --header-gap: 10px; }
      }
      @container scene (max-width:600px) or (max-height:480px) {
        header { --header-gap: 6px; font-size: clamp(12px, calc(13px * var(--header-scale)), 14px); }
        .identity, .context, [data-header=classic] header { padding: 4px 7px; min-height: 54px; border-radius: 14px; }
        .identity strong { font-size: 1.16em; }
        .logo, .context .weather span { display: none; }
        .context .weather { gap: 4px; padding: 0; }
        .clock b { font-size: 1.35em; }
        .dock[data-position] { flex-direction: row; place-self: end center; gap: min(6px, var(--dock-gap)); }
        .dock[data-position=top] { align-self: start; }
        .dock span, .camera span { display: none; }
        .focusDetail { gap: 6px; padding: 4px 7px; }
        .focusDetail > svg { display: none; }
        .reading { font-size: 13px; }
      }
      @container scene (max-width:480px) {
        .tools { gap: 4px; }
        .crumbs button { padding: 0 8px; }
        .crumbs button span { display: none; }
        .crumbs button:first-child { min-width: 44px; }
        .pin { padding: 0 8px; gap: 4px; max-width: 48%; font-size: 12px; }
        .pin svg { display: none; }
      }
      @container scene (max-width:359px) {
        .context .weather svg { display: none; }
        .camera { overflow: auto; max-width: calc(100% - 102px); scrollbar-width: none; }
      }
      @container studio (max-width:790px) or (max-height:480px) {
        .shell { grid-template-columns: minmax(0, 1fr); }
        .mobileSearch, .mobileHead, .scrim { display: flex !important; }
        .mobileSearch { min-width: 46px; min-height: 46px; padding: 0; }
        .mobileHead { align-items: center; justify-content: space-between; margin: 0 0 6px 6px; }
        aside { position: absolute; z-index: 6; inset: 0; max-width: 370px; box-shadow: 0 10px 36px #09111755; }
        aside:not(.open) { display: none; }
        .search input { font-size: 16px; }
      }
      @container studio (max-height:550px) {
        aside { padding-top: 6px; }
        .groups { padding: 4px 0; }
        .groups button { min-height: 46px; gap: 1px; }
        .mobileHead { margin-bottom: 0; }
        h3 { margin-block: 7px; }
      }
      @container scene (max-height:320px) {
        header { display: none; }
        .hud { --edge: 5px; --gap: 4px; }
      }
      /* The embedded free-layout map gets its own toolbar from sibling widgets. */
      :host([embedded]) .shell { display:block; }
      :host([embedded]) main { width:100%; height:100%; border-radius:var(--studio-radius,20px); }
      :host([embedded]) header, :host([embedded]) aside:not(.open), :host([embedded]) aside>.free,
      :host([embedded][separate]) footer { display:none !important; }
      :host([embedded]) .mobileSearch, :host([embedded]) .scrim, :host([embedded]) .mobileHead {
        display:flex !important;
        align-items:center;
        justify-content:space-between;
      }
      :host([embedded]) aside.open { position:absolute; inset:0; max-width:360px; z-index:6; }
      @container studio (max-width:420px) or (max-height:390px) {
        :host([embedded]) .camera { display:none; }
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: none;
        }
      }
    `}return customElements.define("homestudio-overview",L),customElements.define("homestudio-map",class extends L{updated(w){super.updated(w),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),$}var de={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function Qe(s,i={}){let x=Math.max(0,Math.min(95,s.roof_fade_start??i.roof_fade_start??25)),c=s.roof_fade_range??i.roof_fade_range??30;return[x,Math.max(x+1,Math.min(100,x+c))]}function qe(s,i,x){let c=(k,z)=>Object.entries(k).map(([T,$])=>s`<option value=${T} ?selected=${z===T}>${$}</option>`),P={left:"Links",center:"Mitte",right:"Rechts"};function C(k,z,T){let $=ge(z.chrome,z.widgets),F=w=>k.edit(t=>{let a=t.pages.find(l=>l.id===z.id);a.chrome={...a.chrome,...w}}),A=(w,t)=>s`<label class="check"><input type="checkbox" data-chrome=${w}
      .checked=${$[w]} @change=${a=>F({[w]:a.target.checked})}>${t}</label>`,B=(w,t,a)=>s`<label>${t}<select data-chrome=${w}
      @change=${l=>F({[w]:l.target.value})}>${c(a,$[w])}</select></label>`,v=(w,t,a="px")=>{let[l,n]=ue[w];return s`<label class="setting-range"><span>${t}</span><span class="range-value">
        <input type="number" aria-label=${t+" ("+a+")"} min=${l} max=${n} .value=${String($[w])}
          @change=${h=>{let p=h.target.valueAsNumber;Number.isFinite(p)?F({[w]:Math.min(n,Math.max(l,p))}):h.target.value=String($[w])}}>
        ${a}</span><input type="range" aria-label=${t} data-chrome=${w} min=${l} max=${n}
          .value=${String($[w])} @input=${h=>F({[w]:h.target.valueAsNumber})}></label>`};function _(w){let t=(l,n)=>F({[w]:$[w].map((h,p)=>p===l?{...h,...n}:h)}),a=(l,n)=>{let h=$[w].slice();h.splice(l+n,0,...h.splice(l,1)),F({[w]:h})};return s`
        ${$[w].map((l,n)=>s`<details class="dock-item">
          <summary>${x(l.icon)} ${l.label}${l.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${h=>{let p=h.target.value;t(n,{action:p,...l.label===ee[l.action]?{label:ee[p]}:{},...l.icon===l.action?{icon:p}:{}})}}>${c(ee,l.action)}</select></label>
          <label>Symbol<select @change=${h=>t(n,{icon:h.target.value})}>${c(we,l.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${l.label} @change=${h=>t(n,{label:h.target.value.trim()||ee[l.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${l.visible} @change=${h=>t(n,{visible:h.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${l.showLabel} @change=${h=>t(n,{showLabel:h.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!n} @click=${()=>a(n,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${n===$[w].length-1} @click=${()=>a(n,1)}>↓</button>
            <button @click=${()=>F({[w]:$[w].filter((h,p)=>p!==n)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${w==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${$[w].length>=12} @change=${l=>{let n=l.target.value;n&&F({[w]:[...$[w],pe(n)]}),l.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${c(ee,"")}</select>
        <button @click=${()=>F({[w]:void 0})}>Standardschaltflächen</button>`}let O=w=>{let t=z.widgets.find(h=>h.kind==="building"),a=k.cameraElement(t)?.viewer?.thermalHooks?.nearestCardDistance?.(),l=w.currentTarget.parentElement.querySelector("[role=status]");if(!Number.isFinite(a)){l.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return}let n=Math.min(ue.thermalCardDistance[1],Math.ceil(a)+1);l.textContent="Gemessene Entfernung: "+a.toFixed(1)+" m \xB7 Sichtweite "+n+" m",F({thermalCardDistance:n})};return{info:()=>Ce(s,i,k,z),navigation:()=>s`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${B("sidebarMode","Ansicht",{context:"Kontext \xB7 Ebenen und R\xE4ume",overview:"\xDCbersicht \xB7 Alle Geb\xE4ude sichtbar"})}
        ${v("sidebarWidth","Breite der Seitenleiste")}
        ${v("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${k.navigationSettings()}</details>`,model:()=>s`<details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${A("showFloorPins","Etagen-Hologramme anzeigen")}
        ${$.showFloorPins?s`${v("floorPinDistance","Etagen sichtbar bis","m")}${v("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${v("floorPinOpacity","Etagen-Deckkraft","%")}`:i}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${v("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${v("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${O}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${v("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${A("compactEffects","Glaseffekte reduzieren")}
      </details>`,header:()=>s`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${B("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${A("showTitle","Titel anzeigen")}${A("showKiosk","Kiosktaste anzeigen")}
        ${A("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${$.showGreeting?s`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${$.greeting} @change=${w=>F({greeting:w.target.value})}></label>`:i}
        ${B("headerAlign","Titelposition",P)}
        ${v("headerSize","Gr\xF6\xDFe","%")}${v("headerGap","Randabstand")}
        ${A("headerGlass","Glasfl\xE4che")}${v("headerOpacity","Deckkraft","%")}
        ${A("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${A("showWeather","Wetter anzeigen")}${A("showClock","Uhrzeit anzeigen")}${A("showDate","Datum anzeigen")}
        ${$.showWeather?s`<label>Wetterquelle<select @change=${w=>{let t=w.target.value;k.edit(a=>{let l=a.pages.find(h=>h.id===z.id),n=l.widgets.find(h=>h.kind==="weather");n?n.entityId=t:t&&l.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:t,bounds:{x:0,y:0,width:20,height:20}})})}}>${c({"":"Automatisch",...Object.fromEntries(Object.keys(k.hass.states).filter(w=>w.startsWith("weather.")).map(w=>[w,k.hass.states[w].attributes.friendly_name||w]))},z.widgets.find(w=>w.kind==="weather")?.entityId||"")}</select></label>`:i}
      </details>`,controls:()=>s`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!k.moveBars}
          @change=${w=>{k.moveBars=w.target.checked,k.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>F({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${B("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${B("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${B("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${v("dockSize","Symbolgr\xF6\xDFe")}${v("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${$.dockColor}
          @change=${w=>F({dockColor:w.target.value})}></label>
        ${v("dockOpacity","Deckkraft","%")}${v("dockBlur","Glasst\xE4rke")}${A("dockShadow","Schatten")}
        ${_("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${_("cameraButtons")}
      </details>`}[T]?.()??i}function N(k,z,T){let $=z.view??{},F=$.roof_mode??(z.showRoof===!1?"hidden":$.roof_fade===!1?"always":"auto"),[A,B]=Qe($,T),v=Object.keys(de).find(t=>de[t][0]===A&&de[t][1]===B-A)??"custom";function _(t,a={}){k.editWidget(z.id,{view:{...$,...t},...a})}function O(t,a){_({roof_mode:"auto",roof_fade:!0,roof_fade_start:t,roof_fade_range:a-t},{showRoof:!0})}function L(t,a){let l=k.cameraElement(z)?.viewer,n=Math.round(l?.roofZoomPercent?.()),h=a.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(n)||l.roomId||l.floorId&&l.floors.length>1){h.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(t?n>95:n<=A){h.textContent=t?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}h.textContent=(t?"Beginn":"Ende")+" bei "+n+" % \xFCbernommen.",t?O(n,n>=B?Math.min(100,n+30):B):O(A,n)}let w=(t,a,l,n,h,p,M,S)=>s`<label>${a} · ${l} ${M}
      <input type="range" data-roof=${t} min=${n} max=${h} step=${p} .value=${String(l)}
        @input=${e=>S(e.target.valueAsNumber)}></label>`;return s`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${t=>{let a=t.target.value;_({roof_mode:a,roof_fade:a==="auto"},{showRoof:a!=="hidden"})}}>${c({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},F)}</select></label>
      ${F==="manual"?s`<label class="check"><input type="checkbox" .checked=${z.showRoof!==!1}
        @change=${t=>_({},{showRoof:t.target.checked})}>Beim Öffnen sichtbar</label>`:i}
      ${F==="auto"?s`
        <label>Zeitpunkt<select data-roof="preset" @change=${t=>{let a=t.target.value;if(a==="custom"){t.target.closest("details").querySelector(".roof-range").open=!0;return}let[l,n]=de[a];O(l,l+n)}}>${c({...Object.fromEntries(Object.keys(de).map(t=>[t,t])),custom:"Benutzerdefiniert"},v)}</select></label>
        <div class="fade-strip" style=${"--start:"+A+"%;--end:"+B+"%"}></div>
        <small class="muted">${A} % bis ${B} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${t=>L(!0,t)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${t=>L(!1,t)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${w("roof_fade_start","Beginn",A,0,95,1,"%",t=>O(t,Math.min(100,Math.max(t+1,B))))}
        ${w("roof_fade_end","Ende",B,A+1,100,1,"%",t=>O(A,t))}
        </details>`:i}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${$.roof_animation!==!1}
        @change=${t=>_({roof_animation:t.target.checked})}>Übergang animieren</label>
      ${$.roof_animation===!1?i:s`
        ${w("roof_duration","Dauer",$.roof_duration??600,0,3e3,50,"ms",t=>_({roof_duration:t}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${t=>_({roof_fade_only:t.target.value==="fade"})}>
          ${c({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},$.roof_fade_only?"fade":"lift")}</select></label>
        ${$.roof_fade_only?i:w("roof_lift","Anhebung",$.roof_lift??2.2,0,6,.1,"m",t=>_({roof_lift:t}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let t={...$};for(let a of Object.keys(t))a.startsWith("roof_")&&delete t[a];k.editWidget(z.id,{view:t,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:C,roofFields:N}}var fe=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function me(s){return typeof s=="string"&&/^#[0-9a-f]{6}$/i.test(s)?s.toLowerCase():null}function ye(s){return[1,3,5].map(i=>parseInt(s.slice(i,i+2),16))}function Q(s,i,x){let c=ye(i);return"#"+ye(s).map((P,C)=>Math.round(P+(c[C]-P)*x).toString(16).padStart(2,"0")).join("")}function Oe(s){let i=me(s)??fe[0][1],x=fe.find(B=>B[1]===i),[c,P,C]=ye(i).map(B=>Math.pow((B/255+.055)/1.055,2.4)),N=.2126*c+.7152*P+.0722*C>.28,k=N?"#ffffff":"#06070a",z=N?"#1e2024":"#f6f8fa",T=x?i:Q(i,k,N?.58:.56),$=x?.[2]??Q(i,N?"#08080a":"#ffffff",N?.62:.65),F=B=>Q(T,z,B),A={base:T,canvas:Q(T,k,N?.18:.12),panel:N?Q(T,k,.61):F(.046),raised:N?Q(T,k,.88):F(.083),field:N?F(.036):Q(T,k,.28),fg:z,soft:F(.7),label:F(.81),accent:$,selected:Q(T,$,N?.13:.16),line:F(.135),edge:F(.22),glow:Q(F(N?.06:.122),$,N?.035:.105),chrome:N?Q(T,k,.7):F(.028),hint:F(.6),mark:N?"#ffffff":"#13211e",scheme:N?"light":"dark",gold:N?"#774407":"#f4d492",heat:N?"#954426":"#ffc4a1"};return Object.entries(A).map(([B,v])=>"--hs-"+B+":"+v).join(";")}var te=(s,i)=>Number.isFinite(s)?s:i,ie=(s,i,x)=>Math.max(i,Math.min(x,s)),ae=s=>Math.round(s*1e4)/1e4;function be(s,i){return{...s.responsive?.[i]??s.bounds}}function oe(s,i){return Number.isFinite(i)&&i>0?Math.round(s/i)*i:s}function se(s,i=0){let x=ae(ie(oe(te(s.width,10),i),1,100)),c=ae(ie(oe(te(s.height,10),i),1,100));return{x:ae(ie(oe(te(s.x,0),i),0,100-x)),y:ae(ie(oe(te(s.y,0),i),0,100-c)),width:x,height:c}}function He(s,i,x,c=0){let P=se(s);return{...P,x:ae(ie(oe(P.x+te(i,0),c),0,100-P.width)),y:ae(ie(oe(P.y+te(x,0),c),0,100-P.height))}}function Le(s,i,x,c=0){let P=se(s);return{...P,width:ae(ie(oe(P.width+te(i,0),c),1,100-P.x)),height:ae(ie(oe(P.height+te(x,0),c),1,100-P.y))}}function Ke(s,i,x){let c=se(x);return i==="base"?{...s,bounds:c}:{...s,responsive:{...s.responsive,[i]:c}}}function ke(s,i){return!s||typeof s!="object"||!("kind"in s)?!1:s.kind==="page"?"pageId"in s&&typeof s.pageId=="string"&&i.has(s.pageId):s.kind==="more-info"||s.kind==="toggle"||s.kind==="scene"?!("entityId"in s)||typeof s.entityId!="string"||s.entityId.length>255||/\s/.test(s.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(s.entityId)?!1:s.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(s.entityId):s.kind==="scene"?s.entityId.startsWith("scene."):!0:s.kind==="navigate"?"path"in s&&typeof s.path=="string"&&s.path.length<=512&&s.path.startsWith("/")&&!s.path.startsWith("//")&&!/[\\\x00-\x20]/.test(s.path):!1}function je(s,i={}){return s.widgets.filter(c=>c.kind==="building").length!==1?"free":i.session?i.session:s.presentation==="free"||s.presentation==="overview"?s.presentation:s.widgets.every(c=>["building","clock","weather","settings"].includes(c.kind))&&new Set(s.widgets.map(c=>c.kind)).size===s.widgets.length&&!i.embedded?"overview":"free"}function Ge(s){return s.navigation?s.navigation:{position:"bottom",items:s.pages.length>1?s.pages.map(i=>({id:i.id,title:i.title,action:{kind:"page",pageId:i.id}})):[]}}function Ve({LitElement:s,html:i,css:x,nothing:c,repeat:P,loadLayout:C,loadPlans:N,loadBuilding:k,errorText:z,resolveProfile:T,gaugePercent:$,parseCardConfig:F,widgetId:A,widgetTitle:B,widgetKinds:v,widgetIcons:_,viewFlags:O,looks:L,translate:w,icon:t,prefix:a="homestudio"}){let{chromeFields:l,roofFields:n}=qe(i,c,t);class h extends s{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:o,height:r}=this.frameSize,u=Math.max(1,e.clientWidth-28),g=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,u/o,g/r)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let o of this.page?.widgets??[])o.kind==="building"&&this.catalog(!o.planId||o.planId==="site"?"main":o.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let o=await C(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(o.layout.displayLayout)&&(this._device=o.layout.displayLayout),(this._layout===null||o.revision!==this.revision||e)&&(this._layout=o.layout,this.revision=o.revision,this.hsModes={},this._overrides={},o.layout.pages.some(r=>r.id===this._page)||(this._page=o.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await N(this.hass)).plans)}catch(o){this._error=z(o)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let o=this.pending;if(!o.has(e)){o.add(e);try{let r=await k(this.hass,e);this._catalog={...this._catalog,[e]:r.building}}catch(r){this._error=z(r)}finally{o.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=z(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==a+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(g=>g.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let o=e.find(g=>g.id===this._layout.startPageId)??e[0],r=o.widgets.some(g=>g.kind==="building")?o:e.find(g=>g.widgets.some(f=>f.kind==="building"))??o,u=r.widgets.find(g=>g.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...r,widgets:[u,...["clock","weather","settings"].map(g=>r.widgets.find(f=>f.kind===g)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return T(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let o=JSON.parse(JSON.stringify(this._layout));e(o),this._layout=o,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let o=e?this.past:this.future,r=e?this.future:this.past,u=o.pop();u&&(r.push(this._layout),this._layout=u,this._dirty=!0,this._historyVersion++,u.pages.some(g=>g.id===this._page)||(this._page=u.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let o=e.currentTarget,r=e.clientX,u=this._sideWidth;o.setPointerCapture(e.pointerId);let g=m=>this._sideWidth=Math.max(280,Math.min(560,u+r-m.clientX)),f=()=>{o.removeEventListener("pointermove",g),o.removeEventListener("pointerup",f),o.removeEventListener("pointercancel",f)};o.addEventListener("pointermove",g),o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f)}editWidget(e,o){let r=this.page?.id;if(o.view||"showRoof"in o||"showFurniture"in o){let u={...this._overrides};delete u[e],this._overrides=u}this.edit(u=>{let g=u.pages.find(f=>f.id===r);if(g)if(this.singleDashboard&&!g.widgets.some(f=>f.id===e)){let f=this.page.widgets.find(m=>m.id===e);f&&g.widgets.push({...f,...o})}else g.widgets=g.widgets.map(f=>f.id===e?{...f,...o}:f)})}position(e,o){let r=this.page?.id;this.edit(u=>{let g=u.pages.find(y=>y.id===r),f=g?.widgets.find(y=>y.id===e);if(!f)return;let m=this.device==="desktop"&&!f.responsive?.desktop?"base":this.device;g.widgets=g.widgets.map(y=>y.id===e?Ke(y,m,o):y),g.presentation="free",this.hsModes&&delete this.hsModes[r]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(f=>f.kind===e)))return;let o=A(),r=this.page.id,u=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},g={id:o,kind:e,title:B(e),bounds:u,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(f=>{let m=f.pages.find(y=>y.id===r);m?.widgets.push(g),m?.chrome&&e==="weather"&&(m.chrome.showWeather=!0),m?.chrome&&e==="clock"&&(m.chrome.showClock=m.chrome.showDate=!0),m&&!this.singleDashboard&&m.presentation!=="overview"&&(m.presentation="free")}),this._selected=o,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,o=A(),r=(f,m,y,D)=>({x:f,y:m,width:y,height:D}),u=(f,m,y,D,K={})=>({id:A(),kind:f,title:m,bounds:y,responsive:{phone:D},...K}),g=[u("building","Haus",r(28,0,72,100),r(0,15,100,67),{id:o,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),u("clock","Uhr",r(0,0,28,30),r(0,0,50,15)),u("weather","Wetter",r(0,30,28,35),r(50,0,50,15)),u("settings","Haussteuerung",r(0,65,28,35),r(0,82,100,18),{targetWidgetId:o})];this.edit(f=>{let m=f.pages.find(y=>y.id===e);m.presentation="free",m.widgets=g}),this._selected=o,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=A();this.edit(o=>o.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(o=>{o.pages=o.pages.filter(r=>r.id!==e),o.startPageId===e&&(o.startPageId=o.pages[0].id);for(let r of o.pages)for(let u of r.widgets)u.targetPageId===e&&(u.targetPageId=o.startPageId),u.action?.kind==="page"&&u.action.pageId===e&&(u.action={kind:"page",pageId:o.startPageId});o.navigation&&(o.navigation.items=o.navigation.items.filter(r=>r.action.kind!=="page"||r.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,o,r){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let u=this.renderRoot.querySelector(".canvas");u&&(this._selected=o.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:o.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:u.getBoundingClientRect(),bounds:{...be(o,this.device)},resize:r},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let o=this.drag;if(!o||o.pointer!==e.pointerId||!o.rect.width||!o.rect.height)return;let r=(e.clientX-o.x)/o.rect.width*100,u=(e.clientY-o.y)/o.rect.height*100,g=this._snap?2:0;this.position(o.id,o.resize?Le(o.bounds,r,u,g):He(o.bounds,r,u,g))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return me(this._layout?.background)||"#101827"}hsSetColor(e){let o=me(e);this.canEdit&&this.localName===a+"-dashboard-editor"&&o&&o!==this.hsColor&&this.edit(r=>r.background=o)}hsChooseColor(){if(!this.canEdit||this.localName!==a+"-dashboard-editor")return c;let e=this.hsColor;return i`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${fe.map(([o,r,u])=>i`<button class="hs-sample" aria-pressed=${e===r} @click=${()=>this.hsSetColor(r)}><span class="hs-paint" style=${"background:"+r+";color:"+u}><i></i></span>${o}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${o=>this.hsSetColor(o.target.value)}></label></section>`}hsFreeHeader(e){return i`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(o=>o.kind==="building").length===1?i`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${t("building")}<span>Hausansicht</span></button>`:c}
        ${this.setKiosk||this.editing?i`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${t(this.kioskActive?"shrink":"expand")}</button>`:c}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let o=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return i`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let r=this.page.widgets.find(D=>D.kind==="building"),u=this.effectiveWidget(r),g=(D,K,W,I)=>i`<button ?disabled=${this.canEdit} aria-label=${D} title=${D} aria-pressed=${W==null?c:String(W)} @click=${I}>${t(K)}<span>${D}</span></button>`,f=D=>this.updateView(r,D),m=u.view?.thermal_mode==="focus",y=o()?.autoCutaway?!1:u.showRoof!==!1;return i`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>o()?.home()}>${t("reset")}</button></div><div class="hs-tiles">
        ${g("Dach","roof",y,()=>{let D=o();D&&(D.roofAuto=!1),f({showRoof:!y})})}
        ${g("M\xF6bel","furniture",u.showFurniture!==!1,()=>f({showFurniture:u.showFurniture===!1}))}
        ${g("W\xE4rme","heat",m,()=>f({view:{thermal_mode:m?"normal":"focus"}}))}
        ${g("Ansicht","settings",null,()=>o()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?i`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>o()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(o=>["building","clock","weather","settings"].includes(o.kind)&&!o.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(o=>o.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let o=this.hsModes?.[e.id];if(!o&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{o=localStorage.getItem(this.hsOverviewKey(e))}catch{}return je(e,{embedded:this.localName===a+"-dashboard-card",session:o==="free"||o==="overview"?o:void 0})==="overview"}hsToggleOverview(e,o){if(this.canEdit||this.singleDashboard)return;let r=o?"overview":"free";if((this.hsModes??={})[e.id]=r,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),r)}catch{}this.requestUpdate()}setPresentation(e,o){this.hsModes&&delete this.hsModes[e],this.edit(r=>{r.pages.find(u=>u.id===e).presentation=o})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!ke(e,new Set(this._layout.pages.map(o=>o.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let o=this.hass?.states[e.entityId];if(!o||o.state==="unavailable"||e.kind==="toggle"&&o.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let r=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(r,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(u=>this._error=z(u))}catch(u){this._error=z(u)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,o){let r=Object.keys(this.hass?.states??{}).filter(y=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(y)).sort(),u=r.filter(y=>/^(?:light|switch|fan|input_boolean)\./.test(y)),g=r.filter(y=>y.startsWith("scene.")),f=y=>y==="toggle"?u:y==="scene"?g:r,m=y=>{ke(y,new Set(this._layout.pages.map(D=>D.id)))?(this._error="",o(y)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return i`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${y=>{let D=y.target.value;D==="page"&&m({kind:D,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(D)&&f(D).length&&m({kind:D,entityId:f(D)[0]}),D==="navigate"&&m({kind:D,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!r.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!u.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!g.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?c:i`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${y=>m({kind:"page",pageId:y.target.value})}>${this._layout.pages.map(y=>i`<option value=${y.id} ?selected=${y.id===e.pageId}>${y.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?i`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${y=>m({kind:e.kind,entityId:y.target.value})}>${[...new Set([e.entityId,...f(e.kind)])].map(y=>i`<option value=${y} ?selected=${y===e.entityId}>${this.hass?.states[y]?.attributes.friendly_name??y} · ${y}</option>`)}</select></label>`:i`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${y=>m({kind:"navigate",path:y.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let o=e.currentTarget,r=o.parentElement,u=r.parentElement.getBoundingClientRect(),g=r.getBoundingClientRect(),f=e.clientX-g.x,m=e.clientY-g.y,y=(K,W)=>Math.round(1e4*Math.max(0,Math.min(1,K/Math.max(1,W))))/100,D;o.setPointerCapture(e.pointerId),o.onpointermove=K=>{let W=r.getBoundingClientRect();D={x:y(K.clientX-f-u.x,u.width-W.width),y:y(K.clientY-m-u.y,u.height-W.height)},r.style.cssText=this.navStyle(D)},o.onlostpointercapture=K=>{o.onpointermove=o.onlostpointercapture=null,D&&this.edit(W=>{let I=W.pages.find(d=>d.id===this.page.id);I.chrome??={},I.chrome.positions={...I.chrome.positions,navigation:D}})}}renderNavigation(e){return e.items.length?i`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?i`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:c}${e.items.map(o=>{let r=o.action.kind==="page"&&o.action.pageId===this.page?.id;return i`<button class=${r||this.actionPressed(o.action)?"active":""} aria-current=${r?"page":c} aria-pressed=${o.action.kind==="toggle"?String(this.actionPressed(o.action)):c} aria-label=${o.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(o.action)}>${o.icon?i`<ha-icon icon=${o.icon}></ha-icon>`:c}<span>${o.title}</span></button>`})}</nav>`:c}navigationSettings(){let e=this._layout.navigation,o=g=>this.edit(f=>g(f.navigation)),r=(g,f)=>o(m=>{m.items=m.items.map(y=>y.id===g?{...y,...f}:y)}),u=(g,f)=>o(m=>{let y=g+f;y>=0&&y<m.items.length&&([m.items[g],m.items[y]]=[m.items[y],m.items[g]])});return i`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${g=>this.edit(f=>{g.target.value==="auto"?delete f.navigation:f.navigation={position:"bottom",items:this.singleDashboard?[]:f.pages.slice(0,12).map(m=>({id:m.id,title:m.title,action:{kind:"page",pageId:m.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?i`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${g=>o(f=>f.position=g.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([g,f])=>i`<option value=${g} ?selected=${g===e.position}>${f}</option>`)}</select></label>
      ${e.items.map((g,f)=>i`<details class="nav-item"><summary>${g.title}</summary><label>Titel<input maxlength="120" .value=${g.title} @change=${m=>r(g.id,{title:m.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${g.icon??""} @change=${m=>r(g.id,{icon:m.target.value.trim()})}></label>${this.actionFields(g.action,m=>r(g.id,{action:m}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${f===0} @click=${()=>u(f,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${f===e.items.length-1} @click=${()=>u(f,1)}>↓</button><button class="danger" @click=${()=>o(m=>m.items=m.items.filter(y=>y.id!==g.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>o(g=>g.items.push({id:A(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:c}</section>`}effectiveWidget(e){let o=this._overrides[e.id];return o?{...e,...o,view:{...e.view,...o.view}}:e}updateView(e,o){let r=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...r,...o,view:{...r?.view,...o.view}}}}themeOptions(e){let o=!e.planId||e.planId==="site"?"main":e.planId,r=this._catalog[o]?.settings.styles_custom??[],u=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...L.map(g=>[g.id,g.name??w(this.hass,`style_${g.id}`)]),...r.map(g=>[g.id,g.name])]);for(let g of[e.view?.theme,e.view?.zoom_style])g&&!u.has(g)&&u.set(g,g);return[...u.entries()]}settingsWidget(e){let o=this.page?.widgets.find(m=>m.id===e.targetWidgetId&&m.kind==="building")??this.page?.widgets.find(m=>m.kind==="building");if(!o)return i`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let r=this.effectiveWidget(o),u=r.view??{},g=m=>this.updateView(o,{view:m}),f=(m,y,D)=>i`<button class=${y?"active":""} ?disabled=${this.canEdit} @click=${D}>${m}</button>`;return i`<div class="control-card"><b>${e.title}</b>
      <div class="add">${f("Dach",r.showRoof!==!1,()=>this.updateView(o,{showRoof:r.showRoof===!1}))}${f("M\xF6bel",r.showFurniture!==!1,()=>this.updateView(o,{showFurniture:r.showFurniture===!1}))}
      ${f("Wetter",u.weather!==!1,()=>g({weather:u.weather===!1}))}
      ${f("W\xE4rme-Fokus",u.thermal_mode==="focus",()=>g({thermal_mode:u.thermal_mode==="focus"?"normal":"focus"}))}
      ${f("W\xE4rme sichtbar",u.thermal_mode!=="off",()=>g({thermal_mode:u.thermal_mode==="off"?"normal":"off"}))}
      ${f("Namen",u.room_names!==!1,()=>g({room_names:u.room_names===!1}))}
      ${f("Umgebung",u.surroundings!==!1,()=>g({surroundings:u.surroundings===!1}))}
      ${f("Etagen",u.explode===!0,()=>g({explode:!u.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let m={...this._overrides};delete m[o.id],this._overrides=m}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let o=(e.entities??[]).filter(Boolean);return o.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:o,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:o,show_header_toggle:!1}:null}showWidget(e){let o=e.entityId?this.hass?.states[e.entityId]:void 0,r=o?.state??"\u2013",u=String(o?.attributes.unit_of_measurement??""),g=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?i`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(f=>f.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:i`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return i`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):c} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:c}<span>${g||"Weiter"}</span></button>`;if(e.kind==="clock"){let f=new Date(this._time);return i`<div class="studio-clock"><div class="clock-digits">${f.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${f.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return i`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let f=Number(r),m=e.min??0,y=e.max??100,D=$(f,m,y);return i`<div class="widget-content">${e.showTitle!==!1?i`<small>${g}</small>`:c}<div class="gauge" style=${"--gauge:"+D+"%"}><div class="widget-value">${r} ${u}</div></div><div class="gauge-range">${m} · ${y}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let f=this.cardConfig(e);return this.canEdit?i`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${g}</b><small>${f?String(f.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:f?i`<homestudio-studio-native .hass=${this.hass} .config=${f}></homestudio-studio-native>`:i`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?i`<div class="widget-content">${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:c}${e.showTitle!==!1?i`<small>${g}</small>`:c}<div class="widget-value">${r} ${u}</div></div>`:i`<div class="widget-content">${e.showTitle!==!1?i`<small>${g}</small>`:c}<span class="widget-text">${e.text??""}</span></div>`}dashboardSettings(e,o,r){let u=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & W\xE4rme","cube-outline"],["info","Infokarten","card-text-outline"],["controls","Bedienung","gesture-tap-button"]],g=this.singleDashboard?u:u.slice(0,2),f=g.some(([m])=>m===this._settingsCategory)?this._settingsCategory:"general";return i`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${g.map(([m,y,D])=>i`<button data-settings-category=${m} aria-pressed=${f===m} @click=${()=>{this._settingsCategory=m,this.requestUpdate()}}><ha-icon icon=${"mdi:"+D}></ha-icon><span>${y}</span></button>`)}
    </div>
    ${f==="general"?i`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${e.title} maxlength="120" @change=${m=>this.edit(y=>{y.pages.find(D=>D.id===e.id).title=m.target.value||"Seite"})}></label>
      <label>Ansicht in Home Assistant<select .value=${o.displayLayout??"tablet"} @change=${m=>this.edit(y=>y.displayLayout=m.target.value)}>${["tablet","desktop","phone","auto"].map(m=>i`<option value=${m} ?selected=${m===(o.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[m]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${o.kiosk===!0} @change=${m=>this.edit(y=>y.kiosk=m.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:this.singleDashboard?i`${l(this,e,f)}${f==="model"&&r?i`
        <button class="model-link" @click=${()=>{this._selected=r.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${n(this,r,this._catalog[r.planId==="site"?"main":r.planId]?.settings)}`:c}`:this.navigationSettings()}`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(r=>r.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let o=this.cameraElement(e),r=o?.currentView?.();if(!r||![r.theta,r.phi,r.radius,r.target?.x,r.target?.y,r.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let u=o.floorId??null;if(o.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===o.roomId)||e.floorId&&u!==e.floorId||!e.floorId&&u&&o.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:r,start_floor:u}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return i`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let o=(d,b,E)=>i`<label>${d}<input .value=${b} @change=${q=>E(q.target.value)}></label>`,r=(d,b,E,q)=>i`<label>${d}<select .value=${b} @change=${H=>q(H.target.value)}>${E.map(([H,G])=>i`<option value=${H} ?selected=${H===b}>${G}</option>`)}</select></label>`,u=d=>this.editWidget(e.id,d),g=be(e,this.device),f=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],m=e.view??{},y=e.appearance??{},D=d=>u({view:{...m,...d}}),K=d=>u({appearance:{...y,...d}}),W=(d,b,E)=>i`<label class="check"><input type="checkbox" .checked=${b} @change=${q=>E(q.target.checked)}>${d}</label>`,I=(d,b,E,q,H,G)=>i`<label>${d} · ${b}<input type="range" min=${E} max=${q} step=${H} .value=${String(b)} @change=${R=>G(Number(R.target.value))}></label>`;return i`<h3>${B(e.kind)}</h3>
      ${o("Titel",e.title,d=>u({title:d.slice(0,120)}))}
      ${e.kind==="text"?o("Text",e.text??"",d=>u({text:d.slice(0,2e3)})):c}
      ${W("Titel anzeigen",e.showTitle!==!1,d=>u({showTitle:d}))}
      ${e.kind==="sensor"?o("Icon (mdi:...)",e.icon??"",d=>u({icon:d.slice(0,100)})):c}
      ${e.kind==="gauge"?i`<div class="numbers">${o("Minimum",String(e.min??0),d=>{let b=Number(d);Number.isFinite(b)&&u({min:b})})}${o("Maximum",String(e.max??100),d=>{let b=Number(d);Number.isFinite(b)&&u({max:b})})}</div>`:c}
      ${e.kind==="entities"||e.kind==="chart"?i`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${d=>u({entities:d.target.value.split(/[\n,]+/).map(b=>b.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${d=>{let b=d.target.value;b&&u({entities:[...new Set([...e.entities??[],b])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(d=>i`<option value=${d}>${this.hass.states[d]?.attributes.friendly_name??d} · ${d}</option>`)}</select></label>`:c}
      ${e.kind==="ha-card"?i`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${d=>{try{u({cardConfig:F(d.target.value)}),this._error=""}catch(b){this._error=z(b)}}}></textarea></label><div class="add"><button @click=${()=>u({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(d=>d.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>u({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>u({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>u({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:c}
      ${e.kind==="settings"?i`${r("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(d=>d.kind==="building").map(d=>[d.id,d.title])],d=>u({targetWidgetId:d||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:c}
      ${e.kind==="navigation"?i`${o("Icon (mdi:...)",e.icon??"",d=>u({icon:d.slice(0,100)}))}${this.actionFields(this.widgetAction(e),d=>u({action:d,targetPageId:void 0}))}`:c}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?i`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${d=>u({entityId:d.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(d=>e.kind!=="weather"||d.startsWith("weather.")).sort().map(d=>i`<option value=${d}>${this.hass.states[d]?.attributes.friendly_name??d}</option>`)}</datalist>`:c}
      ${e.kind==="building"?i`${r("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(d=>d.id!=="main").map(d=>[d.id,d.name??d.id]),["site","Gesamtes Grundst\xFCck"]],d=>u({planId:d,floorId:void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
        ${f&&e.planId!=="site"?i`${r("Etage",e.floorId??"",[["","Alle Etagen"],...f.floors.map(d=>[d.id,d.name])],d=>u({floorId:d||void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${d=>u({roomIds:Array.from(d.target.selectedOptions,b=>b.value),view:{...m,start_view:null,start_floor:null}})}>${f.floors.filter(d=>!e.floorId||d.id===e.floorId).flatMap(d=>d.rooms.map(b=>i`<option value=${b.id} ?selected=${e.roomIds?.includes(b.id)}>${b.name} · ${d.name}</option>`))}</select></label>`:c}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${d=>u({showFurniture:d.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${W("Haus freistellen (Himmel und Raster ausblenden)",m.studio_transparent===!0,d=>{u({transparent:d?!0:e.transparent,view:{...m,studio_transparent:d}})})}
<label>Automatisch zur Startansicht zurück</label>
${r("Nach Inaktivit\xE4t",String(m.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],d=>D({idle_return:Number(d)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${m.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?i`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:i`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!m.start_view} @click=${()=>{D({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${r("Stil",m.theme??"neon",this.themeOptions(e),d=>D({theme:d}))}
      ${r("Stil beim Zoomen",m.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([d])=>d!=="auto"&&d!=="house")],d=>D({zoom_style:d}))}
      ${r("W\xE4rmedarstellung",m.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],d=>D({thermal_mode:d}))}
      ${r("Qualit\xE4t",m.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],d=>D({quality:d}))}
      ${r("W\xE4nde",m.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],d=>D({walls:d}))}
      ${r("Etagenansicht",m.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],d=>D({floor_stack:d}))}
      ${r("Ger\xE4tesymbole",m.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],d=>D({markers:d}))}
      ${r("Raumwerte",m.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],d=>D({heatmap:d}))}
      ${r("Wetterentit\xE4t",m.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(d=>d.startsWith("weather.")).map(d=>[d,d])],d=>D({weather_entity:d}))}
      <label>Akzentfarbe<input type="color" .value=${m.accent??"#37e0ff"} @change=${d=>D({accent:d.target.value})}></label>
      ${O.filter(([d])=>d!=="roof_fade").map(([d,b,E])=>W(b,typeof m[d]=="boolean"?!!m[d]:E,q=>D({[d]:q})))}
      </details>${n(this,e,f?.settings)}
      `:c}
      ${this.singleDashboard?c:i`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${d=>u({transparent:d.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${y.background??"#182535"} @change=${d=>K({background:d.target.value})}></label><label>Schriftfarbe<input type="color" .value=${y.color??"#e4eefb"} @change=${d=>K({color:d.target.value})}></label></div>
      ${I("Ecken",y.radius??20,0,40,1,d=>K({radius:d}))}
      ${I("Schriftfaktor",y.fontScale??1,.5,2.5,.1,d=>K({fontScale:d}))}
      ${I("Hintergrund-Deckkraft",y.opacity??.85,0,1,.05,d=>K({opacity:d}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(d=>i`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[d]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(g[d]*10)/10)} @change=${b=>{let E=b.target.valueAsNumber;Number.isFinite(E)&&this.position(e.id,{...g,[d]:E})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?i`<button @click=${()=>{let d={...e.responsive};delete d[this.device],u({responsive:d})}}>Desktop-Position übernehmen</button>`:c}
      <div class="add"><button @click=${()=>this.position(e.id,{...g,x:(100-g.width)/2,y:(100-g.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let d=A(),b=this.page.id,E=JSON.parse(JSON.stringify(e));if(E.id=d,E.bounds=se({...E.bounds,x:E.bounds.x+2,y:E.bounds.y+2}),E.responsive)for(let q of Object.keys(E.responsive)){let H=E.responsive[q];H&&(E.responsive[q]=se({...H,x:H.x+2,y:H.y+2}))}this.edit(q=>q.pages.find(H=>H.id===b)?.widgets.push(E)),this._selected=d}}>Duplizieren</button><button @click=${()=>{let d=this.page.id;this.edit(b=>{let E=b.pages.find(H=>H.id===d).widgets,q=E.findIndex(H=>H.id===e.id);E.push(...E.splice(q,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let d=this.page.id;this.edit(b=>{let E=b.pages.find(q=>q.id===d);E.widgets=E.widgets.filter(q=>q.id!==e.id),E.chrome&&e.kind==="weather"&&(E.chrome.showWeather=!1),E.chrome&&e.kind==="clock"&&(E.chrome.showClock=E.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,o=this.page;if(!e||!o)return i`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let r=this.canEdit,u=this.singleDashboard||!r&&this.hsUseOverview(o),g=!u,f=o.widgets.find(I=>I.kind==="building"),m=Ge(e),y=this.singleDashboard?{...m,items:(e.navigation?.items??[]).filter(I=>I.action.kind!=="page"||I.action.pageId===o.id)}:m,D=this.frameSize,K=this._frameScale,W=this.editing?`width:${D.width*K}px;height:${D.height*K}px;--frame-width:${D.width}px;--frame-height:${D.height}px;--frame-scale:${K}`:"";return i`<div class="root ${r?"editing":""}" style=${Oe(this.hsColor)}>
      ${this.editing?i`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?i`<select aria-label="Vorschauformat" .value=${this._device} @change=${I=>this._device=I.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:c}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:c}
      ${this._error?i`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:c}
      ${r?i`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(I=>i`<button class=${I===this._device?"active":""} @click=${()=>this._device=I}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[I]}</button>`)}</div>`:c}
      <main>
        <div class="workspace ${this.editing?r?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${W}>
          <div class="display-frame ${this.editing?this.device:""} ${g?"free-view":""}">
            ${g?this.hsFreeHeader(o):c}
            <div class="display-body nav-${y.position}">
          <div class="canvas ${g&&this.hsAutoStack(o)&&!r?"stacked":""} ${g&&r&&this._grid?"grid-on":""}" @pointerdown=${()=>{g&&r&&(this._selected="",this._inspectorTab="cards")}}>
            ${u?i`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${o} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:P(o.widgets,I=>I.id,I=>{let d=be(I,this.device);return i`<article class=${"widget widget-"+I.kind+" "+(I.transparent?"transparent ":"")+(r&&I.id===this._selected?"selected":"")} style=${`left:calc(${d.x}% + var(--hs-gap,0px));top:calc(${d.y}% + var(--hs-gap,0px));width:calc(${d.width}% - 2 * var(--hs-gap,0px));height:calc(${d.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${I.appearance?.background??"var(--hs-panel)"} ${Math.round((I.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${I.appearance?.color??"var(--hs-fg)"};--studio-radius:${I.appearance?.radius??20}px;--studio-font:${I.appearance?.fontScale??1}`} @pointerdown=${b=>{r&&(b.stopPropagation(),this._selected=I.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(I)}
              ${r?i`<button class="drag" aria-label="Element verschieben" @pointerdown=${b=>this.begin(b,I,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${I.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${b=>this.begin(b,I,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:c}
            </article>`})}
            ${r&&!o.widgets.length?i`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:c}
          </div>
          ${this.renderNavigation(y)}
          </div>
          </div>
          </div>
        </div>
        ${r?i`<div class="side-grip" @pointerdown=${I=>this.resizeSide(I)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([I,d])=>i`<button class=${this._inspectorTab===I?"active":""} @click=${()=>this._inspectorTab=I}>${d}</button>`)}</div>${this._inspectorTab==="page"?this.dashboardSettings(o,e,f):this._inspectorTab==="cards"?i`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${v.filter(([I])=>!this.singleDashboard||["clock","weather"].includes(I)&&!o.widgets.some(d=>d.kind===I)).map(([I,d])=>i`<button @click=${()=>this.add(I)}><ha-icon icon=${"mdi:"+_[I]}></ha-icon><span>${d}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${o.widgets.map(I=>i`<button class="layer-row" @click=${()=>{this._selected=I.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+_[I.kind]}></ha-icon>${I.title}</button>`)} `:this.inspector()}</aside>`:c}
      </main>
    </div>`}static styles=x`
    :host{display:block;height:100%;min-height:0;color:var(--primary-text-color,#e4eefb);font:inherit}
    *{box-sizing:border-box} .root{height:100%;min-height:0;display:flex;flex-direction:column;background:#101827;color:#e4eefb}
    header,.toolbar,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#162235;border-bottom:1px solid #35445a}
    header a{color:#65deef;font-size:13px}.spacer{flex:1}
    button,select,input,textarea{font:inherit;border:1px solid #43556d;background:#1a293d;color:#eef6ff;border-radius:7px;padding:7px 9px;min-width:0}
    button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.primary,.active{background:#37dfff;color:#102334;border-color:#37dfff}.danger{color:#ff9797}
    main{display:flex;flex:1;min-height:0;min-width:0;overflow:hidden}.workspace{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:auto;background:#0b111c}
    .canvas{position:relative;width:100%;height:100%;min-height:0;overflow:hidden;flex:1}
    .design{padding:10px}.design .canvas{flex:none;outline:1px solid #40516a;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:20px 20px}
    .design .desktop{width:100%;height:auto;aspect-ratio:16/9;max-height:100%}.design .tablet{width:100%;height:auto;aspect-ratio:16/10;max-height:100%}.design .phone{height:100%;width:auto;aspect-ratio:9/16;max-width:100%}
    .widget{position:absolute;overflow:hidden;border:1px solid #506079;border-radius:var(--studio-radius,12px);background:#202d40d9;background:var(--studio-bg,#202d40);background:var(--studio-card-color,#202d40d9);color:var(--studio-fg,#e4eefb);display:flex;align-items:stretch;justify-content:stretch;min-width:0}
    .widget.transparent{background:transparent;border-color:transparent;border-radius:0}.editing .widget{outline:1px dashed #5e7087}.editing .selected{outline:2px solid #37dfff;z-index:2}
    .widget-content,.building-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;padding:8px;overflow:hidden}
    .widget-value{font-size:calc(clamp(16px,2.4vw,36px) * var(--studio-font,1));font-weight:650;line-height:1.15;overflow-wrap:anywhere}.widget-text{white-space:pre-wrap;overflow-wrap:anywhere}.building-placeholder ha-icon{--mdc-icon-size:58px;color:#37dfff}.building-placeholder{background:linear-gradient(150deg,#1b3045,#112133);color:#aac9df}
    .nav-widget{width:100%;height:100%;background:#213b50;border:0;border-radius:inherit;color:#dcf7ff;font-weight:600}.nav-widget:disabled{opacity:1}.drag,.resize{position:absolute;z-index:4;touch-action:none;user-select:none;opacity:.85;font-size:12px}.drag{top:0;left:0;cursor:grab;max-width:90%;overflow:hidden;white-space:nowrap;padding:3px 7px}.resize{bottom:0;right:0;cursor:nwse-resize;padding:3px 5px}
    aside{width:300px;max-width:40%;overflow:auto;background:#152034;border-left:1px solid #40516a;padding:14px;display:flex;flex-direction:column;gap:10px}aside h3{font-size:15px;margin:6px 0;color:#83d9ec}label{display:flex;flex-direction:column;gap:4px;font-size:13px}label.check{flex-direction:row;align-items:center}.numbers,.add{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}input[type=color]{height:32px;width:100%}hr{width:100%;border:0;border-top:1px solid #40516a}.muted{color:#9aaec5}.error{padding:10px;background:#572b35}.empty,.empty-canvas{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center}.empty-canvas{position:absolute;inset:0}.empty{height:100%}nav{width:100%;justify-content:center;border-top:1px solid #35445a;border-bottom:0}
    .widget-content small,.widget-content span{font-size:calc(13px * var(--studio-font,1))}.weather-main{display:flex;align-items:center;gap:8px}.weather-main>ha-icon{--mdc-icon-size:clamp(26px,4vw,58px);color:#93d9fa}.weather-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.weather-meta span{display:flex;align-items:center;gap:3px}.weather-meta ha-icon{--mdc-icon-size:16px}.control-card{display:flex;flex-direction:column;gap:6px;overflow:auto;padding:8px;width:100%}.control-card button{padding:5px}.gauge{width:95%;border-radius:16px;background:linear-gradient(90deg,#1d8da5 var(--gauge),#ffffff16 var(--gauge));padding:10px 4px}.gauge-range{font-size:11px;opacity:.7}.widget-content>ha-icon{color:#7fdcf3}textarea{width:100%;resize:vertical;font-family:monospace;font-size:12px}aside{width:340px}
    .studio-brand{display:flex;align-items:center;gap:12px}.studio-brand>ha-icon{--mdc-icon-size:30px;color:#75dbe9}.studio-brand strong{display:block;font-size:17px;letter-spacing:-.3px}.studio-brand small{display:block;font-size:9px;letter-spacing:1.6px;color:#8296b2;margin-top:3px}
    .editing header{padding:13px 18px;background:linear-gradient(110deg,#18263a,#111b2b)}.toolbar{background:#121d2d;padding:10px 16px}.editing button{transition:background .15s,border-color .15s}.editing button:hover:not(:disabled){border-color:#72d4e4}.editing .active{background:#224d5c;color:#a8f4ff;border-color:#427f8c}.editing .primary{background:#8ce4ef;color:#143142;border-color:#8ce4ef;font-weight:650}
    .editing .design{padding:22px;background:radial-gradient(ellipse at 50% 20%,#26364d,#0b111c 75%)}.design .canvas{border-radius:14px;box-shadow:0 12px 40px #0008;background-image:none}.design .canvas.grid-on{background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:2% 2%}.editing aside{background:#111c2c;border:0;padding:16px;max-width:48%;gap:12px}.side-grip{width:7px;flex:none;cursor:col-resize;background:#30445b;touch-action:none}.side-grip:hover{background:#69cfe1}.inspector-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border:1px solid #293c53;border-radius:12px;background:#0c1625}.inspector-tabs button{font-size:12px;border-color:transparent;padding:9px 3px}.editing aside h3{margin:8px 0 0;color:#e4edf9;font-size:15px;letter-spacing:.1px}.editing aside label{color:#b4c7db}.editing aside input,.editing aside select,.editing aside textarea{border-color:#30445b;background:#17263a}.card-library{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.card-library button{display:flex;flex-direction:column;align-items:flex-start;gap:9px;text-align:left;position:relative;min-height:84px;padding:13px;background:linear-gradient(145deg,#21354b,#17263a);border:1px solid #314961;border-radius:12px}.card-library ha-icon,.layer-row ha-icon{color:#79d9e8;--mdc-icon-size:25px}.card-library small{position:absolute;right:9px;top:9px;color:#8da4bf}.layer-row{display:flex;align-items:center;gap:9px;text-align:left}.widget{box-shadow:0 3px 15px #0002}.widget.transparent{box-shadow:none}.editing .drag,.editing .resize{background:#1b3347;border-color:#467b8d;color:#d0f4fb}
     .studio-section{display:flex;flex-direction:column;gap:10px;border:1px solid #2e435a;border-radius:12px;padding:12px;background:#17263a70}.studio-section summary{cursor:pointer;font-size:14px;font-weight:650;color:#dcebf7;padding:2px 0}.studio-section[open]>summary{margin-bottom:10px}.studio-section>label,.studio-section>button,.studio-section>div,.studio-section>small{margin-top:5px}.studio-section>button{width:100%}.camera-state{display:flex;align-items:center;gap:8px;font-size:12px;color:#a6e9f2}.camera-state ha-icon{--mdc-icon-size:20px}.editing .selected:has(homestudio-studio-building){outline-offset:-2px} @media(max-width:700px){.editing main{flex-direction:column;overflow:auto}.editing aside{width:100%;max-width:none;min-height:250px;flex:none}.editing .workspace{min-height:300px}.design .phone{height:300px}.widget-value{font-size:clamp(15px,4vw,30px)}}

    /* HomeStudio dashboard: premium glass, local card sizing, no geometry migration. */
    .widget:not(.transparent):not(.widget-building){background:linear-gradient(145deg,#ffffff0b,#ffffff00 55%),var(--studio-card-color,#182535d9);border:1px solid #a6c2db26;box-shadow:0 6px 20px #0002,inset 0 1px 0 #ffffff0a;backdrop-filter:blur(14px)}
    .widget-clock,.widget-sensor,.widget-gauge,.widget-text{container-type:size}
    .studio-clock{width:100%;height:100%;padding:6px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;overflow:hidden;font-variant-numeric:tabular-nums}
    .clock-digits{font-size:calc(clamp(15px,min(24cqw,61cqh),110px) * var(--studio-font,1));letter-spacing:-.055em;font-weight:500;line-height:1;white-space:nowrap}.clock-date{font-size:calc(clamp(9px,5cqw,15px) * var(--studio-font,1));color:#aebdcb;white-space:nowrap;max-width:100%;text-overflow:ellipsis;overflow:hidden;text-transform:capitalize}
    @container(max-height:55px){.clock-date{display:none}.clock-digits{font-size:calc(clamp(15px,min(25cqw,78cqh),70px) * var(--studio-font,1))}}
    .widget-sensor .widget-content,.widget-text .widget-content,.widget-gauge .widget-content{padding:clamp(8px,5cqw,19px);align-items:flex-start;text-align:left;gap:6px}.widget-sensor .widget-value,.widget-gauge .widget-value{font-size:calc(clamp(13px,min(16cqw,35cqh),48px) * var(--studio-font,1));font-weight:550;letter-spacing:-.04em;font-variant-numeric:tabular-nums}.widget-content small{color:#b0c1d0;font-weight:550}.widget-content>ha-icon{color:#9bcada}
    .nav-widget{background:linear-gradient(145deg,#ffffff0e,#ffffff03);font-weight:550;border:1px solid #ffffff12}.nav-widget:hover:not(:disabled){background:#ffffff14}.root:not(.editing) nav{background:#121c29e8;border-color:#ffffff13;gap:6px;padding:8px}.root:not(.editing) nav button{border:0;background:transparent;color:#a9bdcf;border-radius:12px;padding:9px 16px}.root:not(.editing) nav button.active{background:#a6d9e51c;color:#d4f4fa}
    .widget-ha-card,.widget-entities,.widget-chart{--ha-card-border-width:0px;--ha-card-background:transparent;--card-background-color:transparent}
    .widget-weather homestudio-studio-weather{flex:1;min-width:0}
    .root:not(.editing) .workspace{background:#101827}.root:not(.editing) .canvas{background-image:radial-gradient(ellipse at 30% 0%,#7890b00b,transparent 65%)}

    .hs-open-overview{position:absolute;top:12px;right:12px;z-index:12;min-height:40px;box-shadow:0 4px 18px #0002;background:#182835eb;border-color:#afdad433;border-radius:14px;padding:0 16px}
    .root button{border-radius:10px;transition:background .15s ease}
    .root :is(.active,.primary){background:#9fe2cf;color:#102d2a;border-color:#9fe2cf}
    .root button:focus-visible{outline:2px solid #a4ecda;outline-offset:2px}
    .root nav{background:#101b26;border-radius:14px;max-width:100%;overflow:auto;flex-wrap:nowrap}
    .root nav button{white-space:nowrap;min-height:40px}
    .root .control-card .add{gap:8px}
    .root .control-card button{min-height:40px}
    .root .control-card .add button.active{background:#214540;color:#a7efda;border-color:#427568}
    .root .control-card{gap:12px}
    .root .widget-settings{background:linear-gradient(135deg,#23374788,#19273688),var(--studio-card-color);border-radius:var(--studio-radius)}
    .root [hidden]{display:none!important}

    /* Dashboard colours and spacing are shared with the interactive map. */
    .root{font:400 14px/1.4 var(--primary-font-family,system-ui,-apple-system,sans-serif);color-scheme:var(--hs-scheme);background:var(--hs-base);color:var(--hs-fg);font-variant-numeric:tabular-nums;container:dashboard / size}
    .root:not(.editing) .workspace{background:linear-gradient(135deg,var(--hs-base),var(--hs-canvas))}
    .root .canvas{isolation:isolate}
    .root .hs-top{flex:none;display:flex;flex-wrap:nowrap;gap:12px;background:var(--hs-base);height:74px;padding:0 24px;border-bottom:1px solid var(--hs-line);color:var(--hs-fg)}
    .hs-top svg,.hs-controls svg{width:20px;height:20px;flex:none}
    .hs-logo{display:grid;place-items:center;background:var(--hs-selected);color:var(--hs-accent);width:44px;height:44px;border:1px solid var(--hs-line);border-radius:15px;flex:none}
    .hs-logo svg{width:24px;height:24px}
    .hs-title{display:grid;flex:1;min-width:0}
    .hs-title small,.hs-caption{font-size:10px;letter-spacing:1.8px;font-weight:650;color:var(--hs-accent);text-transform:uppercase}
    .hs-title strong{font-size:20px;letter-spacing:-.6px;line-height:1.3;font-weight:600;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
    .root .hs-top button,.root .hs-controls button{color:var(--hs-soft);font-weight:500;gap:8px;display:flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;border-radius:12px;padding:0 10px;background:transparent;border:1px solid var(--hs-line)}
    .root .hs-top .hs-open-overview{position:static;background:var(--hs-selected);color:var(--hs-accent);box-shadow:none;padding:0 14px}
    .root .hs-top button:hover,.root .hs-controls button:hover{background:var(--hs-raised);color:var(--hs-fg);border-color:var(--hs-edge)}
    .root .hs-top button:focus-visible,.root button:focus-visible{outline-color:var(--hs-accent)}
    .root .display-frame.free-view .display-body{padding:8px 16px 12px;overflow:hidden}
    .free-view .canvas{--hs-gap:6px;overflow:visible}
    .root .free-view .widget{border-radius:var(--studio-radius);box-shadow:none}
    .root .free-view .widget:not(.transparent){border:1px solid var(--hs-line);background:var(--studio-card-color);backdrop-filter:none}
    .root .free-view .widget.transparent{background:transparent}
    .root .free-view .widget-building:has(homestudio-map){border:0}
    .free-view .widget-content small,.free-view .clock-date{color:var(--hs-soft)}
    .free-view .widget-content>ha-icon{color:var(--hs-accent)}
    .root .widget-settings,.root .widget-weather{container-type:size}
    .free-view .studio-clock{gap:8px;align-items:flex-start;padding:clamp(10px,8cqw,28px)}
    .free-view .clock-digits{font-size:calc(clamp(16px,min(21cqw,47cqh),78px) * var(--studio-font,1));font-weight:480;letter-spacing:-.055em}
    .free-view .clock-date{font-size:calc(clamp(11px,4.6cqw,16px) * var(--studio-font,1));text-transform:none}
    .root .hs-weather{display:block;width:100%;height:100%;border:0;padding:0;color:inherit;text-align:left;background:transparent}
    .hs-weather homestudio-studio-weather{pointer-events:none}
    .root .hs-weather:hover{background:var(--hs-raised)}
    .hs-controls{display:flex;flex-direction:column;justify-content:center;gap:clamp(5px,4cqh,16px);width:100%;height:100%;padding:clamp(8px,5cqw,24px)}
    .hs-caption{color:var(--hs-soft);display:flex;align-items:center;justify-content:space-between;max-height:44px;overflow-wrap:anywhere}
    .root .hs-caption button{border:0}
    .hs-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .root .hs-tiles button{padding:4px;gap:6px;min-width:0;min-height:clamp(40px,26cqh,74px);font-size:clamp(12px,4.55cqw,15px)}
    .root .hs-tiles [aria-pressed=true]{background:var(--hs-selected);color:var(--hs-accent);border-color:transparent}
    .root .hs-tiles button:hover{border-color:var(--hs-accent)}
    .editing .hs-controls{padding-top:18px}
    .editing .hs-controls .hs-caption{display:none}
    .editing .hs-controls button:disabled{opacity:1}
    .root .hs-tiles button span{overflow:hidden;text-overflow:ellipsis}
    .root .free-view nav{border:1px solid var(--hs-line);background:var(--hs-panel);padding:4px;gap:4px;flex:none}
    .root .free-view nav button{color:var(--hs-soft)}
    .root .free-view nav button.active{background:var(--hs-selected);color:var(--hs-accent)}
    .root .free-view .control-card{scrollbar-width:thin;color:var(--hs-fg);background:var(--hs-panel)}
    .root .free-view .control-card button{background:var(--hs-raised);color:var(--hs-fg);border-color:var(--hs-line)}
    .root .free-view .control-card .add button.active{background:var(--hs-selected);color:var(--hs-accent);border-color:var(--hs-edge)}
    .root .hs-schemes{display:grid;gap:10px;background:var(--hs-panel);color:var(--hs-fg);border:1px solid var(--hs-edge);border-radius:16px;padding:14px}
    .root .hs-schemes h3{margin:0;color:var(--hs-fg)}
    .hs-schemes p{margin:0;font-size:12px;color:var(--hs-soft)}
    .hs-choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px}
    .root .hs-sample{display:grid;gap:6px;justify-items:center;background:transparent;border:1px solid var(--hs-line);padding:5px;font-size:12px;color:var(--hs-soft)}
    .root .hs-sample[aria-pressed=true]{background:var(--hs-selected);border-color:var(--hs-accent);color:var(--hs-accent)}
    .hs-paint{width:100%;height:32px;padding:8px;border-radius:7px;display:flex;align-items:center;gap:4px;border:1px solid #8883}
    .hs-paint i{display:block;width:12px;height:12px;border-radius:50%;background:currentColor}
    .hs-paint:after{content:"";width:44%;height:4px;background:currentColor;border-radius:6px;opacity:.55}
    .hs-custom{display:flex;align-items:center;flex-direction:row;gap:6px;font-size:12px}
    .hs-custom span{margin-left:auto;color:var(--hs-soft);font-family:ui-monospace,monospace}
    .hs-custom input[type=color]{padding:2px;width:48px;background:var(--hs-raised);border:1px solid var(--hs-line)}
    .editing .canvas .widget:not(.transparent):not(.widget-building){background:var(--studio-card-color);border-color:var(--hs-line)}
    .editing .canvas .building-placeholder{background:radial-gradient(ellipse at 50% 44%,var(--hs-glow),var(--hs-panel));color:var(--hs-soft)}
    .editing .building-placeholder ha-icon{color:var(--hs-accent)}
    .editing :is(header,.toolbar,aside){color:#e4eefb;color-scheme:dark}
    .editing .widget .clock-date{color:var(--hs-soft)}
    .root .hs-schemes .hs-custom{color:var(--hs-fg)}
    .root .hs-schemes button:focus-visible{outline:2px solid var(--hs-accent)}
    .hs-schemes button:hover{border-color:var(--hs-accent)}
    .root .hs-sample[aria-pressed=true] .hs-paint:after{content:"✓";margin-left:auto;height:auto;width:auto;background:none;opacity:1;font-weight:700}
    @container(min-height:225px){.root .hs-tiles button{flex-direction:column}}
    @container(max-height:176px){.hs-caption{display:none}.hs-controls{padding:5px}.root .hs-tiles button{min-height:clamp(25px,40cqh,52px)}}
    @container(max-width:198px){.hs-tiles svg{display:none}}
    @container(max-width:134px){.root .hs-tiles button svg{display:block}.hs-tiles button span{display:none}}
    @container(max-height:92px){.hs-tiles{grid-template-columns:repeat(4,1fr);gap:3px}.root .hs-tiles button{min-height:clamp(22px,74cqh,52px)}.hs-tiles button span{display:none}.root .hs-tiles button svg{display:block}}
    @container dashboard-frame (max-width:1000px){.root .hs-top{height:62px;padding:0 14px}.root .display-frame.free-view .display-body{padding:6px 8px 8px}.free-view .canvas{--hs-gap:4px}}
    @container dashboard-frame (max-width:760px){
      .root .hs-top{padding:0 10px;gap:7px;height:60px}
      .root .hs-top button{font-size:12px}.root .hs-top .hs-open-overview{padding:0 9px}
      .hs-title strong{font-size:16px}.hs-title small{font-size:9px}.hs-logo{width:34px;height:34px;border-radius:12px}.hs-logo svg{width:18px}
      .root .free-view .canvas.stacked{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto minmax(0,1fr) auto;gap:7px}
      .root .stacked .widget{position:relative;inset:auto!important;transform:none!important;height:auto!important;width:auto!important;min-height:0}
      .stacked .widget:is(.widget-clock,.widget-weather){height:clamp(70px,12cqh,110px)!important;grid-row:1}
      .root .stacked .widget:is(.widget-clock,.widget-weather){height:clamp(70px,12cqh,110px)!important}
      .stacked .widget-building{grid-row:2;grid-column:1/-1}
      .stacked .widget-settings{grid-row:3;grid-column:1/-1}
      .root .stacked .widget-settings{height:68px!important}
      .root .stacked .hs-tiles button{flex-direction:column;gap:3px;font-size:11px}
      .root .stacked .hs-tiles button span{display:block}
    }
    @container dashboard-frame (max-height:480px){
      .root .hs-top{height:48px;padding-inline:10px}.root .hs-top button{min-height:38px}
      .root .display-frame.free-view .display-body{padding:2px 6px}.root .free-view .canvas.stacked{display:grid;grid-template-columns:clamp(118px,23%,202px) minmax(0,1fr);grid-template-rows:1fr 1fr 1.5fr;gap:6px}
      .root .stacked .widget:is(.widget-clock,.widget-weather,.widget-settings){height:auto!important;grid-column:1;grid-row:auto}
      .root .stacked .widget-building{grid-column:2;grid-row:1/-1}.root .stacked .hs-tiles button span{display:none}.root .stacked .hs-tiles button svg{display:block}
    }
    .root aside > *{flex-shrink:0;min-width:0}
    .settings-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;position:sticky;top:0;z-index:2;background:#111d2e;padding:5px;border:1px solid #2e435a;border-radius:12px}
    .settings-categories button{display:flex;align-items:center;justify-content:flex-start;gap:7px;min-width:0;padding:9px 6px;font-size:12px;text-align:left;background:transparent;border:1px solid transparent}
    .settings-categories button[aria-pressed=true]{background:#253e52;border-color:#82c9d8;color:#e3f7ff}
    .settings-categories ha-icon{--mdc-icon-size:18px;flex:none}
    .settings-categories span{overflow-wrap:anywhere}
    .prefs .nav-settings{border:0;padding:0;background:transparent}
    .prefs .nav-settings>h3{display:none}
    .settings-subgroup{display:grid;gap:10px;border-top:1px solid #2e435a;padding-top:12px}
    .settings-subgroup h4{font-size:13px;margin:0;color:#dcebf7}
    .prefs .setting-range{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px 8px}
    .setting-range input[type=range]{grid-column:1/-1;accent-color:#83d9ec;margin:0}
    .range-value{display:flex;align-items:center;gap:4px;color:#b5c7d9;white-space:nowrap;font-size:12px}
    .range-value input[type=number]{width:60px;padding:5px;text-align:right}
    .root aside .prefs{display:block;min-width:0}
    .prefs :is(label,summary,select,button,input){min-width:0;max-width:100%}
    .prefs > :not(summary),.prefs .dock-item > :not(summary),.roof-range>label{margin-top:10px}
    .prefs > button,.prefs > select,.prefs input[type=range]{width:100%}
    .prefs .dock-item,.roof-range{padding:9px;border-radius:10px;background:#0f1a2b}
    .dock-item summary{overflow-wrap:anywhere}
    .dock-item summary svg{width:18px;height:18px;vertical-align:middle;margin-right:6px}
    .prefs .button-order{display:flex;flex-wrap:wrap;gap:6px}
    .prefs .fade-strip{height:8px;border-radius:8px;background:linear-gradient(90deg,#83d9ec var(--start),#354862 var(--end))}
    .prefs small{display:block;line-height:1.45}
    .prefs [role=status]:empty{display:none}
    .root aside .model-link{padding:12px;text-align:left;white-space:normal}
    @container dashboard-frame (max-width:360px){.hs-logo,.hs-open-overview svg{display:none}}

    /* All physical controls are inside the same frame in edit, preview and live mode. */
    .display-frame{display:flex;flex-direction:column;min-height:0;min-width:0;width:100%;height:100%;overflow:hidden;background:linear-gradient(150deg,var(--hs-base),var(--hs-canvas));container:dashboard-frame / size}
    .display-body{position:relative;display:flex;flex:1;min-height:0;min-width:0;gap:10px;overflow:hidden;align-items:stretch}
    .display-body.nav-top,.display-body.nav-bottom{flex-direction:column}
    .display-body.nav-left,.display-body.nav-right{flex-direction:row}
    .display-body.nav-top nav,.display-body.nav-left nav{order:-1}
    .root .display-body .canvas{flex:1;width:auto;height:auto;min-width:0;min-height:0;overflow:hidden;outline:none;border-radius:0;box-shadow:none}
    .root .display-frame.free-view .display-body{padding:8px 16px 12px}
    .display-frame .hs-top{height:64px;gap:12px}
    .root .display-frame .hs-title strong{font-size:clamp(18px,2.5cqw,26px);font-weight:550;letter-spacing:-.035em}
    .root .display-frame .hs-top .hs-open-overview{border-color:transparent;font-size:13px;color:var(--hs-accent)}
    .root .display-frame .hs-top button:disabled{opacity:1;cursor:default}
    .root .display-frame nav.dashboard-nav{display:flex;justify-content:safe center;align-items:stretch;flex:none;gap:4px;padding:4px;max-width:100%;width:auto;border:1px solid var(--hs-line);background:var(--hs-panel);border-radius:15px}
    .root .display-frame nav.dashboard-nav button{display:flex;align-items:center;justify-content:center;gap:8px;flex:none;min-height:44px;max-width:190px;padding:8px 16px;border:0;background:transparent;color:var(--hs-soft);font-weight:550;white-space:nowrap}
    .root .display-frame nav.dashboard-nav button span{overflow:hidden;text-overflow:ellipsis}
    .root .display-frame nav.dashboard-nav button.active{background:var(--hs-selected);color:var(--hs-accent)}
    .root .display-frame nav.dashboard-nav button:disabled{opacity:1;cursor:default}
    .root .display-frame nav.dashboard-nav ha-icon,.nav-widget ha-icon{--mdc-icon-size:20px}
    .nav-left .dashboard-nav,.nav-right .dashboard-nav{flex-direction:column;max-height:100%;overflow-y:auto;max-width:26%!important}
    .root .nav-left nav.dashboard-nav button,.root .nav-right nav.dashboard-nav button{justify-content:flex-start;max-width:100%;min-height:48px}
    .nav-widget{display:flex;align-items:center;justify-content:center;gap:8px;color:var(--hs-fg);background:var(--hs-selected);border-color:var(--hs-line)}
    .nav-widget[aria-pressed="true"]{background:var(--hs-accent);color:var(--hs-mark)}
    .nav-widget span{overflow:hidden;text-overflow:ellipsis}
    .root .workspace:is(.design,.preview-mode){container-type:size;padding:14px;justify-content:center;align-items:center}
    .frame-scaler{position:relative;flex:1;width:100%;height:100%;min-width:0;min-height:0}
    .workspace:is(.design,.preview-mode) .frame-scaler{flex:none}
    .workspace:is(.design,.preview-mode) .frame-scaler .display-frame{position:absolute;top:0;left:0;width:var(--frame-width);height:var(--frame-height);max-width:none;max-height:none;transform:scale(var(--frame-scale));transform-origin:top left;border-radius:14px;outline:1px solid #40516a;box-shadow:0 12px 40px #0008}
    .editing .display-frame .hs-controls{padding:clamp(8px,5cqw,24px)}
    .editing .display-frame .hs-controls .hs-caption{display:flex}
    .editing .display-frame .hs-weather:disabled{opacity:1}
    .nav-item{border:1px solid #30445b;border-radius:9px;padding:8px;margin-top:6px}
    .nav-item summary{color:#dcebf7;cursor:pointer;font-weight:550;padding:3px}
    .nav-item label{margin-top:7px}
    .nav-item-actions{display:flex;gap:5px;margin-top:8px}
    .nav-item-actions button:last-child{margin-left:auto}
    @container dashboard-frame (max-width:760px){
      .root .display-frame.free-view .display-body{padding:5px 7px 7px;gap:6px}
      .root .display-frame nav.dashboard-nav button{padding:7px 10px;min-height:44px;font-size:12px}
      .root .display-frame .hs-top{height:52px;padding:0 12px}
    }
    @container dashboard-frame (max-width:460px){
      .root .display-frame .hs-top .hs-open-overview span{display:none}
      .root .nav-left nav.dashboard-nav button,.root .nav-right nav.dashboard-nav button{flex-direction:column;justify-content:center;align-items:center;min-height:44px;gap:2px;white-space:normal;text-align:center}
      .root .nav-left nav.dashboard-nav button span,.root .nav-right nav.dashboard-nav button span{font-size:11px;overflow-wrap:anywhere}
    }

  `}customElements.get(a+"-dashboard-editor")||customElements.define(a+"-dashboard-editor",h);class p extends h{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(a+"-dashboard-panel")||customElements.define(a+"-dashboard-panel",p);class M extends h{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(a+"-dashboard-card")||customElements.define(a+"-dashboard-card",M)}function Ue(s,i){let x=(i.angle+(s.rotation??0))*Math.PI/180,c=s.diameter/2+.1;return{x:s.x+Math.sin(x)*c,z:s.z+Math.cos(x)*c,y:s.y+s.height*i.height/100+(s.kind==="solar_thermal"?Math.cos(i.angle*Math.PI/180)*c*Math.tan((s.pitch??0)*Math.PI/180):0),port:s.id+":"+i.id}}function Ze(s,i){if(!s.length)return null;let x=s.slice(1).map((P,C)=>Math.hypot(P.x-s[C].x,P.y-s[C].y,P.z-s[C].z)),c=Math.min(1,Math.max(0,Number.isFinite(i)?i:0))*x.reduce((P,C)=>P+C,0);for(let P=0;P<x.length;P++){let C=x[P];if(C>1e-9&&c<=C+1e-9){let N=s[P],k=s[P+1],z=Math.min(1,c/C);return{x:N.x+(k.x-N.x)*z,y:N.y+(k.y-N.y)*z,z:N.z+(k.z-N.z)*z,dx:(k.x-N.x)/C,dy:(k.y-N.y)/C,dz:(k.z-N.z)/C}}c-=C}return{...s[s.length-1],dx:0,dy:1,dz:0}}var et=s=>JSON.stringify([s.plan,s.floor,s.tank,s.port]);function Xe(s,i){let x={ports:[],tanks:[],rooms:[],local:[]},c=[{id:"main",building:s,site:{on:!0,x:0,y:0,rot:0}},...i.filter(P=>P.site?.on&&P.building)];for(let P of c){if(!P.building||!P.site)continue;let C=P.site,N=C.rot*Math.PI/180,k=Math.cos(N),z=Math.sin(N),T=($,F)=>({x:$*k-F*z+C.x,z:$*z+F*k+C.y});for(let $ of P.building.floors){for(let A of $.rooms??[])x.rooms.push({plan:P.id,floor:$.id,name:A.name,points:A.points.map(([B,v])=>T(B,v))});let F=new Map;for(let A of $.thermal?.tanks??[]){let B={...T(A.x,A.z),plan:P.id,floor:$.id,floorName:$.name,tank:A.id,name:A.name,kind:A.kind??"storage",diameter:A.diameter,elevation:$.elevation,y:$.elevation+A.y,ports:[]};for(let v of A.ports??[]){let _={plan:P.id,floor:$.id,tank:A.id,port:v.id},O=Ue(A,v),L=O.y,w={...T(O.x,O.z),y:$.elevation+L},t={ref:_,key:et(_),point:w,role:v.role,name:v.name,tankName:A.name,floorName:$.name,height:v.height,angle:((v.angle+(A.rotation??0)-C.rot)%360+360)%360,localHeight:L};x.ports.push(t),B.ports.push(t),F.set(A.id+":"+v.id,w)}x.tanks.push(B)}for(let A of $.thermal?.pipes??[])x.local.push({role:A.role,points:A.points.map(B=>(B.port?F.get(B.port):void 0)??{...T(B.x,B.z),y:$.elevation+B.y})})}}return x}function Dt(s){let i,x=_e({...s,icon:c=>i(c)});i=Be({...s,weatherNames:x.weatherNames,hsHeatCatalog:Xe,hsPipeAt:Ze}),Ve({...s,...x,icon:i,prefix:"hs3d"})}export{Dt as registerDashboard};
