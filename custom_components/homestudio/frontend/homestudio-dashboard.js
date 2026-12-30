function le({LitElement:l,html:a,css:S,nothing:g,weatherEntity:z,icon:A}){var M={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function D(r){let f=r.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),u=f.length?Math.min(...f):0,w=f.length?Math.max(...f):1;return{min:u,span:Math.max(1,w-u)}}function F(r){return M[r]?.[0]??"weather-cloudy-alert"}function T(r){return/sunny|partlycloudy/.test(r??"")?"sun":/rain|lightning|hail/.test(r??"")?"rain":/snow/.test(r??"")?"snow":"cloud"}class y extends l{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let f of this._unsubs)Promise.resolve().then(()=>f()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let f=this.widget?.entityId||this.hass&&z(this.hass),u=this.hass?.connection,w=f&&this.hass?.states?.[f];if(!f||!u||!w){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(w.attributes?.supported_features??0),i=f+":"+e;if(i===this._key&&u===this._conn)return;this.stopForecasts(),this._conn=u,this._key=i,this._forecasts={};let n=this._generation;for(let[d,c]of[["daily",1],["hourly",2]])e&&!(e&c)||Promise.resolve().then(()=>u.subscribeMessage(p=>{if(n===this._generation&&this.isConnected){let h=p?.forecast??p?.event?.forecast;Array.isArray(h)&&(this._forecasts={...this._forecasts,[d]:h})}},{type:"weather/subscribe_forecast",entity_id:f,forecast_type:d})).then(p=>{if(n!==this._generation||!this.isConnected)return p();this._unsubs.push(p)}).catch(()=>{})}render(){let f=this.widget??{},u=f.entityId||this.hass&&z(this.hass),w=u&&this.hass?.states?.[u],e=w?.attributes??{},i=w?.state??"",n=this.hass?.language||"de",d=e.temperature_unit??"\xB0C",c=(v,o="\xB0")=>Number.isFinite(v)?Math.round(v)+o:"\u2013",p=v=>customElements.get("ha-icon")?a`<ha-icon class=${"wx-icon "+T(v)} icon=${"mdi:"+F(v)}></ha-icon>`:a`<span class="wx-icon symbol">${A(/rain|pour|hail|lightning/.test(v)?"rain":v==="sunny"?"sun":"cloud")}</span>`,h=(v,o)=>{let _=new Date(v);return Number.isFinite(_.getTime())?_.toLocaleString(n,o):"\u2013"},x=(this._forecasts.daily??[]).slice(0,5),k=(this._forecasts.hourly??[]).slice(0,6),O=D(x),R=Number.isFinite(e.temperature);return a`<section class="wx-card">${f.showTitle!==!1?a`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:g}<div class="current">${p(i)}<div class="reading"><strong>${R?c(e.temperature):"\u2013"}</strong><span>${M[i]?.[1]??"Keine Wetterdaten"} ${R&&d!=="\xB0C"?d:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?a`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:g}${Number.isFinite(e.wind_speed)?a`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:g}</div>
 ${k.length?a`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${k.map(v=>a`<div><span>${h(v.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${p(v.condition)}<b>${c(v.temperature)}</b></div>`)}</div></div>`:g}
 ${x.length?a`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${x.map(v=>{let o=v.temperature,_=v.templow,C=Number.isFinite(o)&&Number.isFinite(_),H=Math.min(_,o),N=Math.max(_,o),j=C?Math.max(0,Math.min(100,(H-O.min)/O.span*100)):0,oe=C?Math.max(0,Math.min(100-j,(N-H)/O.span*100)):0;return a`<div class="day"><span>${h(v.datetime,{weekday:"short"})}</span>${p(v.condition)}<b class="low">${c(_)}</b><div class="track">${C?a`<i style=${"left:"+j+"%;width:"+oe+"%"}></i>`:g}</div><b>${c(o)}</b></div>`})}</div>`:g}</section>`}static styles=S`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",y);var W=class extends l{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return a`<div class="native-host"></div>${this._error?a`<p>${this._error}</p>`:g}`}updated(){this.card&&(this.card.hass=this.hass);let r=JSON.stringify(this.config);r!==this.key&&(this.key=r,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let r=++this.generation;this._error="";let f=this.renderRoot.querySelector(".native-host");if(f){f.replaceChildren(),this.card=void 0;try{let u=window.loadCardHelpers;if(!u)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let w=await(await u()).createCardElement(this.config);if(r!==this.generation||!this.isConnected)return;this.card=w,w.hass=this.hass,f.append(w)}catch(u){r===this.generation&&(this._error=String(u.message??u))}}}static styles=S`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",W);function I(r,f,u){return u==="desktop"||u==="tablet"||u==="phone"?u:r==="auto"?f:r??"tablet"}function E(r,f,u){return Number.isFinite(r)&&u>f?Math.max(0,Math.min(100,(r-f)/(u-f)*100)):0}function L(r){let f=JSON.parse(r);if(!f||typeof f!="object"||Array.isArray(f)||typeof f.type!="string"||!f.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(f.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return f}var $=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],q=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],B={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},P=r=>$.find(([f])=>f===r)?.[1]??r,m=()=>"w_"+Math.random().toString(36).slice(2,12),t=r=>String(r?.message??r),s=r=>r.callWS({type:"homestudio/dashboard/get"}),b=class extends l{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let r=Math.floor(this.clientHeight);r>100&&(this._height=r)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return a`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let r=this.widget,f=this.renderRoot.querySelector("homestudio-card");if(!r||!f?.setConfig)return;let u={type:"custom:homestudio-card",plan:r.planId||"main",floor:r.floorId||void 0,rooms:r.roomIds?.length?r.roomIds:void 0,roof:r.showRoof!==!1,plain:r.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...r.view,idle_return:r.view?.idle_return??300,studio_start_floor:r.view?.start_floor??null,weather:r.view?.weather!==!1,studio_weather:!0},w=JSON.stringify(u);w!==this.key&&(f.setConfig(u),this.key=w)}static styles=S`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",b),{forecastRange:D,weatherNames:M,loadLayout:s,errorText:t,resolveProfile:I,gaugePercent:E,parseCardConfig:L,widgetId:m,widgetTitle:P,widgetKinds:$,widgetIcons:B,viewFlags:q}}var G={reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},ne={...G,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},Y=l=>({action:l,icon:l,label:G[l],visible:!0,showLabel:!1}),ee={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function te(l={},a=[]){let S=A=>a.some(M=>M.kind===A),g={headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:S("clock"),showDate:S("clock"),showWeather:S("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...l};for(let[A,[M,D,F]]of Object.entries(ee))g[A]=Number.isFinite(l[A])?Math.min(D,Math.max(M,l[A])):F;let z=(A,M)=>Array.isArray(A)?A.filter(D=>D&&Object.prototype.hasOwnProperty.call(G,D.action)).slice(0,12).map(D=>({...Y(D.action),...D,icon:Object.prototype.hasOwnProperty.call(ne,D.icon)?D.icon:D.action})):M.map(Y);return g.buttons=z(l.buttons,["reset","roof","furniture","heat","settings"]),g.cameraButtons=z(l.cameraButtons,["plus","minus","top","fit"]),g}function ce({LitElement:l,html:a,css:S,nothing:g,indexBuilding:z,weatherEntity:A,weatherNames:M,hsHeatCatalog:D,hsPipeAt:F}){if(customElements.get("homestudio-overview"))return;let T={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},y=m=>a`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${T[m]}></path>
    </svg>`,W=m=>String(m??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),I=(m,t)=>{let s=t&&m?.states?.[t];if(!s)return"";try{if(m.formatEntityState)return m.formatEntityState(s)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[s.state]??[s.state,s.attributes?.unit_of_measurement].filter(Boolean).join(" ")},E=(m,t)=>{let s=1/0,b=-1/0,r=1/0,f=-1/0;for(let i of m.rooms)for(let[n,d]of i.points)s=Math.min(s,n),b=Math.max(b,n),r=Math.min(r,d),f=Math.max(f,d);if(!Number.isFinite(s))return null;let u=(s+b)/2,w=(r+f)/2,e=(t?.rot??0)*Math.PI/180;return{x:u*Math.cos(e)-w*Math.sin(e)+(t?.x??0),z:u*Math.sin(e)+w*Math.cos(e)+(t?.y??0),y:m.elevation+m.height+1}};function L(m,t,s){let b=t.filter(u=>u&&Number.isFinite(u.x)&&Number.isFinite(u.z));if(!b.length)return[];let r=u=>F(b,u),f=m.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[m.role]||"Leitung";return[{...s,...r(.5),name:f,entity:m.entity},...(m.attachments??[]).map(u=>({...s,...r(Number.isFinite(u.position)?u.position:.5),entity:u.entity,name:u.name||u.kind||"Sensor",where:[f,s.where].join(" \xB7 ")}))]}function $(m,t){if(!m?.data.building)return[];let{data:s,watch:b}=m,r=b.all(s),f=[],u=m.roomsLocked||!!m._config.floor,w=m.isSite&&!u,e=w?s.plans.filter(i=>i.id==="main"||i.site?.on):[s.plans.find(i=>i.id===s.planId)??{id:s.planId}];for(let i of e){let n=w?r.get(i.id):m.hsShownPlan();if(!n)continue;let d=n.floors.filter(v=>(!m._config.floor||v.id===m._config.floor)&&v.rooms.some(o=>m.allowed(o.id)&&o.points.length>=3));if(!d.length)continue;let c=w?i.id:null,p=m.isSite&&u?"Grundst\xFCck":i.name||"Mein Zuhause",h={planId:c,planName:p},x=z(t,{...n,floors:d}).filter(v=>!m.roomsLocked||v.roomId&&m.allowed(v.roomId)),k=x.filter(v=>v.kind==="room"),O=v=>v===1?"1 Raum":v+" R\xE4ume",R=d.find(v=>v.elevation>=0)??d[0];f.push({...h,kind:"building",name:p,where:(d.length===1?"1 Etage":d.length+" Etagen")+" \xB7 "+O(k.length),anchor:E(R,i.id==="main"?null:i.site)});for(let v of d){let o=[p,v.name].filter(Boolean).join(" \xB7 "),_=v.id;if(f.push({...h,floorId:_,kind:"floor",name:v.name||"Etage",where:p+" \xB7 "+O(k.filter(N=>N.floorId===_).length)}),m.roomsLocked)continue;let C={...h,floorId:_,kind:"heat",where:o},H=new Map(D({floors:[v]},[]).ports.map(N=>[N.ref.tank+":"+N.ref.port,{...N.point,y:N.localHeight}]));for(let N of v.thermal?.tanks??[])f.push({...C,name:N.name||"Speicher",x:N.x,z:N.z,y:(N.y??0)+(N.height??1.6)/2,entity:N.top||N.middle||N.bottom,refs:[N.top,N.middle,N.bottom].filter(Boolean)});for(let N of v.thermal?.pipes??[])f.push(...L(N,(N.points??[]).map(j=>H.get(j.port)??j),C))}for(let v of x)f.push({...h,...v,where:[p,v.where].filter(Boolean).join(" \xB7 ")})}if(w)for(let i of b.site(s)?.siteThermalPipes??[])f.push(...L(i,i.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return f}let q={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"},B=({planId:m,floorId:t})=>JSON.stringify([m,t]);class P extends l{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},expanded:{state:!0},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0,this.expanded=new Set}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(s=>s.isContentEditable||["textarea","select","input"].includes(s.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let s=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==s&&(this.pageKey=s,this.expanded=new Set,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let s=t.detail;if(s!==this.card||!s._config?.studio_overview)return;this.tapCard!==s&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=s,s.addEventListener("room-tap",this.tapRoom,!0));let b=[s,s.data.building,s.data.plans,s.watch.others,s._config.floor,s._config.rooms,this.hass?.entities];if((!this.modelKey||b.some((u,w)=>u!==this.modelKey[w]))&&(this.modelKey=b,this.targets=$(s,this.hass),this.selection&&(this.selection=this.targets.find(u=>u.planId===this.selection.planId&&u.kind===this.selection.kind&&u.floorId===this.selection.floorId&&u.roomId===this.selection.roomId&&u.name===this.selection.name&&u.entity===this.selection.entity)??null),s.hsPlan&&!this.targets.some(u=>u.planId===s.hsPlan))){s.returnHome();return}let r=s.currentFloor(),f=JSON.stringify([s.hsPlan,r,s._roomId]);if(f!==this.scope){this.scope=f;let u=this.selection;if(s._roomId){let w=this.targets.find(e=>e.kind==="room"&&this.sceneRoom(e)===s._roomId&&(!r||this.sceneFloor(e)===r));w&&w!==u&&this.selectTarget(w)}else if(u?.kind==="room"||u?.floorId&&this.sceneFloor(u)!==r||s._floorId&&(!u||u.kind==="building")){let w=this.targets.find(e=>e.kind==="floor"&&(!s.hsPlan||e.planId===s.hsPlan)&&this.sceneFloor(e)===r);this.selectTarget(w??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let s=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!s){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===s)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=s,s.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let b=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(b){let f=()=>this.toggleAttribute("has-alerts",b.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(f),this.alertObserver.observe(b,{attributeFilter:["class"]}),f()}let r=0;this.frameObserver=new ResizeObserver(([f])=>{if(this.layoutPins(),!f.target.classList.contains("stage"))return;let{width:u,height:w}=f.contentRect;if(!u||!w)return;let e=u/w;r&&Math.abs(e/r-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===s&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&s.fit(0,!0)},160)),r=e}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&s.fit(0,!0),s.placeGround(),s.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let s=this.renderRoot.querySelector(".result[aria-current]");s?.offsetWidth&&s.scrollIntoView({block:"nearest",inline:"nearest"})}t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),this.layoutPins()}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t||!this.anchors?.length){this.pinBounds=null;return}let s=this.renderRoot.querySelector(".rack"),b=this.renderRoot.querySelector(".dock"),r=s.offsetTop,f=Array.from(t.children,u=>({button:u,width:u.offsetWidth}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:f,top:r,bottom:r+s.offsetHeight,dock:b?.offsetWidth?{left:b.offsetLeft,right:b.offsetLeft+b.offsetWidth,top:b.offsetTop,bottom:b.offsetTop+b.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds||!this.anchors?.length)return;let{width:s,height:b,buttons:r,top:f,bottom:u,dock:w}=this.pinBounds,e=[],i=t.controls.view.target.clone();for(let[n,{button:d,width:c}]of r.entries()){let p=this.anchors[n]?.anchor;if(!p){d.hidden=!0;continue}let h=i.set(p.x,p.y,p.z).project(t.camera),x=(h.x+1)*s/2,k=(1-h.y)*b/2,O=h.z>1||h.z<-1||x<c/2||x>s-c/2||k<f+46||k>u-26||w&&x+c/2>w.left-4&&x-c/2<w.right+4&&k+26>w.top&&k-46<w.bottom||e.some(R=>Math.abs(x-R.x)<(c+R.w)/2+8&&Math.abs(k-R.y)<48);if(d.hidden!==O&&(d.hidden=O),!O){e.push({x,y:k,w:c});let R="translate("+Math.round(x)+"px,"+Math.round(k)+"px) translate(-50%,-100%)";d.style.transform!==R&&(d.style.transform=R)}}};reset=()=>{this.seq++,this.selection=null,this.expanded=new Set,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let s=t.detail;if(!s?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===s.roomId)return;let b=this.targets.find(r=>r.kind==="room"&&this.sceneRoom(r)===s.roomId&&(!s.floorId||this.sceneFloor(r)===s.floorId));b&&(t.stopPropagation(),this.go(b))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let b=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(u=>u.id===t.floorId)?.rooms[0],r=t.planId+":"+t.floorId;return(this.card.hsShownPlan()?.floors??[]).find(u=>u.id===r||b&&u.rooms.some(w=>w.id===t.planId+":"+b.id))?.id??r}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let s=this.card.data.plans.find(r=>r.id===t.planId)?.site,b=(s?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(b)-t.z*Math.sin(b)+(s?.x??0),z:t.x*Math.sin(b)+t.z*Math.cos(b)+(s?.y??0)}}focusBuilding(t,s){let b=s.planId==="main"?"":s.planId+":",r=h=>b?h.startsWith(b):!h.includes(":"),f=t.controls.view.target.clone(),u=f.clone(),w=1/0,e=1/0,i=1/0,n=-1/0,d=-1/0,c=-1/0,p=this.sceneFloor(s);for(let h of t.floors)if(!p||h.floor.id===p){for(let x of h.floor.rooms)if(r(x.id))for(let[k,O]of x.points)w=Math.min(w,k),e=Math.min(e,O),n=Math.max(n,k),d=Math.max(d,O),i=Math.min(i,h.floor.elevation+h.ty),c=Math.max(c,h.floor.elevation+h.ty+h.floor.height)}if(!Number.isFinite(w))return t.fit(650,!0);f.set((w+n)/2,i+(c-i)*.45,(e+d)/2),u.set(n-w,c-i,d-e),t.controls.flyTo({target:f,radius:Math.max(4,t.distanceFor(u)*1.12)},650,!0),t.invalidate()}selectTarget(t){if(this.selection=t??null,!t)return;this.roofAuto=!0,this.group=["device","heat"].includes(t.kind)?t.kind:"building",this.query="";let s=new Set(this.expanded);s.add(B({planId:t.planId})),t.floorId&&s.add(B(t)),this.expanded=s}async go(t){if(!t||!this.card)return;let s=this.card,b=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),s.touch(),s.hsPlan=t.planId??null;let r=this.sceneFloor(t),f=this.sceneRoom(t),u=this.scenePoint(t);s._floorId=r??s._config.floor??null,s._roomId=t.kind==="room"?f:null,s.roomApplied=!0,s.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await s.updateComplete;let w=s.view3d();await w?.updateComplete;for(let e=0;e<65&&this.isConnected&&this.seq===b;e++){let i=w?.viewer;if(i&&(!r||i.floorMap.has(r))){if(t.world){let n=i.controls.view.target.clone().set(t.x,t.y,t.z);i.controls.flyTo({target:n,radius:10,phi:.58},650),i.invalidate()}else if(t.kind==="device"||t.kind==="heat")i.focus(r,u.x,u.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let n=i.floorMap.get(r)?.floor.rooms.find(c=>c.id===f),d=n?Math.max(...n.points.map(([c,p])=>Math.hypot(c-u.x,p-u.z))):3;i.focus(r,u.x,u.z,.35,null,{radius:Math.max(4.6,d*2.1),phi:.4})}else s.isSite&&t.planId&&(t.kind==="building"||t.kind==="floor")?this.focusBuilding(i,t):i.fit(650,!0);return}await new Promise(n=>setTimeout(n,80))}this.seq===b&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let s=this.viewer;if(!s)return;this.card.touch();let b=s.controls.view;if(t==="fit"){s.fit(550,!0);return}t==="top"?s.controls.flyTo({phi:b.phi<.2?.88:.06},450,!0):s.controls.flyTo({radius:Math.min(s.controls.maxRadius,Math.max(1,b.radius*(t==="plus"?.75:1.33)))},300,!0),s.invalidate()}button(t,s,b){return a`<button
        class="tool"
        aria-label=${s}
        title=${s}
        @click=${b}
      >
        ${y(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(u=>u.kind==="weather"),s=this.hass?.states?.[t?.entityId||A(this.hass)],b=s?.attributes?.temperature,r=s?.state,f=/rain|pour|hail|lightning/.test(r)?"rain":r==="sunny"?"sun":"cloud";return a`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${y(f)}<b
          >${Number.isFinite(b)?Math.round(b)+(s.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${M[r]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,s=this.targets.filter(r=>!t||r.planId===t),b=W(this.query).trim().split(/\s+/).filter(Boolean);return b.length?this.targets.filter(r=>{let f=r.refs??[r.entity],u=W([r.name,...f,...f.map(w=>this.hass?.states?.[w]?.attributes?.friendly_name),r.where,r.kind==="room"?"R\xE4ume":r.kind==="floor"?"Etage":q[r.kind]].join(" "));return b.every(w=>u.includes(w))}).sort((r,f)=>Number(W(f.name).startsWith(b[0]))-Number(W(r.name).startsWith(b[0]))):this.group==="building"?this.targets.filter(r=>r.kind==="building"):s.filter(r=>r.kind===this.group)}row(t,s=!1){let b=I(this.hass,t.entity);return a`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":g}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${y(t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!s||t.kind==="building"?a`<small>${t.where}</small>`:g}
        </span>
        ${b?a`<span class="value">${b}</span>`:s?g:y("next")}
      </button>`}branch(t){let s=B(t),b=this.expanded.has(s),r=b?this.targets.filter(u=>u.planId===t.planId&&(t.kind==="building"?u.kind==="floor":u.kind==="room"&&u.floorId===t.floorId)):[],f=()=>{let u=new Set(this.expanded);b?u.delete(s):u.add(s),this.expanded=u};return a`<li>
        <div class="branch">
          ${this.row(t,!0)}
          <button class="tool" data-expand=${t.kind} aria-expanded=${b}
            aria-label=${t.name+(b?" einklappen":" aufklappen")} @click=${f}>${y("next")}</button>
        </div>
        ${b?a`<ul>${r.map(u=>u.kind==="floor"?this.branch(u):a`<li>${this.row(u,!0)}</li>`)}</ul>`:g}
      </li>`}get activePlan(){return this.targets.find(t=>t.kind==="building"&&t.planId===(this.card?.hsPlan??null))}get floors(){return this.targets.filter(t=>t.kind==="floor"&&t.planId===(this.card?.hsPlan??null))}selectGroup(t){this.query="",this.group=t;let s=this.renderRoot.querySelector(".results");s&&(s.scrollTop=0)}sidebar(){let t=this.filters(),s=!!this.query.trim(),b=Object.keys(q).filter(f=>f==="building"||f==="energy"||this.targets.some(u=>u.kind===f)),r=s?"Treffer":this.group==="building"?"Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return a`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${y("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${f=>{this.query=f.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${f=>{f.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):a`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${b.map(f=>a`<button data-group=${f} aria-pressed=${!s&&this.group===f} @click=${()=>this.selectGroup(f)}>${y(f)}${q[f]}</button>`)}
        </div>
        <section class="results">
          ${!s&&this.group==="energy"?a`<div class="energyEmpty" role="status">${y("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:a`<h3 aria-live="polite">${r} <span>${t.length}</span></h3>
              ${t.length?!s&&this.group==="building"?a`<ul class="tree">${t.map(f=>this.branch(f))}</ul>`:t.map(f=>this.row(f)):a`<p>${this.card?.data?.error||(this.card?.data?.building?s?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?g:a`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${y("grid")}Freies Layout${y("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",s=this.effective,b=s.view??{},r=this.card?._config?.room_names??!0,f=[["room_names","Raumnamen",r],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],u=()=>this.popup="";return a`<div class="shade" @click=${u}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",u)}
          </div>
          ${t?a`<div class="prefs">
                    ${f.map(([w,e,i])=>a`<button role="switch" aria-checked=${w==="room_names"?r:b[w]??i} @click=${()=>this.change({view:{[w]:!(w==="room_names"?r:b[w]??i)}})}>${e}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${b.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:b.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let w={...this.hostPanel._overrides};delete w[this.widget.id],this.hostPanel._overrides=w,this.home()}}
                  >
                    ${y("reset")}Standard wiederherstellen
                  </button>`:a`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(w=>w.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let s=new Date(this.tick??Date.now()),b=t.showTitle||t.showGreeting,r=this.hostPanel.setKiosk&&![...t.buttons,...t.cameraButtons].some(u=>u.visible&&u.action==="expand"),f=t.showWeather||t.showDate||t.showClock||r;return!b&&!f?g:a`<header data-align=${t.headerAlign}>
        ${b?a`<div class="identity">
          <span class="logo">${y("home")}</span>
          <div>
            ${t.showGreeting?a`<span class="greeting">${t.greeting}</span>`:g}
            ${t.showTitle?a`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:g}
          </div>
        </div>`:g}
        ${f?a`<div class="context">
          ${t.showWeather?this.weather():g}
          ${t.showClock||t.showDate?a`<div class="clock">
            ${t.showClock?a`<b>${s.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:g}
            ${t.showDate?a`<span class="date">${s.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:g}
          </div>`:g}
          ${r?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk(!this.kiosk)):g}
        </div>`:g}
      </header>`}toolbar(t,s,b=!1){let r=(b?t.cameraButtons:t.buttons).filter(i=>i.visible&&(i.action!=="expand"||this.hostPanel.setKiosk));if(!r.length)return g;let f=s.view.thermal_mode==="focus",u={roof:!f&&s.showRoof!==!1,heat:f,furniture:s.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},w={reset:()=>this.home(),roof:()=>{this.roofAuto=!1,this.change({showRoof:!u.roof,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!u.furniture}),heat:()=>this.change({view:{thermal_mode:f?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk(!this.kiosk)},e=r.map(({action:i,label:n,icon:d,showLabel:c})=>{let p=i==="expand"&&this.kiosk,h=p?"Kiosk beenden":n,x=i==="roof"&&f;return a`<button data-action=${i} aria-label=${h} ?disabled=${x}
          title=${x?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":h}
          aria-pressed=${i in u?String(u[i]):g}
          @click=${w[i]??(()=>this.camera(i))}>
          ${y(p&&d==="expand"?"shrink":d)}
          ${c?a`<span>${h}</span>`:g}
        </button>`});return b?a`<div class="camera" ?hidden=${!!this.card?._roomId&&s.view.room_panel!==!1}>${e}</div>`:a`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${e}</footer>`}chromeStyle(t){let s="0 6px 22px #030b1933, 0 2px 5px #02061222",b=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",r=[1,3,5].map(w=>parseInt(b.slice(w,w+2),16)),f=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${r[0]*.299+r[1]*.587+r[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${f};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?s:"none"};--dock-shadow:${t.dockShadow?s:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${b};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=te(this.pageData.chrome,this.pageData.widgets),s=this.effective,b=s.view??{},r=this.selection,f=this.card?._roomId&&b.room_panel!==!1,u=this.autoCutaway,w=s.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(R=>R.kind==="building").length>1,e={...s,showRoof:b.roof_mode==="always"?!0:b.roof_mode==="hidden"||u?!1:s.showRoof,view:{studio_transparent:!0,surroundings:!1,...b,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,room_names:w?this.overrides?.[s.id]?.view?.room_names===!0:b.room_names!==!1,markers:w&&b.markers==null?"none":b.markers??"important"}},i=s.planId==="site",n=this.activePlan,d=this.floors.find(R=>this.sceneFloor(R)===this.card?.currentFloor()),c=i?"Grundst\xFCck":n?.name||"Mein Zuhause",p=i&&n?.planId?n:null,h=r&&(r.kind==="device"||r.kind==="heat"),x=this.targets.filter(R=>R.kind==="building"&&R.planId&&R.anchor);this.anchors=i&&!this.card?._roomId&&!this.card?._floorId&&!h&&x.length>1?x:[];let k=h&&!r.world&&this.viewer?.floorMap.get(this.sceneFloor(r));if(k){let R=this.scenePoint(r);this.anchors=[{...r,anchor:{x:R.x,y:(r.y??0)+k.floor.elevation+k.ty+.35,z:R.z},focus:!0}]}let O=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return a`<div class="shell ${f?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${O} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?a`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:g}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${e}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(R=>a`<button class=${R.focus||p?.planId===R.planId?"pin selected":"pin"} @click=${()=>this.go(R)}>${y(R.focus?"mark":"building")}<span>${R.name}</span></button>`)}
            </div>
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${y("search")}
              </button>
              <div class="crumbs" ?hidden=${!!f}>
                <button @click=${this.home} title="Zur Gesamtansicht">${y("home")}<span>${c}</span></button>
                ${p?a`${y("next")}<button @click=${()=>this.go(p)}>${p.name}</button>`:g}
                ${d&&(this.floors.length>1||r?.kind==="room")?a`${y("next")}<button @click=${()=>this.go(d)}>${d.name}</button>`:g}
              </div>
              ${this.toolbar(t,e,!0)}
            </div>
            <div class="rack">${this.toolbar(t,e)}</div>
            ${this.notice?a`<span class="notice" role="status">${this.notice}</span>`:g}
            ${h?a`<div class="focusDetail" role="status">
                    ${y(r.kind)}
                    <div class="info"><b>${r.name}</b><small>${r.where}</small></div>
                    <span class="reading"
                      >${(r.refs?.length?r.refs:[r.entity]).map(R=>I(this.hass,R)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>d?this.go(d):this.home())}
                  </div>`:g}
          </div>
        </main>
        ${this.popup?this.inspector():g}
      </div>`}static styles=S`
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
        border-right: 1px solid var(--line);
        background: var(--panel);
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
      .tree, .tree ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .tree ul {
        margin: 0 0 5px 14px;
        padding-left: 7px;
        border-left: 1px solid var(--line);
      }
      .branch { display: flex; align-items: center; }
      .branch .tool { color: var(--soft); }
      .branch [aria-expanded=true] svg { transform: rotate(90deg); }
      .tree > li { margin-bottom: 6px; }
      .tree .result {
        margin: 0;
        padding: 5px 6px;
        gap: 7px;
        border: 0;
        border-radius: 11px;
      }
      .tree .result[data-kind=building] { min-height: 60px; }
      .tree ul .result:not([aria-current]) { background: transparent; }
      .tree ul .glyph { width: 24px; height: 24px; background: transparent; }
      .tree ul .glyph svg { width: 17px; height: 17px; }
      .tree ul .info b { font-size: 14px; }
      .tree [data-kind=room] .glyph { color: var(--soft); }
      .tree [data-kind=room] .info b { font-weight: 450; }
      .tree button[aria-current=true] {
        background: var(--selected);
        box-shadow: inset 3px 0 var(--accent);
      }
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
      .tools { gap: 8px; flex: none; }
      .crumbs {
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
    `}return customElements.define("homestudio-overview",P),customElements.define("homestudio-map",class extends P{updated(m){super.updated(m),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),y}var Q={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function ke(l,a={}){let S=Math.max(0,Math.min(95,l.roof_fade_start??a.roof_fade_start??25)),g=l.roof_fade_range??a.roof_fade_range??30;return[S,Math.max(S+1,Math.min(100,S+g))]}function he(l,a,S){let g=(D,F)=>Object.entries(D).map(([T,y])=>l`<option value=${T} ?selected=${F===T}>${y}</option>`),z={left:"Links",center:"Mitte",right:"Rechts"};function A(D,F){let T=te(F.chrome,F.widgets),y=$=>D.edit(q=>{let B=q.pages.find(P=>P.id===F.id);B.chrome={...B.chrome,...$}}),W=($,q)=>l`<label class="check"><input type="checkbox" data-chrome=${$}
      .checked=${T[$]} @change=${B=>y({[$]:B.target.checked})}>${q}</label>`,I=($,q,B)=>l`<label>${q}<select data-chrome=${$}
      @change=${P=>y({[$]:P.target.value})}>${g(B,T[$])}</select></label>`,E=($,q,B="px")=>l`<label>${q} · ${T[$]} ${B}
      <input type="range" data-chrome=${$} min=${ee[$][0]} max=${ee[$][1]}
        .value=${String(T[$])} @input=${P=>y({[$]:P.target.valueAsNumber})}></label>`;function L($){let q=(P,m)=>y({[$]:T[$].map((t,s)=>s===P?{...t,...m}:t)}),B=(P,m)=>{let t=T[$].slice();t.splice(P+m,0,...t.splice(P,1)),y({[$]:t})};return l`
        ${T[$].map((P,m)=>l`<details class="dock-item">
          <summary>${S(P.icon)} ${P.label}${P.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${t=>{let s=t.target.value;q(m,{action:s,...P.label===G[P.action]?{label:G[s]}:{},...P.icon===P.action?{icon:s}:{}})}}>${g(G,P.action)}</select></label>
          <label>Symbol<select @change=${t=>q(m,{icon:t.target.value})}>${g(ne,P.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${P.label} @change=${t=>q(m,{label:t.target.value.trim()||G[P.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${P.visible} @change=${t=>q(m,{visible:t.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${P.showLabel} @change=${t=>q(m,{showLabel:t.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!m} @click=${()=>B(m,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${m===T[$].length-1} @click=${()=>B(m,1)}>↓</button>
            <button @click=${()=>y({[$]:T[$].filter((t,s)=>s!==m)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${$==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${T[$].length>=12} @change=${P=>{let m=P.target.value;m&&y({[$]:[...T[$],Y(m)]}),P.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${g(G,"")}</select>
        <button @click=${()=>y({[$]:void 0})}>Standardschaltflächen</button>`}return l`
      <details class="studio-section prefs"><summary>Navigation & Seitenleiste</summary>
        ${E("sidebarWidth","Breite")}
        ${D.navigationSettings()}
      </details>
      <details class="studio-section prefs"><summary>Kopfbereich</summary>
        ${I("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${W("showTitle","Titel anzeigen")}
        ${W("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${T.showGreeting?l`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${T.greeting} @change=${$=>y({greeting:$.target.value})}></label>`:a}
        ${I("headerAlign","Titelposition",z)}
        ${E("headerSize","Gr\xF6\xDFe","%")}${E("headerGap","Randabstand")}
        ${W("headerGlass","Glasfl\xE4che")}${E("headerOpacity","Deckkraft","%")}
        ${W("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${W("showWeather","Wetter anzeigen")}${W("showClock","Uhrzeit anzeigen")}${W("showDate","Datum anzeigen")}
        ${T.showWeather?l`<label>Wetterquelle<select @change=${$=>{let q=$.target.value;D.edit(B=>{let P=B.pages.find(t=>t.id===F.id),m=P.widgets.find(t=>t.kind==="weather");m?m.entityId=q:q&&P.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:q,bounds:{x:0,y:0,width:20,height:20}})})}}>${g({"":"Automatisch",...Object.fromEntries(Object.keys(D.hass.states).filter($=>$.startsWith("weather.")).map($=>[$,D.hass.states[$].attributes.friendly_name||$]))},F.widgets.find($=>$.kind==="weather")?.entityId||"")}</select></label>`:a}
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${I("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${I("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${I("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${E("dockSize","Symbolgr\xF6\xDFe")}${E("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${T.dockColor}
          @change=${$=>y({dockColor:$.target.value})}></label>
        ${E("dockOpacity","Deckkraft","%")}${E("dockBlur","Glasst\xE4rke")}${W("dockShadow","Schatten")}
        ${L("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${L("cameraButtons")}
      </details>
      <details class="studio-section prefs"><summary>Performance</summary>
        ${W("compactEffects","Glaseffekte reduzieren")}
      </details>`}function M(D,F,T){let y=F.view??{},W=y.roof_mode??(F.showRoof===!1?"hidden":y.roof_fade===!1?"always":"auto"),[I,E]=ke(y,T),L=Object.keys(Q).find(m=>Q[m][0]===I&&Q[m][1]===E-I)??"custom";function $(m,t={}){D.editWidget(F.id,{view:{...y,...m},...t})}function q(m,t){$({roof_mode:"auto",roof_fade:!0,roof_fade_start:m,roof_fade_range:t-m},{showRoof:!0})}function B(m,t){let s=D.cameraElement(F)?.viewer,b=Math.round(s?.roofZoomPercent?.()),r=t.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(b)||s.roomId||s.floorId&&s.floors.length>1){r.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(m?b>95:b<=I){r.textContent=m?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}r.textContent=(m?"Beginn":"Ende")+" bei "+b+" % \xFCbernommen.",m?q(b,b>=E?Math.min(100,b+30):E):q(I,b)}let P=(m,t,s,b,r,f,u,w)=>l`<label>${t} · ${s} ${u}
      <input type="range" data-roof=${m} min=${b} max=${r} step=${f} .value=${String(s)}
        @input=${e=>w(e.target.valueAsNumber)}></label>`;return l`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${m=>{let t=m.target.value;$({roof_mode:t,roof_fade:t==="auto"},{showRoof:t!=="hidden"})}}>${g({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},W)}</select></label>
      ${W==="manual"?l`<label class="check"><input type="checkbox" .checked=${F.showRoof!==!1}
        @change=${m=>$({},{showRoof:m.target.checked})}>Beim Öffnen sichtbar</label>`:a}
      ${W==="auto"?l`
        <label>Zeitpunkt<select data-roof="preset" @change=${m=>{let t=m.target.value;if(t==="custom"){m.target.closest("details").querySelector(".roof-range").open=!0;return}let[s,b]=Q[t];q(s,s+b)}}>${g({...Object.fromEntries(Object.keys(Q).map(m=>[m,m])),custom:"Benutzerdefiniert"},L)}</select></label>
        <div class="fade-strip" style=${"--start:"+I+"%;--end:"+E+"%"}></div>
        <small class="muted">${I} % bis ${E} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${m=>B(!0,m)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${m=>B(!1,m)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${P("roof_fade_start","Beginn",I,0,95,1,"%",m=>q(m,Math.min(100,Math.max(m+1,E))))}
        ${P("roof_fade_end","Ende",E,I+1,100,1,"%",m=>q(I,m))}
        </details>`:a}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${y.roof_animation!==!1}
        @change=${m=>$({roof_animation:m.target.checked})}>Übergang animieren</label>
      ${y.roof_animation===!1?a:l`
        ${P("roof_duration","Dauer",y.roof_duration??600,0,3e3,50,"ms",m=>$({roof_duration:m}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${m=>$({roof_fade_only:m.target.value==="fade"})}>
          ${g({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},y.roof_fade_only?"fade":"lift")}</select></label>
        ${y.roof_fade_only?a:P("roof_lift","Anhebung",y.roof_lift??2.2,0,6,.1,"m",m=>$({roof_lift:m}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let m={...y};for(let t of Object.keys(m))t.startsWith("roof_")&&delete m[t];D.editWidget(F.id,{view:m,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:A,roofFields:M}}var ie=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function ae(l){return typeof l=="string"&&/^#[0-9a-f]{6}$/i.test(l)?l.toLowerCase():null}function re(l){return[1,3,5].map(a=>parseInt(l.slice(a,a+2),16))}function K(l,a,S){let g=re(a);return"#"+re(l).map((z,A)=>Math.round(z+(g[A]-z)*S).toString(16).padStart(2,"0")).join("")}function pe(l){let a=ae(l)??ie[0][1],S=ie.find(E=>E[1]===a),[g,z,A]=re(a).map(E=>Math.pow((E/255+.055)/1.055,2.4)),M=.2126*g+.7152*z+.0722*A>.28,D=M?"#ffffff":"#06070a",F=M?"#1e2024":"#f6f8fa",T=S?a:K(a,D,M?.58:.56),y=S?.[2]??K(a,M?"#08080a":"#ffffff",M?.62:.65),W=E=>K(T,F,E),I={base:T,canvas:K(T,D,M?.18:.12),panel:M?K(T,D,.61):W(.046),raised:M?K(T,D,.88):W(.083),field:M?W(.036):K(T,D,.28),fg:F,soft:W(.7),label:W(.81),accent:y,selected:K(T,y,M?.13:.16),line:W(.135),edge:W(.22),glow:K(W(M?.06:.122),y,M?.035:.105),chrome:M?K(T,D,.7):W(.028),hint:W(.6),mark:M?"#ffffff":"#13211e",scheme:M?"light":"dark",gold:M?"#774407":"#f4d492",heat:M?"#954426":"#ffc4a1"};return Object.entries(I).map(([E,L])=>"--hs-"+E+":"+L).join(";")}var V=(l,a)=>Number.isFinite(l)?l:a,U=(l,a,S)=>Math.max(a,Math.min(S,l)),Z=l=>Math.round(l*1e4)/1e4;function se(l,a){return{...l.responsive?.[a]??l.bounds}}function J(l,a){return Number.isFinite(a)&&a>0?Math.round(l/a)*a:l}function X(l,a=0){let S=Z(U(J(V(l.width,10),a),1,100)),g=Z(U(J(V(l.height,10),a),1,100));return{x:Z(U(J(V(l.x,0),a),0,100-S)),y:Z(U(J(V(l.y,0),a),0,100-g)),width:S,height:g}}function ue(l,a,S,g=0){let z=X(l);return{...z,x:Z(U(J(z.x+V(a,0),g),0,100-z.width)),y:Z(U(J(z.y+V(S,0),g),0,100-z.height))}}function ge(l,a,S,g=0){let z=X(l);return{...z,width:Z(U(J(z.width+V(a,0),g),1,100-z.x)),height:Z(U(J(z.height+V(S,0),g),1,100-z.y))}}function fe(l,a,S){let g=X(S);return a==="base"?{...l,bounds:g}:{...l,responsive:{...l.responsive,[a]:g}}}function de(l,a){return!l||typeof l!="object"||!("kind"in l)?!1:l.kind==="page"?"pageId"in l&&typeof l.pageId=="string"&&a.has(l.pageId):l.kind==="more-info"||l.kind==="toggle"||l.kind==="scene"?!("entityId"in l)||typeof l.entityId!="string"||l.entityId.length>255||/\s/.test(l.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(l.entityId)?!1:l.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(l.entityId):l.kind==="scene"?l.entityId.startsWith("scene."):!0:l.kind==="navigate"?"path"in l&&typeof l.path=="string"&&l.path.length<=512&&l.path.startsWith("/")&&!l.path.startsWith("//")&&!/[\\\x00-\x20]/.test(l.path):!1}function me(l,a={}){return l.widgets.filter(g=>g.kind==="building").length!==1?"free":a.session?a.session:l.presentation==="free"||l.presentation==="overview"?l.presentation:l.widgets.every(g=>["building","clock","weather","settings"].includes(g.kind))&&new Set(l.widgets.map(g=>g.kind)).size===l.widgets.length&&!a.embedded?"overview":"free"}function be(l){return l.navigation?l.navigation:{position:"bottom",items:l.pages.length>1?l.pages.map(a=>({id:a.id,title:a.title,action:{kind:"page",pageId:a.id}})):[]}}function ve({LitElement:l,html:a,css:S,nothing:g,repeat:z,loadLayout:A,loadPlans:M,loadBuilding:D,errorText:F,resolveProfile:T,gaugePercent:y,parseCardConfig:W,widgetId:I,widgetTitle:E,widgetKinds:L,widgetIcons:$,viewFlags:q,looks:B,translate:P,icon:m,prefix:t="homestudio"}){let{chromeFields:s,roofFields:b}=he(a,g,m);class r extends l{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:i,height:n}=this.frameSize,d=Math.max(1,e.clientWidth-28),c=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,d/i,c/n)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let i of this.page?.widgets??[])i.kind==="building"&&this.catalog(!i.planId||i.planId==="site"?"main":i.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let i=await A(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(i.layout.displayLayout)&&(this._device=i.layout.displayLayout),(this._layout===null||i.revision!==this.revision||e)&&(this._layout=i.layout,this.revision=i.revision,this.hsModes={},this._overrides={},i.layout.pages.some(n=>n.id===this._page)||(this._page=i.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await M(this.hass)).plans)}catch(i){this._error=F(i)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let i=this.pending;if(!i.has(e)){i.add(e);try{let n=await D(this.hass,e);this._catalog={...this._catalog,[e]:n.building}}catch(n){this._error=F(n)}finally{i.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=F(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==t+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(c=>c.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let i=e.find(c=>c.id===this._layout.startPageId)??e[0],n=i.widgets.some(c=>c.kind==="building")?i:e.find(c=>c.widgets.some(p=>p.kind==="building"))??i,d=n.widgets.find(c=>c.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...n,widgets:[d,...["clock","weather","settings"].map(c=>n.widgets.find(p=>p.kind===c)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return T(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let i=JSON.parse(JSON.stringify(this._layout));e(i),this._layout=i,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let i=e?this.past:this.future,n=e?this.future:this.past,d=i.pop();d&&(n.push(this._layout),this._layout=d,this._dirty=!0,this._historyVersion++,d.pages.some(c=>c.id===this._page)||(this._page=d.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let i=e.currentTarget,n=e.clientX,d=this._sideWidth;i.setPointerCapture(e.pointerId);let c=h=>this._sideWidth=Math.max(280,Math.min(560,d+n-h.clientX)),p=()=>{i.removeEventListener("pointermove",c),i.removeEventListener("pointerup",p),i.removeEventListener("pointercancel",p)};i.addEventListener("pointermove",c),i.addEventListener("pointerup",p),i.addEventListener("pointercancel",p)}editWidget(e,i){let n=this.page?.id;if(i.view||"showRoof"in i||"showFurniture"in i){let d={...this._overrides};delete d[e],this._overrides=d}this.edit(d=>{let c=d.pages.find(p=>p.id===n);if(c)if(this.singleDashboard&&!c.widgets.some(p=>p.id===e)){let p=this.page.widgets.find(h=>h.id===e);p&&c.widgets.push({...p,...i})}else c.widgets=c.widgets.map(p=>p.id===e?{...p,...i}:p)})}position(e,i){let n=this.page?.id;this.edit(d=>{let c=d.pages.find(x=>x.id===n),p=c?.widgets.find(x=>x.id===e);if(!p)return;let h=this.device==="desktop"&&!p.responsive?.desktop?"base":this.device;c.widgets=c.widgets.map(x=>x.id===e?fe(x,h,i):x),c.presentation="free",this.hsModes&&delete this.hsModes[n]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(p=>p.kind===e)))return;let i=I(),n=this.page.id,d=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},c={id:i,kind:e,title:E(e),bounds:d,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(p=>{let h=p.pages.find(x=>x.id===n);h?.widgets.push(c),h?.chrome&&e==="weather"&&(h.chrome.showWeather=!0),h?.chrome&&e==="clock"&&(h.chrome.showClock=h.chrome.showDate=!0),h&&!this.singleDashboard&&h.presentation!=="overview"&&(h.presentation="free")}),this._selected=i,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,i=I(),n=(p,h,x,k)=>({x:p,y:h,width:x,height:k}),d=(p,h,x,k,O={})=>({id:I(),kind:p,title:h,bounds:x,responsive:{phone:k},...O}),c=[d("building","Haus",n(28,0,72,100),n(0,15,100,67),{id:i,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),d("clock","Uhr",n(0,0,28,30),n(0,0,50,15)),d("weather","Wetter",n(0,30,28,35),n(50,0,50,15)),d("settings","Haussteuerung",n(0,65,28,35),n(0,82,100,18),{targetWidgetId:i})];this.edit(p=>{let h=p.pages.find(x=>x.id===e);h.presentation="free",h.widgets=c}),this._selected=i,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=I();this.edit(i=>i.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(i=>{i.pages=i.pages.filter(n=>n.id!==e),i.startPageId===e&&(i.startPageId=i.pages[0].id);for(let n of i.pages)for(let d of n.widgets)d.targetPageId===e&&(d.targetPageId=i.startPageId),d.action?.kind==="page"&&d.action.pageId===e&&(d.action={kind:"page",pageId:i.startPageId});i.navigation&&(i.navigation.items=i.navigation.items.filter(n=>n.action.kind!=="page"||n.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,i,n){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let d=this.renderRoot.querySelector(".canvas");d&&(this._selected=i.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:i.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:d.getBoundingClientRect(),bounds:{...se(i,this.device)},resize:n},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let i=this.drag;if(!i||i.pointer!==e.pointerId||!i.rect.width||!i.rect.height)return;let n=(e.clientX-i.x)/i.rect.width*100,d=(e.clientY-i.y)/i.rect.height*100,c=this._snap?2:0;this.position(i.id,i.resize?ge(i.bounds,n,d,c):ue(i.bounds,n,d,c))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return ae(this._layout?.background)||"#101827"}hsSetColor(e){let i=ae(e);this.canEdit&&this.localName===t+"-dashboard-editor"&&i&&i!==this.hsColor&&this.edit(n=>n.background=i)}hsChooseColor(){if(!this.canEdit||this.localName!==t+"-dashboard-editor")return g;let e=this.hsColor;return a`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${ie.map(([i,n,d])=>a`<button class="hs-sample" aria-pressed=${e===n} @click=${()=>this.hsSetColor(n)}><span class="hs-paint" style=${"background:"+n+";color:"+d}><i></i></span>${i}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${i=>this.hsSetColor(i.target.value)}></label></section>`}hsFreeHeader(e){return a`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(i=>i.kind==="building").length===1?a`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${m("building")}<span>Hausansicht</span></button>`:g}
        ${this.setKiosk||this.editing?a`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${m(this.kioskActive?"shrink":"expand")}</button>`:g}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let i=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return a`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let n=this.page.widgets.find(k=>k.kind==="building"),d=this.effectiveWidget(n),c=(k,O,R,v)=>a`<button ?disabled=${this.canEdit} aria-label=${k} title=${k} aria-pressed=${R==null?g:String(R)} @click=${v}>${m(O)}<span>${k}</span></button>`,p=k=>this.updateView(n,k),h=d.view?.thermal_mode==="focus",x=i()?.autoCutaway?!1:d.showRoof!==!1;return a`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>i()?.home()}>${m("reset")}</button></div><div class="hs-tiles">
        ${c("Dach","roof",x,()=>{let k=i();k&&(k.roofAuto=!1),p({showRoof:!x})})}
        ${c("M\xF6bel","furniture",d.showFurniture!==!1,()=>p({showFurniture:d.showFurniture===!1}))}
        ${c("W\xE4rme","heat",h,()=>p({view:{thermal_mode:h?"normal":"focus"}}))}
        ${c("Ansicht","settings",null,()=>i()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?a`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>i()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(i=>["building","clock","weather","settings"].includes(i.kind)&&!i.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(i=>i.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let i=this.hsModes?.[e.id];if(!i&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{i=localStorage.getItem(this.hsOverviewKey(e))}catch{}return me(e,{embedded:this.localName===t+"-dashboard-card",session:i==="free"||i==="overview"?i:void 0})==="overview"}hsToggleOverview(e,i){if(this.canEdit||this.singleDashboard)return;let n=i?"overview":"free";if((this.hsModes??={})[e.id]=n,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),n)}catch{}this.requestUpdate()}setPresentation(e,i){this.hsModes&&delete this.hsModes[e],this.edit(n=>{n.pages.find(d=>d.id===e).presentation=i})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!de(e,new Set(this._layout.pages.map(i=>i.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let i=this.hass?.states[e.entityId];if(!i||i.state==="unavailable"||e.kind==="toggle"&&i.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let n=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(n,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(d=>this._error=F(d))}catch(d){this._error=F(d)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,i){let n=Object.keys(this.hass?.states??{}).filter(x=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(x)).sort(),d=n.filter(x=>/^(?:light|switch|fan|input_boolean)\./.test(x)),c=n.filter(x=>x.startsWith("scene.")),p=x=>x==="toggle"?d:x==="scene"?c:n,h=x=>{de(x,new Set(this._layout.pages.map(k=>k.id)))?(this._error="",i(x)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return a`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${x=>{let k=x.target.value;k==="page"&&h({kind:k,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(k)&&p(k).length&&h({kind:k,entityId:p(k)[0]}),k==="navigate"&&h({kind:k,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!n.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!d.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!c.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?g:a`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${x=>h({kind:"page",pageId:x.target.value})}>${this._layout.pages.map(x=>a`<option value=${x.id} ?selected=${x.id===e.pageId}>${x.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?a`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${x=>h({kind:e.kind,entityId:x.target.value})}>${[...new Set([e.entityId,...p(e.kind)])].map(x=>a`<option value=${x} ?selected=${x===e.entityId}>${this.hass?.states[x]?.attributes.friendly_name??x} · ${x}</option>`)}</select></label>`:a`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${x=>h({kind:"navigate",path:x.target.value.trim()})}></label>`}`}renderNavigation(e){return e.items.length?a`<nav class="dashboard-nav" aria-label="Dashboard-Navigation">${e.items.map(i=>{let n=i.action.kind==="page"&&i.action.pageId===this.page?.id;return a`<button class=${n||this.actionPressed(i.action)?"active":""} aria-current=${n?"page":g} aria-pressed=${i.action.kind==="toggle"?String(this.actionPressed(i.action)):g} aria-label=${i.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(i.action)}>${i.icon?a`<ha-icon icon=${i.icon}></ha-icon>`:g}<span>${i.title}</span></button>`})}</nav>`:g}navigationSettings(){let e=this._layout.navigation,i=c=>this.edit(p=>c(p.navigation)),n=(c,p)=>i(h=>{h.items=h.items.map(x=>x.id===c?{...x,...p}:x)}),d=(c,p)=>i(h=>{let x=c+p;x>=0&&x<h.items.length&&([h.items[c],h.items[x]]=[h.items[x],h.items[c]])});return a`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${c=>this.edit(p=>{c.target.value==="auto"?delete p.navigation:p.navigation={position:"bottom",items:this.singleDashboard?[]:p.pages.slice(0,12).map(h=>({id:h.id,title:h.title,action:{kind:"page",pageId:h.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?a`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${c=>i(p=>p.position=c.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([c,p])=>a`<option value=${c} ?selected=${c===e.position}>${p}</option>`)}</select></label>
      ${e.items.map((c,p)=>a`<details class="nav-item"><summary>${c.title}</summary><label>Titel<input maxlength="120" .value=${c.title} @change=${h=>n(c.id,{title:h.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${c.icon??""} @change=${h=>n(c.id,{icon:h.target.value.trim()})}></label>${this.actionFields(c.action,h=>n(c.id,{action:h}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${p===0} @click=${()=>d(p,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${p===e.items.length-1} @click=${()=>d(p,1)}>↓</button><button class="danger" @click=${()=>i(h=>h.items=h.items.filter(x=>x.id!==c.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>i(c=>c.items.push({id:I(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:g}</section>`}effectiveWidget(e){let i=this._overrides[e.id];return i?{...e,...i,view:{...e.view,...i.view}}:e}updateView(e,i){let n=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...n,...i,view:{...n?.view,...i.view}}}}themeOptions(e){let i=!e.planId||e.planId==="site"?"main":e.planId,n=this._catalog[i]?.settings.styles_custom??[],d=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...B.map(c=>[c.id,c.name??P(this.hass,`style_${c.id}`)]),...n.map(c=>[c.id,c.name])]);for(let c of[e.view?.theme,e.view?.zoom_style])c&&!d.has(c)&&d.set(c,c);return[...d.entries()]}settingsWidget(e){let i=this.page?.widgets.find(h=>h.id===e.targetWidgetId&&h.kind==="building")??this.page?.widgets.find(h=>h.kind==="building");if(!i)return a`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let n=this.effectiveWidget(i),d=n.view??{},c=h=>this.updateView(i,{view:h}),p=(h,x,k)=>a`<button class=${x?"active":""} ?disabled=${this.canEdit} @click=${k}>${h}</button>`;return a`<div class="control-card"><b>${e.title}</b>
      <div class="add">${p("Dach",n.showRoof!==!1,()=>this.updateView(i,{showRoof:n.showRoof===!1}))}${p("M\xF6bel",n.showFurniture!==!1,()=>this.updateView(i,{showFurniture:n.showFurniture===!1}))}
      ${p("Wetter",d.weather!==!1,()=>c({weather:d.weather===!1}))}
      ${p("W\xE4rme-Fokus",d.thermal_mode==="focus",()=>c({thermal_mode:d.thermal_mode==="focus"?"normal":"focus"}))}
      ${p("W\xE4rme sichtbar",d.thermal_mode!=="off",()=>c({thermal_mode:d.thermal_mode==="off"?"normal":"off"}))}
      ${p("Namen",d.room_names!==!1,()=>c({room_names:d.room_names===!1}))}
      ${p("Umgebung",d.surroundings!==!1,()=>c({surroundings:d.surroundings===!1}))}
      ${p("Etagen",d.explode===!0,()=>c({explode:!d.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let h={...this._overrides};delete h[i.id],this._overrides=h}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let i=(e.entities??[]).filter(Boolean);return i.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:i,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:i,show_header_toggle:!1}:null}showWidget(e){let i=e.entityId?this.hass?.states[e.entityId]:void 0,n=i?.state??"\u2013",d=String(i?.attributes.unit_of_measurement??""),c=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?a`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(p=>p.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:a`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return a`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):g} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:g}<span>${c||"Weiter"}</span></button>`;if(e.kind==="clock"){let p=new Date(this._time);return a`<div class="studio-clock"><div class="clock-digits">${p.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${p.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return a`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let p=Number(n),h=e.min??0,x=e.max??100,k=y(p,h,x);return a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:g}<div class="gauge" style=${"--gauge:"+k+"%"}><div class="widget-value">${n} ${d}</div></div><div class="gauge-range">${h} · ${x}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let p=this.cardConfig(e);return this.canEdit?a`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${c}</b><small>${p?String(p.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:p?a`<homestudio-studio-native .hass=${this.hass} .config=${p}></homestudio-studio-native>`:a`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?a`<div class="widget-content">${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:g}${e.showTitle!==!1?a`<small>${c}</small>`:g}<div class="widget-value">${n} ${d}</div></div>`:a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:g}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(n=>n.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let i=this.cameraElement(e),n=i?.currentView?.();if(!n||![n.theta,n.phi,n.radius,n.target?.x,n.target?.y,n.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let d=i.floorId??null;if(i.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===i.roomId)||e.floorId&&d!==e.floorId||!e.floorId&&d&&i.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:n,start_floor:d}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return a`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let i=(o,_,C)=>a`<label>${o}<input .value=${_} @change=${H=>C(H.target.value)}></label>`,n=(o,_,C,H)=>a`<label>${o}<select .value=${_} @change=${N=>H(N.target.value)}>${C.map(([N,j])=>a`<option value=${N} ?selected=${N===_}>${j}</option>`)}</select></label>`,d=o=>this.editWidget(e.id,o),c=se(e,this.device),p=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],h=e.view??{},x=e.appearance??{},k=o=>d({view:{...h,...o}}),O=o=>d({appearance:{...x,...o}}),R=(o,_,C)=>a`<label class="check"><input type="checkbox" .checked=${_} @change=${H=>C(H.target.checked)}>${o}</label>`,v=(o,_,C,H,N,j)=>a`<label>${o} · ${_}<input type="range" min=${C} max=${H} step=${N} .value=${String(_)} @change=${oe=>j(Number(oe.target.value))}></label>`;return a`<h3>${E(e.kind)}</h3>
      ${i("Titel",e.title,o=>d({title:o.slice(0,120)}))}
      ${e.kind==="text"?i("Text",e.text??"",o=>d({text:o.slice(0,2e3)})):g}
      ${R("Titel anzeigen",e.showTitle!==!1,o=>d({showTitle:o}))}
      ${e.kind==="sensor"?i("Icon (mdi:...)",e.icon??"",o=>d({icon:o.slice(0,100)})):g}
      ${e.kind==="gauge"?a`<div class="numbers">${i("Minimum",String(e.min??0),o=>{let _=Number(o);Number.isFinite(_)&&d({min:_})})}${i("Maximum",String(e.max??100),o=>{let _=Number(o);Number.isFinite(_)&&d({max:_})})}</div>`:g}
      ${e.kind==="entities"||e.kind==="chart"?a`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${o=>d({entities:o.target.value.split(/[\n,]+/).map(_=>_.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${o=>{let _=o.target.value;_&&d({entities:[...new Set([...e.entities??[],_])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(o=>a`<option value=${o}>${this.hass.states[o]?.attributes.friendly_name??o} · ${o}</option>`)}</select></label>`:g}
      ${e.kind==="ha-card"?a`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${o=>{try{d({cardConfig:W(o.target.value)}),this._error=""}catch(_){this._error=F(_)}}}></textarea></label><div class="add"><button @click=${()=>d({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(o=>o.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>d({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>d({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>d({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:g}
      ${e.kind==="settings"?a`${n("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(o=>o.kind==="building").map(o=>[o.id,o.title])],o=>d({targetWidgetId:o||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:g}
      ${e.kind==="navigation"?a`${i("Icon (mdi:...)",e.icon??"",o=>d({icon:o.slice(0,100)}))}${this.actionFields(this.widgetAction(e),o=>d({action:o,targetPageId:void 0}))}`:g}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?a`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${o=>d({entityId:o.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(o=>e.kind!=="weather"||o.startsWith("weather.")).sort().map(o=>a`<option value=${o}>${this.hass.states[o]?.attributes.friendly_name??o}</option>`)}</datalist>`:g}
      ${e.kind==="building"?a`${n("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(o=>o.id!=="main").map(o=>[o.id,o.name??o.id]),["site","Gesamtes Grundst\xFCck"]],o=>d({planId:o,floorId:void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
        ${p&&e.planId!=="site"?a`${n("Etage",e.floorId??"",[["","Alle Etagen"],...p.floors.map(o=>[o.id,o.name])],o=>d({floorId:o||void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${o=>d({roomIds:Array.from(o.target.selectedOptions,_=>_.value),view:{...h,start_view:null,start_floor:null}})}>${p.floors.filter(o=>!e.floorId||o.id===e.floorId).flatMap(o=>o.rooms.map(_=>a`<option value=${_.id} ?selected=${e.roomIds?.includes(_.id)}>${_.name} · ${o.name}</option>`))}</select></label>`:g}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${o=>d({showFurniture:o.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${R("Haus freistellen (Himmel und Raster ausblenden)",h.studio_transparent===!0,o=>{d({transparent:o?!0:e.transparent,view:{...h,studio_transparent:o}})})}
<label>Automatisch zur Startansicht zurück</label>
${n("Nach Inaktivit\xE4t",String(h.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],o=>k({idle_return:Number(o)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${h.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?a`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:a`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!h.start_view} @click=${()=>{k({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${n("Stil",h.theme??"neon",this.themeOptions(e),o=>k({theme:o}))}
      ${n("Stil beim Zoomen",h.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([o])=>o!=="auto"&&o!=="house")],o=>k({zoom_style:o}))}
      ${n("W\xE4rmedarstellung",h.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],o=>k({thermal_mode:o}))}
      ${n("Qualit\xE4t",h.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],o=>k({quality:o}))}
      ${n("W\xE4nde",h.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],o=>k({walls:o}))}
      ${n("Etagenansicht",h.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],o=>k({floor_stack:o}))}
      ${n("Ger\xE4tesymbole",h.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],o=>k({markers:o}))}
      ${n("Raumwerte",h.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],o=>k({heatmap:o}))}
      ${n("Wetterentit\xE4t",h.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(o=>o.startsWith("weather.")).map(o=>[o,o])],o=>k({weather_entity:o}))}
      <label>Akzentfarbe<input type="color" .value=${h.accent??"#37e0ff"} @change=${o=>k({accent:o.target.value})}></label>
      ${q.filter(([o])=>o!=="roof_fade").map(([o,_,C])=>R(_,typeof h[o]=="boolean"?!!h[o]:C,H=>k({[o]:H})))}
      </details>${b(this,e,p?.settings)}
      `:g}
      ${this.singleDashboard?g:a`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${o=>d({transparent:o.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${x.background??"#182535"} @change=${o=>O({background:o.target.value})}></label><label>Schriftfarbe<input type="color" .value=${x.color??"#e4eefb"} @change=${o=>O({color:o.target.value})}></label></div>
      ${v("Ecken",x.radius??20,0,40,1,o=>O({radius:o}))}
      ${v("Schriftfaktor",x.fontScale??1,.5,2.5,.1,o=>O({fontScale:o}))}
      ${v("Hintergrund-Deckkraft",x.opacity??.85,0,1,.05,o=>O({opacity:o}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(o=>a`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[o]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(c[o]*10)/10)} @change=${_=>{let C=_.target.valueAsNumber;Number.isFinite(C)&&this.position(e.id,{...c,[o]:C})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?a`<button @click=${()=>{let o={...e.responsive};delete o[this.device],d({responsive:o})}}>Desktop-Position übernehmen</button>`:g}
      <div class="add"><button @click=${()=>this.position(e.id,{...c,x:(100-c.width)/2,y:(100-c.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let o=I(),_=this.page.id,C=JSON.parse(JSON.stringify(e));if(C.id=o,C.bounds=X({...C.bounds,x:C.bounds.x+2,y:C.bounds.y+2}),C.responsive)for(let H of Object.keys(C.responsive)){let N=C.responsive[H];N&&(C.responsive[H]=X({...N,x:N.x+2,y:N.y+2}))}this.edit(H=>H.pages.find(N=>N.id===_)?.widgets.push(C)),this._selected=o}}>Duplizieren</button><button @click=${()=>{let o=this.page.id;this.edit(_=>{let C=_.pages.find(N=>N.id===o).widgets,H=C.findIndex(N=>N.id===e.id);C.push(...C.splice(H,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let o=this.page.id;this.edit(_=>{let C=_.pages.find(H=>H.id===o);C.widgets=C.widgets.filter(H=>H.id!==e.id),C.chrome&&e.kind==="weather"&&(C.chrome.showWeather=!1),C.chrome&&e.kind==="clock"&&(C.chrome.showClock=C.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,i=this.page;if(!e||!i)return a`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let n=this.canEdit,d=this.singleDashboard||!n&&this.hsUseOverview(i),c=!d,p=i.widgets.find(v=>v.kind==="building"),h=be(e),x=this.singleDashboard?{...h,items:(e.navigation?.items??[]).filter(v=>v.action.kind!=="page"||v.action.pageId===i.id)}:h,k=this.frameSize,O=this._frameScale,R=this.editing?`width:${k.width*O}px;height:${k.height*O}px;--frame-width:${k.width}px;--frame-height:${k.height}px;--frame-scale:${O}`:"";return a`<div class="root ${n?"editing":""}" style=${pe(this.hsColor)}>
      ${this.editing?a`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?a`<select aria-label="Vorschauformat" .value=${this._device} @change=${v=>this._device=v.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:g}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:g}
      ${this._error?a`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:g}
      ${n?a`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(v=>a`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:g}
      <main>
        <div class="workspace ${this.editing?n?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${R}>
          <div class="display-frame ${this.editing?this.device:""} ${c?"free-view":""}">
            ${c?this.hsFreeHeader(i):g}
            <div class="display-body nav-${x.position}">
          <div class="canvas ${c&&this.hsAutoStack(i)&&!n?"stacked":""} ${c&&n&&this._grid?"grid-on":""}" @pointerdown=${()=>{c&&n&&(this._selected="",this._inspectorTab="cards")}}>
            ${d?a`<homestudio-overview .hostPanel=${this} .pageData=${i} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:z(i.widgets,v=>v.id,v=>{let o=se(v,this.device);return a`<article class=${"widget widget-"+v.kind+" "+(v.transparent?"transparent ":"")+(n&&v.id===this._selected?"selected":"")} style=${`left:calc(${o.x}% + var(--hs-gap,0px));top:calc(${o.y}% + var(--hs-gap,0px));width:calc(${o.width}% - 2 * var(--hs-gap,0px));height:calc(${o.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${v.appearance?.background??"var(--hs-panel)"} ${Math.round((v.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${v.appearance?.color??"var(--hs-fg)"};--studio-radius:${v.appearance?.radius??20}px;--studio-font:${v.appearance?.fontScale??1}`} @pointerdown=${_=>{n&&(_.stopPropagation(),this._selected=v.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(v)}
              ${n?a`<button class="drag" aria-label="Element verschieben" @pointerdown=${_=>this.begin(_,v,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${v.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${_=>this.begin(_,v,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:g}
            </article>`})}
            ${n&&!i.widgets.length?a`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:g}
          </div>
          ${this.renderNavigation(x)}
          </div>
          </div>
          </div>
        </div>
        ${n?a`<div class="side-grip" @pointerdown=${v=>this.resizeSide(v)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([v,o])=>a`<button class=${this._inspectorTab===v?"active":""} @click=${()=>this._inspectorTab=v}>${o}</button>`)}</div>${this._inspectorTab==="page"?a`<h3>Dashboard-Einstellungen</h3><label>Name<input .value=${i.title} maxlength="120" @change=${v=>this.edit(o=>{o.pages.find(_=>_.id===i.id).title=v.target.value||"Seite"})}></label>
          ${this.singleDashboard?a`
            ${s(this,i)}
            <button class="model-link" @click=${()=>{this._selected=p.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell →</button>
            ${b(this,p,this._catalog[p.planId==="site"?"main":p.planId]?.settings)}
          `:this.navigationSettings()}
          ${this.hsChooseColor()}
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${v=>this.edit(o=>o.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>a`<option value=${v} ?selected=${v===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===!0} @change=${v=>this.edit(o=>o.kiosk=v.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?a`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${L.filter(([v])=>!this.singleDashboard||["clock","weather"].includes(v)&&!i.widgets.some(o=>o.kind===v)).map(([v,o])=>a`<button @click=${()=>this.add(v)}><ha-icon icon=${"mdi:"+$[v]}></ha-icon><span>${o}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${i.widgets.map(v=>a`<button class="layer-row" @click=${()=>{this._selected=v.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+$[v.kind]}></ha-icon>${v.title}</button>`)} `:this.inspector()}</aside>`:g}
      </main>
    </div>`}static styles=S`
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
    .display-body{display:flex;flex:1;min-height:0;min-width:0;gap:10px;overflow:hidden;align-items:stretch}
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

  `}customElements.get(t+"-dashboard-editor")||customElements.define(t+"-dashboard-editor",r);class f extends r{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(t+"-dashboard-panel")||customElements.define(t+"-dashboard-panel",f);class u extends r{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(t+"-dashboard-card")||customElements.define(t+"-dashboard-card",u)}function xe(l,a){let S=(a.angle+(l.rotation??0))*Math.PI/180,g=l.diameter/2+.1;return{x:l.x+Math.sin(S)*g,z:l.z+Math.cos(S)*g,y:l.y+l.height*a.height/100+(l.kind==="solar_thermal"?Math.cos(a.angle*Math.PI/180)*g*Math.tan((l.pitch??0)*Math.PI/180):0),port:l.id+":"+a.id}}function we(l,a){if(!l.length)return null;let S=l.slice(1).map((z,A)=>Math.hypot(z.x-l[A].x,z.y-l[A].y,z.z-l[A].z)),g=Math.min(1,Math.max(0,Number.isFinite(a)?a:0))*S.reduce((z,A)=>z+A,0);for(let z=0;z<S.length;z++){let A=S[z];if(A>1e-9&&g<=A+1e-9){let M=l[z],D=l[z+1],F=Math.min(1,g/A);return{x:M.x+(D.x-M.x)*F,y:M.y+(D.y-M.y)*F,z:M.z+(D.z-M.z)*F,dx:(D.x-M.x)/A,dy:(D.y-M.y)/A,dz:(D.z-M.z)/A}}g-=A}return{...l[l.length-1],dx:0,dy:1,dz:0}}var $e=l=>JSON.stringify([l.plan,l.floor,l.tank,l.port]);function ye(l,a){let S={ports:[],tanks:[],rooms:[],local:[]},g=[{id:"main",building:l,site:{on:!0,x:0,y:0,rot:0}},...a.filter(z=>z.site?.on&&z.building)];for(let z of g){if(!z.building||!z.site)continue;let A=z.site,M=A.rot*Math.PI/180,D=Math.cos(M),F=Math.sin(M),T=(y,W)=>({x:y*D-W*F+A.x,z:y*F+W*D+A.y});for(let y of z.building.floors){for(let I of y.rooms??[])S.rooms.push({plan:z.id,floor:y.id,name:I.name,points:I.points.map(([E,L])=>T(E,L))});let W=new Map;for(let I of y.thermal?.tanks??[]){let E={...T(I.x,I.z),plan:z.id,floor:y.id,floorName:y.name,tank:I.id,name:I.name,kind:I.kind??"storage",diameter:I.diameter,elevation:y.elevation,y:y.elevation+I.y,ports:[]};for(let L of I.ports??[]){let $={plan:z.id,floor:y.id,tank:I.id,port:L.id},q=xe(I,L),B=q.y,P={...T(q.x,q.z),y:y.elevation+B},m={ref:$,key:$e($),point:P,role:L.role,name:L.name,tankName:I.name,floorName:y.name,height:L.height,angle:((L.angle+(I.rotation??0)-A.rot)%360+360)%360,localHeight:B};S.ports.push(m),E.ports.push(m),W.set(I.id+":"+L.id,P)}S.tanks.push(E)}for(let I of y.thermal?.pipes??[])S.local.push({role:I.role,points:I.points.map(E=>(E.port?W.get(E.port):void 0)??{...T(E.x,E.z),y:y.elevation+E.y})})}}return S}function Ge(l){let a,S=le({...l,icon:g=>a(g)});a=ce({...l,weatherNames:S.weatherNames,hsHeatCatalog:ye,hsPipeAt:we}),ve({...l,...S,icon:a,prefix:"hs3d"})}export{Ge as registerDashboard};
