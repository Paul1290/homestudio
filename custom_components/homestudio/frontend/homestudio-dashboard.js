function fe({LitElement:h,html:a,css:S,nothing:m,weatherEntity:I,icon:F}){var R={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function M(o){let p=o.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),f=p.length?Math.min(...p):0,w=p.length?Math.max(...p):1;return{min:f,span:Math.max(1,w-f)}}function B(o){return R[o]?.[0]??"weather-cloudy-alert"}function N(o){return/sunny|partlycloudy/.test(o??"")?"sun":/rain|lightning|hail/.test(o??"")?"rain":/snow/.test(o??"")?"snow":"cloud"}class k extends h{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let p of this._unsubs)Promise.resolve().then(()=>p()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let p=this.widget?.entityId||this.hass&&I(this.hass),f=this.hass?.connection,w=p&&this.hass?.states?.[p];if(!p||!f||!w){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(w.attributes?.supported_features??0),i=p+":"+e;if(i===this._key&&f===this._conn)return;this.stopForecasts(),this._conn=f,this._key=i,this._forecasts={};let r=this._generation;for(let[d,c]of[["daily",1],["hourly",2]])e&&!(e&c)||Promise.resolve().then(()=>f.subscribeMessage(g=>{if(r===this._generation&&this.isConnected){let u=g?.forecast??g?.event?.forecast;Array.isArray(u)&&(this._forecasts={...this._forecasts,[d]:u})}},{type:"weather/subscribe_forecast",entity_id:p,forecast_type:d})).then(g=>{if(r!==this._generation||!this.isConnected)return g();this._unsubs.push(g)}).catch(()=>{})}render(){let p=this.widget??{},f=p.entityId||this.hass&&I(this.hass),w=f&&this.hass?.states?.[f],e=w?.attributes??{},i=w?.state??"",r=this.hass?.language||"de",d=e.temperature_unit??"\xB0C",c=(v,n="\xB0")=>Number.isFinite(v)?Math.round(v)+n:"\u2013",g=v=>customElements.get("ha-icon")?a`<ha-icon class=${"wx-icon "+N(v)} icon=${"mdi:"+B(v)}></ha-icon>`:a`<span class="wx-icon symbol">${F(/rain|pour|hail|lightning/.test(v)?"rain":v==="sunny"?"sun":"cloud")}</span>`,u=(v,n)=>{let $=new Date(v);return Number.isFinite($.getTime())?$.toLocaleString(r,n):"\u2013"},x=(this._forecasts.daily??[]).slice(0,5),y=(this._forecasts.hourly??[]).slice(0,6),T=M(x),E=Number.isFinite(e.temperature);return a`<section class="wx-card">${p.showTitle!==!1?a`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:m}<div class="current">${g(i)}<div class="reading"><strong>${E?c(e.temperature):"\u2013"}</strong><span>${R[i]?.[1]??"Keine Wetterdaten"} ${E&&d!=="\xB0C"?d:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?a`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:m}${Number.isFinite(e.wind_speed)?a`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:m}</div>
 ${y.length?a`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${y.map(v=>a`<div><span>${u(v.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${g(v.condition)}<b>${c(v.temperature)}</b></div>`)}</div></div>`:m}
 ${x.length?a`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${x.map(v=>{let n=v.temperature,$=v.templow,C=Number.isFinite(n)&&Number.isFinite($),q=Math.min($,n),z=Math.max($,n),K=C?Math.max(0,Math.min(100,(q-T.min)/T.span*100)):0,V=C?Math.max(0,Math.min(100-K,(z-q)/T.span*100)):0;return a`<div class="day"><span>${u(v.datetime,{weekday:"short"})}</span>${g(v.condition)}<b class="low">${c($)}</b><div class="track">${C?a`<i style=${"left:"+K+"%;width:"+V+"%"}></i>`:m}</div><b>${c(n)}</b></div>`})}</div>`:m}</section>`}static styles=S`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",k);var W=class extends h{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return a`<div class="native-host"></div>${this._error?a`<p>${this._error}</p>`:m}`}updated(){this.card&&(this.card.hass=this.hass);let o=JSON.stringify(this.config);o!==this.key&&(this.key=o,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let o=++this.generation;this._error="";let p=this.renderRoot.querySelector(".native-host");if(p){p.replaceChildren(),this.card=void 0;try{let f=window.loadCardHelpers;if(!f)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let w=await(await f()).createCardElement(this.config);if(o!==this.generation||!this.isConnected)return;this.card=w,w.hass=this.hass,p.append(w)}catch(f){o===this.generation&&(this._error=String(f.message??f))}}}static styles=S`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",W);function P(o,p,f){return f==="desktop"||f==="tablet"||f==="phone"?f:o==="auto"?p:o??"tablet"}function D(o,p,f){return Number.isFinite(o)&&f>p?Math.max(0,Math.min(100,(o-p)/(f-p)*100)):0}function L(o){let p=JSON.parse(o);if(!p||typeof p!="object"||Array.isArray(p)||typeof p.type!="string"||!p.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(p.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return p}var _=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],O=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],H={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},A=o=>_.find(([p])=>p===o)?.[1]??o,b=()=>"w_"+Math.random().toString(36).slice(2,12),t=o=>String(o?.message??o),s=o=>o.callWS({type:"homestudio/dashboard/get"}),l=class extends h{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let o=Math.floor(this.clientHeight);o>100&&(this._height=o)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return a`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let o=this.widget,p=this.renderRoot.querySelector("homestudio-card");if(!o||!p?.setConfig)return;let f={type:"custom:homestudio-card",plan:o.planId||"main",floor:o.floorId||void 0,rooms:o.roomIds?.length?o.roomIds:void 0,roof:o.showRoof!==!1,plain:o.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...o.view,idle_return:o.view?.idle_return??300,studio_start_floor:o.view?.start_floor??null,weather:o.view?.weather!==!1,studio_weather:!0},w=JSON.stringify(f);w!==this.key&&(p.setConfig(f),this.key=w)}static styles=S`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",l),{forecastRange:M,weatherNames:R,loadLayout:s,errorText:t,resolveProfile:P,gaugePercent:D,parseCardConfig:L,widgetId:b,widgetTitle:A,widgetKinds:_,widgetIcons:H,viewFlags:O}}var Z={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},ce={...Z,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},oe=h=>({action:h,icon:h,label:Z[h],visible:!0,showLabel:!1}),ne={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],pathOpacity:[0,100,92],floorPinDistance:[2,60,24],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,40,8],thermalCardDistance:[0,60,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function re(h={},a=[]){let S=F=>a.some(R=>R.kind===F),m={showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:S("clock"),showDate:S("clock"),showWeather:S("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...h};for(let[F,[R,M,B]]of Object.entries(ne))m[F]=Number.isFinite(h[F])?Math.min(M,Math.max(R,h[F])):B;let I=(F,R)=>Array.isArray(F)?F.filter(M=>M&&Object.prototype.hasOwnProperty.call(Z,M.action)).slice(0,12).map(M=>({...oe(M.action),...M,icon:Object.prototype.hasOwnProperty.call(ce,M.icon)?M.icon:M.action})):R.map(oe);return m.buttons=I(h.buttons,["reset","roof","furniture","heat","settings"]),m.cameraButtons=I(h.cameraButtons,["plus","minus","top","fit"]),m}function me({LitElement:h,html:a,css:S,nothing:m,indexBuilding:I,weatherEntity:F,weatherNames:R,hsHeatCatalog:M,hsPipeAt:B}){if(customElements.get("homestudio-overview"))return;let N={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},k=b=>a`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${N[b]}></path>
    </svg>`,W=b=>String(b??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),P=(b,t)=>{let s=t&&b?.states?.[t];if(!s)return"";try{if(b.formatEntityState)return b.formatEntityState(s)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[s.state]??[s.state,s.attributes?.unit_of_measurement].filter(Boolean).join(" ")},D=(b,t)=>{let s=1/0,l=-1/0,o=1/0,p=-1/0;for(let i of b.rooms)for(let[r,d]of i.points)s=Math.min(s,r),l=Math.max(l,r),o=Math.min(o,d),p=Math.max(p,d);if(!Number.isFinite(s))return null;let f=(s+l)/2,w=(o+p)/2,e=(t?.rot??0)*Math.PI/180;return{x:f*Math.cos(e)-w*Math.sin(e)+(t?.x??0),z:f*Math.sin(e)+w*Math.cos(e)+(t?.y??0),y:b.elevation+b.height+1,halfX:(l-s)/2,halfZ:(p-o)/2,angle:e,elevation:b.elevation,height:b.height}};function L(b,t,s){let l=t.filter(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.z));if(!l.length)return[];let o=f=>B(l,f),p=b.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[b.role]||"Leitung";return[{...s,...o(.5),name:p,entity:b.entity},...(b.attachments??[]).map(f=>({...s,...o(Number.isFinite(f.position)?f.position:.5),entity:f.entity,name:f.name||f.kind||"Sensor",where:[p,s.where].join(" \xB7 ")}))]}function _(b,t){if(!b?.data.building)return[];let{data:s,watch:l}=b,o=l.all(s),p=[],f=b.roomsLocked||!!b._config.floor,w=b.isSite&&!f,e=w?s.plans.filter(i=>i.id==="main"||i.site?.on):[s.plans.find(i=>i.id===s.planId)??{id:s.planId}];for(let i of e){let r=w?o.get(i.id):b.hsShownPlan();if(!r)continue;let d=r.floors.filter(v=>(!b._config.floor||v.id===b._config.floor)&&v.rooms.some(n=>b.allowed(n.id)&&n.points.length>=3));if(!d.length)continue;let c=w?i.id:null,g=b.isSite&&f?"Grundst\xFCck":i.name||"Mein Zuhause",u={planId:c,planName:g},x=I(t,{...r,floors:d}).filter(v=>!b.roomsLocked||v.roomId&&b.allowed(v.roomId)),y=x.filter(v=>v.kind==="room"),T=v=>v===1?"1 Raum":v+" R\xE4ume",E=d.find(v=>v.elevation>=0)??d[0];p.push({...u,kind:"building",name:g,where:(d.length===1?"1 Etage":d.length+" Etagen")+" \xB7 "+T(y.length),anchor:D(d.reduce((v,n)=>v.elevation+v.height>n.elevation+n.height?v:n,E),i.id==="main"?null:i.site)});for(let v of d){let n=[g,v.name].filter(Boolean).join(" \xB7 "),$=v.id;if(p.push({...u,floorId:$,kind:"floor",name:v.name||"Etage",anchor:D(v,i.id==="main"?null:i.site),where:g+" \xB7 "+T(y.filter(z=>z.floorId===$).length)}),b.roomsLocked)continue;let C={...u,floorId:$,kind:"heat",where:n};for(let z of v.rooms){let K=y.find(j=>j.floorId===$&&j.roomId===z.id);if(!K||z.heating?.mode==="off")continue;let V=z.heating,ae=new Set([V?.entity,...V?.circuitEntities??[],r.settings?.homestudio_heating?.entities?.[z.id]]);for(let j of ae){if(!j||j==="none"||!t.states[j])continue;let ee=x.find(Y=>Y.entity===j&&Y.floorId===$);if(ee){ee.heating=!0;continue}p.push({...C,x:K.x,z:K.z,y:.1,entity:j,name:t.states[j].attributes?.friendly_name||j,where:n+" \xB7 "+z.name})}}let q=new Map(M({floors:[v]},[]).ports.map(z=>[z.ref.tank+":"+z.ref.port,{...z.point,y:z.localHeight}]));for(let z of v.thermal?.tanks??[])p.push({...C,name:z.name||"Speicher",x:z.x,z:z.z,y:(z.y??0)+(z.height??1.6)/2,entity:z.top||z.middle||z.bottom,refs:[...new Set([z.top,z.middle,z.bottom,z.infoCard?.supply,z.infoCard?.return,z.infoCard?.status,z.infoCard?.rate,z.infoCard?.extra,...(z.heaters??[]).map(K=>K.entity)].filter(Boolean))]});for(let z of v.thermal?.pipes??[])p.push(...L(z,(z.points??[]).map(K=>q.get(K.port)??K),C))}for(let v of x)p.push({...u,...v,where:[g,v.where].filter(Boolean).join(" \xB7 ")})}if(w)for(let i of l.site(s)?.siteThermalPipes??[])p.push(...L(i,i.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return p}let O={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"},H=({planId:b,floorId:t})=>JSON.stringify([b,t]);class A extends h{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},expanded:{state:!0},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0,this.expanded=new Set}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(s=>s.isContentEditable||["textarea","select","input"].includes(s.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null,this.viewer.thermalLabelDistances=void 0),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let s=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==s&&(this.pageKey=s,this.expanded=new Set,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let s=t.detail;if(s!==this.card||!s._config?.studio_overview)return;this.tapCard!==s&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=s,s.addEventListener("room-tap",this.tapRoom,!0));let l=[s,s.data.building,s.data.plans,s.watch.others,s._config.floor,s._config.rooms,this.hass?.entities];if((!this.modelKey||l.some((f,w)=>f!==this.modelKey[w]))&&(this.modelKey=l,this.targets=_(s,this.hass),this.selection&&(this.selection=this.targets.find(f=>f.planId===this.selection.planId&&f.kind===this.selection.kind&&f.floorId===this.selection.floorId&&f.roomId===this.selection.roomId&&f.name===this.selection.name&&f.entity===this.selection.entity)??null),s.hsPlan&&!this.targets.some(f=>f.planId===s.hsPlan))){s.returnHome();return}let o=s.currentFloor(),p=JSON.stringify([s.hsPlan,o,s._roomId]);if(p!==this.scope){this.scope=p;let f=this.selection;if(s._roomId){let w=this.targets.find(e=>e.kind==="room"&&this.sceneRoom(e)===s._roomId&&(!o||this.sceneFloor(e)===o));w&&w!==f&&this.selectTarget(w)}else if(f&&(f.planId??null)!==(s.hsPlan??null)||f?.kind==="room"||f?.floorId&&this.sceneFloor(f)!==o||s._floorId&&(!f||f.kind==="building")){let w=s._floorId&&this.targets.find(e=>e.kind==="floor"&&(!s.hsPlan||e.planId===s.hsPlan)&&this.sceneFloor(e)===o);this.selectTarget(w??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let s=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!s){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===s)return;this.viewer&&(this.viewer.studioProject=null,this.viewer.thermalLabelDistances=void 0),this.viewer=s,s.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let l=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(l){let p=()=>this.toggleAttribute("has-alerts",l.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(p),this.alertObserver.observe(l,{attributeFilter:["class"]}),p()}let o=0;this.frameObserver=new ResizeObserver(([p])=>{if(this.positionBars(),this.layoutPins(),!p.target.classList.contains("stage"))return;let{width:f,height:w}=p.contentRect;if(!f||!w)return;let e=f/w;o&&Math.abs(e/o-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===s&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&s.fit(0,!0)},160)),o=e}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&s.fit(0,!0),s.placeGround(),s.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let s=this.renderRoot.querySelector(".result[aria-current]");s?.offsetWidth&&s.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let s=this.renderRoot.querySelector(".crumbs");s&&(s.scrollLeft=s.scrollWidth)}if(this.viewer&&this.labelSettings){let{thermalBadgeDistance:s,thermalCardDistance:l}=this.labelSettings,o=this.viewer.thermalLabelDistances;(o?.badges!==s||o?.cards!==l)&&(this.viewer.thermalLabelDistances={badges:s,cards:l},this.viewer.invalidate())}this.positionBars(),this.layoutPins()}grip(t){return this.moving?a`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:m}barArea(){let t=this.renderRoot.querySelector(".hud"),s=t.getBoundingClientRect(),l=s.width/t.offsetWidth||1,o=this.hasAttribute("has-alerts")?48:6;return{scale:l,x:s.left+6*l,y:s.top+o*l,w:s.width-12*l,h:s.height-(o+6)*l}}placeBar(t,s,l){let o=t.getBoundingClientRect(),p=+(t.dataset.dx||0),f=+(t.dataset.dy||0),w=l.x+Math.max(0,l.w-o.width)*s.x/100,e=l.y+Math.max(0,l.h-o.height)*s.y/100;t.dataset.dx=String(p+(w-o.left)/l.scale),t.dataset.dy=String(f+(e-o.top)/l.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let s=this.barArea();for(let l of["identity","context","camera","crumbs","dock"]){let o=this.renderRoot.querySelector("."+l);!o||this.drag?.el===o||(t?.[l]&&o.offsetWidth?this.placeBar(o,t[l],s):o.dataset.dx&&(o.style.translate="",delete o.dataset.dx,delete o.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let s=t.currentTarget,l=s.parentElement,o=l.getBoundingClientRect();s.setPointerCapture(t.pointerId),this.drag={el:l,key:s.dataset.grip,id:t.pointerId,x:t.clientX-o.left,y:t.clientY-o.top}}moveBar(t){let s=this.drag;if(!s||s.id!==t.pointerId)return;let l=this.barArea(),o=s.el.getBoundingClientRect(),p=(f,w)=>Math.round(Math.max(0,Math.min(100,100*f/Math.max(1,w)))*100)/100;s.pos={x:p(t.clientX-s.x-l.x,l.w-o.width),y:p(t.clientY-s.y-l.y,l.h-o.height)},this.placeBar(s.el,s.pos,l)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let s=this.drag;!s||t.pointerId!==s.id||(this.drag=null,!(!s.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(l=>{let o=l.pages.find(p=>p.id===this.pageData.id);o.chrome??={},o.chrome.positions={...o.chrome.positions,[s.key]:s.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t||!this.anchors?.length){this.pinBounds=null;return}let s=this.renderRoot.querySelector(".rack"),l=this.renderRoot.querySelector(".dock"),o=s.offsetTop,p=Array.from(t.children,f=>({button:f,width:f.offsetWidth,height:f.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:p,top:o,bottom:o+s.offsetHeight,dock:l?.offsetWidth?{left:l.offsetLeft,right:l.offsetLeft+l.offsetWidth,top:l.offsetTop,bottom:l.offsetTop+l.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds||!this.anchors?.length)return;let{width:s,height:l,buttons:o,top:p,bottom:f,dock:w}=this.pinBounds,e=[],i=t.controls.view.target.clone(),r=t.labelRoofMeshes();for(let[d,{button:c,width:g,height:u}]of o.entries()){let x=this.anchors[d],y=x?.anchor;if(!y){c.hidden=!0;continue}let T=i.set(y.x,y.y,y.z);if(x.kind==="floor"){let q=t.floorMap.get(this.sceneFloor(x)),z=t.camera.position,K=z.x-y.x,V=z.z-y.z;if(T.y=y.elevation+(q?.y??0)+y.height*.55,!q?.group.visible||T.distanceTo(z)>this.labelSettings.floorPinDistance){c.hidden=!0;continue}let ae=Math.cos(y.angle),j=Math.sin(y.angle),ee=Math.hypot(K,V);if(ee>.001){let Y=K/ee,se=V/ee,ge=Math.min(y.halfX/Math.max(.001,Math.abs(Y*ae+se*j)),y.halfZ/Math.max(.001,Math.abs(se*ae-Y*j)))+1.15;T.x+=ge*Y,T.z+=ge*se,t.buildingBlocked(T,r)&&(T.x+=1.1*Y,T.z+=1.1*se)}}else x.focus||t.raiseBuildingLabel(T,r);let E=!x.focus&&t.buildingBlocked(T,r),v=T.project(t.camera),n=(v.x+1)*s/2,$=(1-v.y)*l/2,C=E||v.z>1||v.z<-1||n<g/2||n>s-g/2||$<p+46||$>f-26||w&&n+g/2>w.left-4&&n-g/2<w.right+4&&$+26>w.top&&$-46<w.bottom||e.some(q=>Math.abs(n-q.x)<(g+q.w)/2+8&&Math.abs($-q.y)<Math.max(u,q.h)+4);if(c.hidden!==C&&(c.hidden=C),!C){e.push({x:n,y:$,w:g,h:u});let q="translate("+Math.round(n)+"px,"+Math.round($)+"px) translate(-50%,-100%)";c.style.transform!==q&&(c.style.transform=q)}}};restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.expanded=new Set,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let s=t.detail;if(!s?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===s.roomId)return;let l=this.targets.find(o=>o.kind==="room"&&this.sceneRoom(o)===s.roomId&&(!s.floorId||this.sceneFloor(o)===s.floorId));l&&(t.stopPropagation(),this.go(l))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let l=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(f=>f.id===t.floorId)?.rooms[0],o=t.planId+":"+t.floorId;return(this.card.hsShownPlan()?.floors??[]).find(f=>f.id===o||l&&f.rooms.some(w=>w.id===t.planId+":"+l.id))?.id??o}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let s=this.card.data.plans.find(o=>o.id===t.planId)?.site,l=(s?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(l)-t.z*Math.sin(l)+(s?.x??0),z:t.x*Math.sin(l)+t.z*Math.cos(l)+(s?.y??0)}}focusBuilding(t,s){let l=s.planId==="main"?"":s.planId+":",o=u=>l?u.startsWith(l):!u.includes(":"),p=t.controls.view.target.clone(),f=p.clone(),w=1/0,e=1/0,i=1/0,r=-1/0,d=-1/0,c=-1/0,g=this.sceneFloor(s);for(let u of t.floors)if(!g||u.floor.id===g){for(let x of u.floor.rooms)if(o(x.id))for(let[y,T]of x.points)w=Math.min(w,y),e=Math.min(e,T),r=Math.max(r,y),d=Math.max(d,T),i=Math.min(i,u.floor.elevation+u.ty),c=Math.max(c,u.floor.elevation+u.ty+u.floor.height)}if(!Number.isFinite(w))return t.fit(650,!0);p.set((w+r)/2,i+(c-i)*.45,(e+d)/2),f.set(r-w,c-i,d-e),t.controls.flyTo({target:p,radius:Math.max(4,t.distanceFor(f)*1.12)},650,!0),t.invalidate()}selectTarget(t){if(this.selection=t??null,!t)return;this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="";let s=new Set(this.expanded);s.add(H({planId:t.planId})),t.floorId&&s.add(H(t)),this.expanded=s}async go(t){if(!t||!this.card)return;let s=this.card;t.kind==="room"&&!s.roomsLocked&&!s._config.floor&&((s.hsPlan??null)!==(t.planId??null)||s._floorId!==this.sceneFloor(t))&&(t=this.targets.find(i=>i.kind==="floor"&&i.planId===t.planId&&i.floorId===t.floorId)??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let l=this.card,o=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),l.touch(),l.hsPlan=t.planId??null;let p=this.sceneFloor(t),f=this.sceneRoom(t),w=this.scenePoint(t);l._floorId=p??l._config.floor??null,l._roomId=t.kind==="room"?f:null,l.roomApplied=!0,l.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await l.updateComplete;let e=l.view3d();await e?.updateComplete;for(let i=0;i<65&&this.isConnected&&this.seq===o;i++){let r=e?.viewer;if(r&&(!p||r.floorMap.has(p))){if(t.world){let d=r.controls.view.target.clone().set(t.x,t.y,t.z);r.controls.flyTo({target:d,radius:10,phi:.58},650),r.invalidate()}else if(t.kind==="device"||t.kind==="heat")r.focus(p,w.x,w.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let d=r.floorMap.get(p)?.floor.rooms.find(g=>g.id===f),c=d?Math.max(...d.points.map(([g,u])=>Math.hypot(g-w.x,u-w.z))):3;r.focus(p,w.x,w.z,.35,null,{radius:Math.max(4.6,c*2.1),phi:.4})}else l.isSite&&t.planId&&(t.kind==="building"||t.kind==="floor")?this.focusBuilding(r,t):r.fit(650,!0);return}await new Promise(d=>setTimeout(d,80))}this.seq===o&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let s=this.viewer;if(!s)return;this.card.touch();let l=s.controls.view;if(t==="fit"){s.fit(550,!0);return}t==="top"?s.controls.flyTo({phi:l.phi<.2?.88:.06},450,!0):s.controls.flyTo({radius:Math.min(s.controls.maxRadius,Math.max(1,l.radius*(t==="plus"?.75:1.33)))},300,!0),s.invalidate()}button(t,s,l){return a`<button
        class="tool"
        aria-label=${s}
        title=${s}
        @click=${l}
      >
        ${k(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(f=>f.kind==="weather"),s=this.hass?.states?.[t?.entityId||F(this.hass)],l=s?.attributes?.temperature,o=s?.state,p=/rain|pour|hail|lightning/.test(o)?"rain":o==="sunny"?"sun":"cloud";return a`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${k(p)}<b
          >${Number.isFinite(l)?Math.round(l)+(s.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${R[o]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,s=this.targets.filter(o=>!t||o.planId===t),l=W(this.query).trim().split(/\s+/).filter(Boolean);return l.length?this.targets.filter(o=>{let p=o.refs??[o.entity],f=W([o.name,...p,...p.map(w=>this.hass?.states?.[w]?.attributes?.friendly_name),o.where,o.kind==="room"?"R\xE4ume":o.kind==="floor"?"Etage":O[o.kind]].join(" "));return l.every(w=>f.includes(w))}).sort((o,p)=>Number(W(p.name).startsWith(l[0]))-Number(W(o.name).startsWith(l[0]))):this.group==="building"?this.targets.filter(o=>o.kind==="building"):this.group==="heat"?this.targets.filter(o=>o.kind==="heat"||o.kind==="device"&&(o.heating||/^(climate|water_heater|valve)\./.test(o.entity)||this.hass?.states?.[o.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(o.entity+" "+o.name))):s.filter(o=>o.kind===this.group)}row(t,s=!1){let l=P(this.hass,t.entity);return a`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":m}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${k(t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!s||t.kind==="building"?a`<small>${t.where}</small>`:m}
        </span>
        ${l?a`<span class="value">${l}</span>`:s?m:k("next")}
      </button>`}branch(t){let s=H(t),l=this.expanded.has(s),o=l?this.targets.filter(f=>f.planId===t.planId&&(t.kind==="building"?f.kind==="floor":f.kind==="room"&&f.floorId===t.floorId)):[],p=()=>{let f=new Set(this.expanded);l?f.delete(s):f.add(s),this.expanded=f};return a`<li>
        <div class="branch">
          ${this.row(t,!0)}
          <button class="tool" data-expand=${t.kind} aria-expanded=${l}
            aria-label=${t.name+(l?" einklappen":" aufklappen")} @click=${p}>${k("next")}</button>
        </div>
        ${l?a`<ul>${o.map(f=>f.kind==="floor"?this.branch(f):a`<li>${this.row(f,!0)}</li>`)}</ul>`:m}
      </li>`}get activePlan(){return this.targets.find(t=>t.kind==="building"&&t.planId===(this.card?.hsPlan??null))}get floors(){return this.targets.filter(t=>t.kind==="floor"&&t.planId===(this.card?.hsPlan??null))}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let s=this.renderRoot.querySelector(".results");s&&(s.scrollTop=0)}sidebar(){let t=this.filters(),s=!!this.query.trim(),l=Object.keys(O).filter(p=>p==="building"||p==="heat"||p==="energy"||this.targets.some(f=>f.kind===p)),o=s?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return a`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${k("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${p=>{this.query=p.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${p=>{p.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):a`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${l.map(p=>a`<button data-group=${p} aria-pressed=${!s&&this.group===p} @click=${()=>this.selectGroup(p)}>${k(p)}${O[p]}</button>`)}
        </div>
        <section class="results">
          ${!s&&this.group==="energy"?a`<div class="energyEmpty" role="status">${k("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:a`<h3 aria-live="polite">${o} <span>${t.length}</span></h3>
              ${t.length?!s&&this.group==="building"?a`<ul class="tree">${t.map(p=>this.branch(p))}</ul>`:t.map(p=>this.row(p)):a`<p>${this.card?.data?.error||(this.card?.data?.building?s?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?m:a`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${k("grid")}Freies Layout${k("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",s=this.effective,l=s.view??{},o=this.card?._config?.room_names??!0,p=[["room_names","Raumnamen",o],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],f=()=>this.popup="";return a`<div class="shade" @click=${f}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",f)}
          </div>
          ${t?a`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?a`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:m}
                    ${p.map(([w,e,i])=>a`<button role="switch" aria-checked=${w==="room_names"?o:l[w]??i} @click=${()=>this.change({view:{[w]:!(w==="room_names"?o:l[w]??i)}})}>${e}<i></i></button>`)}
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
                    @click=${()=>{let w={...this.hostPanel._overrides};delete w[this.widget.id],this.hostPanel._overrides=w,this.home()}}
                  >
                    ${k("reset")}Standard wiederherstellen
                  </button>`:a`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(w=>w.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let s=new Date(this.tick??Date.now()),l=t.showTitle||t.showGreeting,o=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(f=>f.visible&&f.action==="expand"),p=t.showWeather||t.showDate||t.showClock||o;return!l&&!p?m:a`<header data-align=${t.headerAlign}>
        ${l?a`<div class="identity">${this.grip("identity")}
          <span class="logo">${k("home")}</span>
          <div>
            ${t.showGreeting?a`<span class="greeting">${t.greeting}</span>`:m}
            ${t.showTitle?a`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:m}
          </div>
        </div>`:m}
        ${p?a`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?a`<div class="clock">
            ${t.showClock?a`<b>${s.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:m}
            ${t.showDate?a`<span class="date">${s.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:m}
          </div>`:m}
          ${t.showWeather?this.weather():m}
          ${o?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):m}
        </div>`:m}
      </header>`}toolbar(t,s,l=!1){let o=(l?t.cameraButtons:t.buttons).filter(i=>i.visible&&(i.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!o.length)return m;let p=s.view.thermal_mode==="focus",f={explode:!!s.view.explode,roof:!this.card?._floorId&&!p&&s.showRoof!==!1,heat:p,furniture:s.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},w={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!f.explode}})},roof:()=>{let i=!!(this.card?._floorId||this.card?._roomId),r=i||!(this.viewer?.roof?.group.visible??f.roof);r&&i&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:r,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!f.furniture}),heat:()=>this.change({view:{thermal_mode:p?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},e=o.map(({action:i,label:r,icon:d,showLabel:c})=>{let g=i==="expand"&&this.kiosk,u=g?"Kiosk beenden":r,x=i==="roof"&&p;return a`<button data-action=${i} aria-label=${u} ?disabled=${x}
          title=${x?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":u}
          aria-pressed=${i in f?String(f[i]):m}
          @click=${w[i]??(()=>this.camera(i))}>
          ${k(g&&d==="expand"?"shrink":d)}
          ${c?a`<span>${u}</span>`:m}
        </button>`});return l?a`<div class="camera" ?hidden=${!!this.card?._roomId&&s.view.room_panel!==!1}>${this.grip("camera")}${e}</div>`:a`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${e}</footer>`}chromeStyle(t){let s="0 6px 22px #030b1933, 0 2px 5px #02061222",l=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",o=[1,3,5].map(w=>parseInt(l.slice(w,w+2),16)),p=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${o[0]*.299+o[1]*.587+o[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${p};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?s:"none"};--dock-shadow:${t.dockShadow?s:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${l};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=re(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t;let s=this.effective,l=s.view??{},o=this.selection,p=this.card?._roomId&&l.room_panel!==!1,f=this.autoCutaway,w=s.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(E=>E.kind==="building").length>1,e={...s,showRoof:l.roof_mode==="always"?!0:l.roof_mode==="hidden"||f?!1:s.showRoof,view:{studio_transparent:!0,surroundings:!1,...l,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,room_names:w?this.overrides?.[s.id]?.view?.room_names===!0:l.room_names!==!1,markers:w&&l.markers==null?"none":l.markers??"important"}},i=s.planId==="site",r=this.activePlan,d=this.floors.find(E=>E.floorId===o?.floorId)??(this.card?._floorId&&this.floors.find(E=>this.sceneFloor(E)===this.card.currentFloor())),c=i?"Grundst\xFCck":r?.name||"Mein Zuhause",g=i&&r?.planId?r:null,u=o&&(o.kind==="device"||o.kind==="heat"),x=this.targets.filter(E=>E.kind==="building"&&E.planId&&E.anchor);this.anchors=w&&!u?x:t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!u&&!this.card?.roomsLocked&&(!i||g)?this.floors.filter(E=>E.anchor):[];let y=u&&!o.world&&this.viewer?.floorMap.get(this.sceneFloor(o));if(y){let E=this.scenePoint(o);this.anchors=[{...o,anchor:{x:E.x,y:(o.y??0)+y.floor.elevation+y.ty+.35,z:E.z},focus:!0}]}let T=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return a`<div class="shell ${p?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${T} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?a`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:m}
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
              ${this.anchors.map(E=>a`<button data-kind=${E.kind} class=${E.focus?"pin selected":E.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(E)}>${k(E.focus?"mark":E.kind==="floor"?"floor":"building")}<span>${E.name}</span></button>`)}
            </div>
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${k("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${k("home")}<span>${c}</span></button>
                ${g?a`${k("next")}<button @click=${()=>this.go(g)}>${g.name}</button>`:m}
                ${d?a`${k("next")}<button @click=${()=>this.go(d)}>${d.name}</button>`:m}
                ${o&&!["building","floor"].includes(o.kind)?a`${k("next")}<button aria-current="location" @click=${()=>this.go(o)}>${o.name}</button>`:m}
              </div>
              ${this.toolbar(t,e,!0)}
            </div>
            <div class="rack">${this.toolbar(t,e)}</div>
            ${this.notice?a`<span class="notice" role="status">${this.notice}</span>`:m}
            ${u?a`<div class="focusDetail" role="status">
                    ${k(o.kind)}
                    <div class="info"><b>${o.name}</b><small>${o.where}</small></div>
                    <span class="reading"
                      >${(o.refs?.length?o.refs:[o.entity]).map(E=>P(this.hass,E)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>d?this.go(d):this.home())}
                  </div>`:m}
          </div>
        </main>
        ${this.popup?this.inspector():m}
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
        min-height: calc(36px * var(--floor-pin-size));
        font-size: calc(12px * var(--floor-pin-size));
        background: color-mix(in srgb, var(--hs-chrome) var(--floor-pin-alpha), transparent);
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
    `}return customElements.define("homestudio-overview",A),customElements.define("homestudio-map",class extends A{updated(b){super.updated(b),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),k}var ie={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function Me(h,a={}){let S=Math.max(0,Math.min(95,h.roof_fade_start??a.roof_fade_start??25)),m=h.roof_fade_range??a.roof_fade_range??30;return[S,Math.max(S+1,Math.min(100,S+m))]}function be(h,a,S){let m=(M,B)=>Object.entries(M).map(([N,k])=>h`<option value=${N} ?selected=${B===N}>${k}</option>`),I={left:"Links",center:"Mitte",right:"Rechts"};function F(M,B){let N=re(B.chrome,B.widgets),k=_=>M.edit(O=>{let H=O.pages.find(A=>A.id===B.id);H.chrome={...H.chrome,..._}}),W=(_,O)=>h`<label class="check"><input type="checkbox" data-chrome=${_}
      .checked=${N[_]} @change=${H=>k({[_]:H.target.checked})}>${O}</label>`,P=(_,O,H)=>h`<label>${O}<select data-chrome=${_}
      @change=${A=>k({[_]:A.target.value})}>${m(H,N[_])}</select></label>`,D=(_,O,H="px")=>h`<label>${O} · ${N[_]} ${H}
      <input type="range" data-chrome=${_} min=${ne[_][0]} max=${ne[_][1]}
        .value=${String(N[_])} @input=${A=>k({[_]:A.target.valueAsNumber})}></label>`;function L(_){let O=(A,b)=>k({[_]:N[_].map((t,s)=>s===A?{...t,...b}:t)}),H=(A,b)=>{let t=N[_].slice();t.splice(A+b,0,...t.splice(A,1)),k({[_]:t})};return h`
        ${N[_].map((A,b)=>h`<details class="dock-item">
          <summary>${S(A.icon)} ${A.label}${A.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${t=>{let s=t.target.value;O(b,{action:s,...A.label===Z[A.action]?{label:Z[s]}:{},...A.icon===A.action?{icon:s}:{}})}}>${m(Z,A.action)}</select></label>
          <label>Symbol<select @change=${t=>O(b,{icon:t.target.value})}>${m(ce,A.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${A.label} @change=${t=>O(b,{label:t.target.value.trim()||Z[A.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${A.visible} @change=${t=>O(b,{visible:t.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${A.showLabel} @change=${t=>O(b,{showLabel:t.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!b} @click=${()=>H(b,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${b===N[_].length-1} @click=${()=>H(b,1)}>↓</button>
            <button @click=${()=>k({[_]:N[_].filter((t,s)=>s!==b)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${_==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${N[_].length>=12} @change=${A=>{let b=A.target.value;b&&k({[_]:[...N[_],oe(b)]}),A.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${m(Z,"")}</select>
        <button @click=${()=>k({[_]:void 0})}>Standardschaltflächen</button>`}return h`
      <details class="studio-section prefs"><summary>Navigation & Seitenleiste</summary>
        ${D("sidebarWidth","Breite")}
        ${D("pathOpacity","Pfad-Deckkraft","%")}
        ${M.navigationSettings()}
      </details>
      <details class="studio-section prefs"><summary>3D-Beschriftungen</summary>
        ${W("showFloorPins","Etagen-Hologramme anzeigen")}
        ${N.showFloorPins?h`${D("floorPinDistance","Etagen sichtbar bis","m")}${D("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${D("floorPinOpacity","Etagen-Deckkraft","%")}`:a}
        ${D("thermalBadgeDistance","Speicher-Temperaturen sichtbar bis","m")}
        ${D("thermalCardDistance","Speicher-Infokarten sichtbar bis","m")}
        <small>Entfernung zur Kamera; 0 m blendet die jeweiligen Speicheranzeigen aus.</small>
      </details>
      <details class="studio-section prefs"><summary>Kopfbereich</summary>
        ${P("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${W("showTitle","Titel anzeigen")}${W("showKiosk","Kiosktaste anzeigen")}
        ${W("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${N.showGreeting?h`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${N.greeting} @change=${_=>k({greeting:_.target.value})}></label>`:a}
        ${P("headerAlign","Titelposition",I)}
        ${D("headerSize","Gr\xF6\xDFe","%")}${D("headerGap","Randabstand")}
        ${W("headerGlass","Glasfl\xE4che")}${D("headerOpacity","Deckkraft","%")}
        ${W("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${W("showWeather","Wetter anzeigen")}${W("showClock","Uhrzeit anzeigen")}${W("showDate","Datum anzeigen")}
        ${N.showWeather?h`<label>Wetterquelle<select @change=${_=>{let O=_.target.value;M.edit(H=>{let A=H.pages.find(t=>t.id===B.id),b=A.widgets.find(t=>t.kind==="weather");b?b.entityId=O:O&&A.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:O,bounds:{x:0,y:0,width:20,height:20}})})}}>${m({"":"Automatisch",...Object.fromEntries(Object.keys(M.hass.states).filter(_=>_.startsWith("weather.")).map(_=>[_,M.hass.states[_].attributes.friendly_name||_]))},B.widgets.find(_=>_.kind==="weather")?.entityId||"")}</select></label>`:a}
      </details>
      <details class="studio-section prefs"><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!M.moveBars}
          @change=${_=>{M.moveBars=_.target.checked,M.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>k({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${P("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${P("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${P("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${D("dockSize","Symbolgr\xF6\xDFe")}${D("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${N.dockColor}
          @change=${_=>k({dockColor:_.target.value})}></label>
        ${D("dockOpacity","Deckkraft","%")}${D("dockBlur","Glasst\xE4rke")}${W("dockShadow","Schatten")}
        ${L("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${L("cameraButtons")}
      </details>
      <details class="studio-section prefs"><summary>Performance</summary>
        ${W("compactEffects","Glaseffekte reduzieren")}
      </details>`}function R(M,B,N){let k=B.view??{},W=k.roof_mode??(B.showRoof===!1?"hidden":k.roof_fade===!1?"always":"auto"),[P,D]=Me(k,N),L=Object.keys(ie).find(b=>ie[b][0]===P&&ie[b][1]===D-P)??"custom";function _(b,t={}){M.editWidget(B.id,{view:{...k,...b},...t})}function O(b,t){_({roof_mode:"auto",roof_fade:!0,roof_fade_start:b,roof_fade_range:t-b},{showRoof:!0})}function H(b,t){let s=M.cameraElement(B)?.viewer,l=Math.round(s?.roofZoomPercent?.()),o=t.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(l)||s.roomId||s.floorId&&s.floors.length>1){o.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(b?l>95:l<=P){o.textContent=b?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}o.textContent=(b?"Beginn":"Ende")+" bei "+l+" % \xFCbernommen.",b?O(l,l>=D?Math.min(100,l+30):D):O(P,l)}let A=(b,t,s,l,o,p,f,w)=>h`<label>${t} · ${s} ${f}
      <input type="range" data-roof=${b} min=${l} max=${o} step=${p} .value=${String(s)}
        @input=${e=>w(e.target.valueAsNumber)}></label>`;return h`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${b=>{let t=b.target.value;_({roof_mode:t,roof_fade:t==="auto"},{showRoof:t!=="hidden"})}}>${m({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},W)}</select></label>
      ${W==="manual"?h`<label class="check"><input type="checkbox" .checked=${B.showRoof!==!1}
        @change=${b=>_({},{showRoof:b.target.checked})}>Beim Öffnen sichtbar</label>`:a}
      ${W==="auto"?h`
        <label>Zeitpunkt<select data-roof="preset" @change=${b=>{let t=b.target.value;if(t==="custom"){b.target.closest("details").querySelector(".roof-range").open=!0;return}let[s,l]=ie[t];O(s,s+l)}}>${m({...Object.fromEntries(Object.keys(ie).map(b=>[b,b])),custom:"Benutzerdefiniert"},L)}</select></label>
        <div class="fade-strip" style=${"--start:"+P+"%;--end:"+D+"%"}></div>
        <small class="muted">${P} % bis ${D} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${b=>H(!0,b)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${b=>H(!1,b)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${A("roof_fade_start","Beginn",P,0,95,1,"%",b=>O(b,Math.min(100,Math.max(b+1,D))))}
        ${A("roof_fade_end","Ende",D,P+1,100,1,"%",b=>O(P,b))}
        </details>`:a}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${k.roof_animation!==!1}
        @change=${b=>_({roof_animation:b.target.checked})}>Übergang animieren</label>
      ${k.roof_animation===!1?a:h`
        ${A("roof_duration","Dauer",k.roof_duration??600,0,3e3,50,"ms",b=>_({roof_duration:b}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${b=>_({roof_fade_only:b.target.value==="fade"})}>
          ${m({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},k.roof_fade_only?"fade":"lift")}</select></label>
        ${k.roof_fade_only?a:A("roof_lift","Anhebung",k.roof_lift??2.2,0,6,.1,"m",b=>_({roof_lift:b}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let b={...k};for(let t of Object.keys(b))t.startsWith("roof_")&&delete b[t];M.editWidget(B.id,{view:b,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:F,roofFields:R}}var de=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function le(h){return typeof h=="string"&&/^#[0-9a-f]{6}$/i.test(h)?h.toLowerCase():null}function pe(h){return[1,3,5].map(a=>parseInt(h.slice(a,a+2),16))}function G(h,a,S){let m=pe(a);return"#"+pe(h).map((I,F)=>Math.round(I+(m[F]-I)*S).toString(16).padStart(2,"0")).join("")}function ve(h){let a=le(h)??de[0][1],S=de.find(D=>D[1]===a),[m,I,F]=pe(a).map(D=>Math.pow((D/255+.055)/1.055,2.4)),R=.2126*m+.7152*I+.0722*F>.28,M=R?"#ffffff":"#06070a",B=R?"#1e2024":"#f6f8fa",N=S?a:G(a,M,R?.58:.56),k=S?.[2]??G(a,R?"#08080a":"#ffffff",R?.62:.65),W=D=>G(N,B,D),P={base:N,canvas:G(N,M,R?.18:.12),panel:R?G(N,M,.61):W(.046),raised:R?G(N,M,.88):W(.083),field:R?W(.036):G(N,M,.28),fg:B,soft:W(.7),label:W(.81),accent:k,selected:G(N,k,R?.13:.16),line:W(.135),edge:W(.22),glow:G(W(R?.06:.122),k,R?.035:.105),chrome:R?G(N,M,.7):W(.028),hint:W(.6),mark:R?"#ffffff":"#13211e",scheme:R?"light":"dark",gold:R?"#774407":"#f4d492",heat:R?"#954426":"#ffc4a1"};return Object.entries(P).map(([D,L])=>"--hs-"+D+":"+L).join(";")}var U=(h,a)=>Number.isFinite(h)?h:a,J=(h,a,S)=>Math.max(a,Math.min(S,h)),X=h=>Math.round(h*1e4)/1e4;function he(h,a){return{...h.responsive?.[a]??h.bounds}}function Q(h,a){return Number.isFinite(a)&&a>0?Math.round(h/a)*a:h}function te(h,a=0){let S=X(J(Q(U(h.width,10),a),1,100)),m=X(J(Q(U(h.height,10),a),1,100));return{x:X(J(Q(U(h.x,0),a),0,100-S)),y:X(J(Q(U(h.y,0),a),0,100-m)),width:S,height:m}}function xe(h,a,S,m=0){let I=te(h);return{...I,x:X(J(Q(I.x+U(a,0),m),0,100-I.width)),y:X(J(Q(I.y+U(S,0),m),0,100-I.height))}}function we(h,a,S,m=0){let I=te(h);return{...I,width:X(J(Q(I.width+U(a,0),m),1,100-I.x)),height:X(J(Q(I.height+U(S,0),m),1,100-I.y))}}function ye(h,a,S){let m=te(S);return a==="base"?{...h,bounds:m}:{...h,responsive:{...h.responsive,[a]:m}}}function ue(h,a){return!h||typeof h!="object"||!("kind"in h)?!1:h.kind==="page"?"pageId"in h&&typeof h.pageId=="string"&&a.has(h.pageId):h.kind==="more-info"||h.kind==="toggle"||h.kind==="scene"?!("entityId"in h)||typeof h.entityId!="string"||h.entityId.length>255||/\s/.test(h.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(h.entityId)?!1:h.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(h.entityId):h.kind==="scene"?h.entityId.startsWith("scene."):!0:h.kind==="navigate"?"path"in h&&typeof h.path=="string"&&h.path.length<=512&&h.path.startsWith("/")&&!h.path.startsWith("//")&&!/[\\\x00-\x20]/.test(h.path):!1}function ke(h,a={}){return h.widgets.filter(m=>m.kind==="building").length!==1?"free":a.session?a.session:h.presentation==="free"||h.presentation==="overview"?h.presentation:h.widgets.every(m=>["building","clock","weather","settings"].includes(m.kind))&&new Set(h.widgets.map(m=>m.kind)).size===h.widgets.length&&!a.embedded?"overview":"free"}function $e(h){return h.navigation?h.navigation:{position:"bottom",items:h.pages.length>1?h.pages.map(a=>({id:a.id,title:a.title,action:{kind:"page",pageId:a.id}})):[]}}function _e({LitElement:h,html:a,css:S,nothing:m,repeat:I,loadLayout:F,loadPlans:R,loadBuilding:M,errorText:B,resolveProfile:N,gaugePercent:k,parseCardConfig:W,widgetId:P,widgetTitle:D,widgetKinds:L,widgetIcons:_,viewFlags:O,looks:H,translate:A,icon:b,prefix:t="homestudio"}){let{chromeFields:s,roofFields:l}=be(a,m,b);class o extends h{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:i,height:r}=this.frameSize,d=Math.max(1,e.clientWidth-28),c=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,d/i,c/r)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let i of this.page?.widgets??[])i.kind==="building"&&this.catalog(!i.planId||i.planId==="site"?"main":i.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let i=await F(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(i.layout.displayLayout)&&(this._device=i.layout.displayLayout),(this._layout===null||i.revision!==this.revision||e)&&(this._layout=i.layout,this.revision=i.revision,this.hsModes={},this._overrides={},i.layout.pages.some(r=>r.id===this._page)||(this._page=i.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await R(this.hass)).plans)}catch(i){this._error=B(i)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let i=this.pending;if(!i.has(e)){i.add(e);try{let r=await M(this.hass,e);this._catalog={...this._catalog,[e]:r.building}}catch(r){this._error=B(r)}finally{i.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=B(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==t+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(c=>c.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let i=e.find(c=>c.id===this._layout.startPageId)??e[0],r=i.widgets.some(c=>c.kind==="building")?i:e.find(c=>c.widgets.some(g=>g.kind==="building"))??i,d=r.widgets.find(c=>c.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...r,widgets:[d,...["clock","weather","settings"].map(c=>r.widgets.find(g=>g.kind===c)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return N(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let i=JSON.parse(JSON.stringify(this._layout));e(i),this._layout=i,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let i=e?this.past:this.future,r=e?this.future:this.past,d=i.pop();d&&(r.push(this._layout),this._layout=d,this._dirty=!0,this._historyVersion++,d.pages.some(c=>c.id===this._page)||(this._page=d.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let i=e.currentTarget,r=e.clientX,d=this._sideWidth;i.setPointerCapture(e.pointerId);let c=u=>this._sideWidth=Math.max(280,Math.min(560,d+r-u.clientX)),g=()=>{i.removeEventListener("pointermove",c),i.removeEventListener("pointerup",g),i.removeEventListener("pointercancel",g)};i.addEventListener("pointermove",c),i.addEventListener("pointerup",g),i.addEventListener("pointercancel",g)}editWidget(e,i){let r=this.page?.id;if(i.view||"showRoof"in i||"showFurniture"in i){let d={...this._overrides};delete d[e],this._overrides=d}this.edit(d=>{let c=d.pages.find(g=>g.id===r);if(c)if(this.singleDashboard&&!c.widgets.some(g=>g.id===e)){let g=this.page.widgets.find(u=>u.id===e);g&&c.widgets.push({...g,...i})}else c.widgets=c.widgets.map(g=>g.id===e?{...g,...i}:g)})}position(e,i){let r=this.page?.id;this.edit(d=>{let c=d.pages.find(x=>x.id===r),g=c?.widgets.find(x=>x.id===e);if(!g)return;let u=this.device==="desktop"&&!g.responsive?.desktop?"base":this.device;c.widgets=c.widgets.map(x=>x.id===e?ye(x,u,i):x),c.presentation="free",this.hsModes&&delete this.hsModes[r]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(g=>g.kind===e)))return;let i=P(),r=this.page.id,d=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},c={id:i,kind:e,title:D(e),bounds:d,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(g=>{let u=g.pages.find(x=>x.id===r);u?.widgets.push(c),u?.chrome&&e==="weather"&&(u.chrome.showWeather=!0),u?.chrome&&e==="clock"&&(u.chrome.showClock=u.chrome.showDate=!0),u&&!this.singleDashboard&&u.presentation!=="overview"&&(u.presentation="free")}),this._selected=i,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,i=P(),r=(g,u,x,y)=>({x:g,y:u,width:x,height:y}),d=(g,u,x,y,T={})=>({id:P(),kind:g,title:u,bounds:x,responsive:{phone:y},...T}),c=[d("building","Haus",r(28,0,72,100),r(0,15,100,67),{id:i,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),d("clock","Uhr",r(0,0,28,30),r(0,0,50,15)),d("weather","Wetter",r(0,30,28,35),r(50,0,50,15)),d("settings","Haussteuerung",r(0,65,28,35),r(0,82,100,18),{targetWidgetId:i})];this.edit(g=>{let u=g.pages.find(x=>x.id===e);u.presentation="free",u.widgets=c}),this._selected=i,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=P();this.edit(i=>i.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(i=>{i.pages=i.pages.filter(r=>r.id!==e),i.startPageId===e&&(i.startPageId=i.pages[0].id);for(let r of i.pages)for(let d of r.widgets)d.targetPageId===e&&(d.targetPageId=i.startPageId),d.action?.kind==="page"&&d.action.pageId===e&&(d.action={kind:"page",pageId:i.startPageId});i.navigation&&(i.navigation.items=i.navigation.items.filter(r=>r.action.kind!=="page"||r.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,i,r){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let d=this.renderRoot.querySelector(".canvas");d&&(this._selected=i.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:i.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:d.getBoundingClientRect(),bounds:{...he(i,this.device)},resize:r},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let i=this.drag;if(!i||i.pointer!==e.pointerId||!i.rect.width||!i.rect.height)return;let r=(e.clientX-i.x)/i.rect.width*100,d=(e.clientY-i.y)/i.rect.height*100,c=this._snap?2:0;this.position(i.id,i.resize?we(i.bounds,r,d,c):xe(i.bounds,r,d,c))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return le(this._layout?.background)||"#101827"}hsSetColor(e){let i=le(e);this.canEdit&&this.localName===t+"-dashboard-editor"&&i&&i!==this.hsColor&&this.edit(r=>r.background=i)}hsChooseColor(){if(!this.canEdit||this.localName!==t+"-dashboard-editor")return m;let e=this.hsColor;return a`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${de.map(([i,r,d])=>a`<button class="hs-sample" aria-pressed=${e===r} @click=${()=>this.hsSetColor(r)}><span class="hs-paint" style=${"background:"+r+";color:"+d}><i></i></span>${i}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${i=>this.hsSetColor(i.target.value)}></label></section>`}hsFreeHeader(e){return a`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(i=>i.kind==="building").length===1?a`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${b("building")}<span>Hausansicht</span></button>`:m}
        ${this.setKiosk||this.editing?a`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${b(this.kioskActive?"shrink":"expand")}</button>`:m}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let i=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return a`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let r=this.page.widgets.find(y=>y.kind==="building"),d=this.effectiveWidget(r),c=(y,T,E,v)=>a`<button ?disabled=${this.canEdit} aria-label=${y} title=${y} aria-pressed=${E==null?m:String(E)} @click=${v}>${b(T)}<span>${y}</span></button>`,g=y=>this.updateView(r,y),u=d.view?.thermal_mode==="focus",x=i()?.autoCutaway?!1:d.showRoof!==!1;return a`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>i()?.home()}>${b("reset")}</button></div><div class="hs-tiles">
        ${c("Dach","roof",x,()=>{let y=i();y&&(y.roofAuto=!1),g({showRoof:!x})})}
        ${c("M\xF6bel","furniture",d.showFurniture!==!1,()=>g({showFurniture:d.showFurniture===!1}))}
        ${c("W\xE4rme","heat",u,()=>g({view:{thermal_mode:u?"normal":"focus"}}))}
        ${c("Ansicht","settings",null,()=>i()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?a`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>i()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(i=>["building","clock","weather","settings"].includes(i.kind)&&!i.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(i=>i.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let i=this.hsModes?.[e.id];if(!i&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{i=localStorage.getItem(this.hsOverviewKey(e))}catch{}return ke(e,{embedded:this.localName===t+"-dashboard-card",session:i==="free"||i==="overview"?i:void 0})==="overview"}hsToggleOverview(e,i){if(this.canEdit||this.singleDashboard)return;let r=i?"overview":"free";if((this.hsModes??={})[e.id]=r,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),r)}catch{}this.requestUpdate()}setPresentation(e,i){this.hsModes&&delete this.hsModes[e],this.edit(r=>{r.pages.find(d=>d.id===e).presentation=i})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!ue(e,new Set(this._layout.pages.map(i=>i.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let i=this.hass?.states[e.entityId];if(!i||i.state==="unavailable"||e.kind==="toggle"&&i.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let r=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(r,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(d=>this._error=B(d))}catch(d){this._error=B(d)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,i){let r=Object.keys(this.hass?.states??{}).filter(x=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(x)).sort(),d=r.filter(x=>/^(?:light|switch|fan|input_boolean)\./.test(x)),c=r.filter(x=>x.startsWith("scene.")),g=x=>x==="toggle"?d:x==="scene"?c:r,u=x=>{ue(x,new Set(this._layout.pages.map(y=>y.id)))?(this._error="",i(x)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return a`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${x=>{let y=x.target.value;y==="page"&&u({kind:y,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(y)&&g(y).length&&u({kind:y,entityId:g(y)[0]}),y==="navigate"&&u({kind:y,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!r.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!d.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!c.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?m:a`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${x=>u({kind:"page",pageId:x.target.value})}>${this._layout.pages.map(x=>a`<option value=${x.id} ?selected=${x.id===e.pageId}>${x.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?a`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${x=>u({kind:e.kind,entityId:x.target.value})}>${[...new Set([e.entityId,...g(e.kind)])].map(x=>a`<option value=${x} ?selected=${x===e.entityId}>${this.hass?.states[x]?.attributes.friendly_name??x} · ${x}</option>`)}</select></label>`:a`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${x=>u({kind:"navigate",path:x.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let i=e.currentTarget,r=i.parentElement,d=r.parentElement.getBoundingClientRect(),c=r.getBoundingClientRect(),g=e.clientX-c.x,u=e.clientY-c.y,x=(T,E)=>Math.round(1e4*Math.max(0,Math.min(1,T/Math.max(1,E))))/100,y;i.setPointerCapture(e.pointerId),i.onpointermove=T=>{let E=r.getBoundingClientRect();y={x:x(T.clientX-g-d.x,d.width-E.width),y:x(T.clientY-u-d.y,d.height-E.height)},r.style.cssText=this.navStyle(y)},i.onlostpointercapture=T=>{i.onpointermove=i.onlostpointercapture=null,y&&this.edit(E=>{let v=E.pages.find(n=>n.id===this.page.id);v.chrome??={},v.chrome.positions={...v.chrome.positions,navigation:y}})}}renderNavigation(e){return e.items.length?a`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?a`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:m}${e.items.map(i=>{let r=i.action.kind==="page"&&i.action.pageId===this.page?.id;return a`<button class=${r||this.actionPressed(i.action)?"active":""} aria-current=${r?"page":m} aria-pressed=${i.action.kind==="toggle"?String(this.actionPressed(i.action)):m} aria-label=${i.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(i.action)}>${i.icon?a`<ha-icon icon=${i.icon}></ha-icon>`:m}<span>${i.title}</span></button>`})}</nav>`:m}navigationSettings(){let e=this._layout.navigation,i=c=>this.edit(g=>c(g.navigation)),r=(c,g)=>i(u=>{u.items=u.items.map(x=>x.id===c?{...x,...g}:x)}),d=(c,g)=>i(u=>{let x=c+g;x>=0&&x<u.items.length&&([u.items[c],u.items[x]]=[u.items[x],u.items[c]])});return a`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${c=>this.edit(g=>{c.target.value==="auto"?delete g.navigation:g.navigation={position:"bottom",items:this.singleDashboard?[]:g.pages.slice(0,12).map(u=>({id:u.id,title:u.title,action:{kind:"page",pageId:u.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?a`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${c=>i(g=>g.position=c.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([c,g])=>a`<option value=${c} ?selected=${c===e.position}>${g}</option>`)}</select></label>
      ${e.items.map((c,g)=>a`<details class="nav-item"><summary>${c.title}</summary><label>Titel<input maxlength="120" .value=${c.title} @change=${u=>r(c.id,{title:u.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${c.icon??""} @change=${u=>r(c.id,{icon:u.target.value.trim()})}></label>${this.actionFields(c.action,u=>r(c.id,{action:u}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${g===0} @click=${()=>d(g,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${g===e.items.length-1} @click=${()=>d(g,1)}>↓</button><button class="danger" @click=${()=>i(u=>u.items=u.items.filter(x=>x.id!==c.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>i(c=>c.items.push({id:P(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:m}</section>`}effectiveWidget(e){let i=this._overrides[e.id];return i?{...e,...i,view:{...e.view,...i.view}}:e}updateView(e,i){let r=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...r,...i,view:{...r?.view,...i.view}}}}themeOptions(e){let i=!e.planId||e.planId==="site"?"main":e.planId,r=this._catalog[i]?.settings.styles_custom??[],d=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...H.map(c=>[c.id,c.name??A(this.hass,`style_${c.id}`)]),...r.map(c=>[c.id,c.name])]);for(let c of[e.view?.theme,e.view?.zoom_style])c&&!d.has(c)&&d.set(c,c);return[...d.entries()]}settingsWidget(e){let i=this.page?.widgets.find(u=>u.id===e.targetWidgetId&&u.kind==="building")??this.page?.widgets.find(u=>u.kind==="building");if(!i)return a`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let r=this.effectiveWidget(i),d=r.view??{},c=u=>this.updateView(i,{view:u}),g=(u,x,y)=>a`<button class=${x?"active":""} ?disabled=${this.canEdit} @click=${y}>${u}</button>`;return a`<div class="control-card"><b>${e.title}</b>
      <div class="add">${g("Dach",r.showRoof!==!1,()=>this.updateView(i,{showRoof:r.showRoof===!1}))}${g("M\xF6bel",r.showFurniture!==!1,()=>this.updateView(i,{showFurniture:r.showFurniture===!1}))}
      ${g("Wetter",d.weather!==!1,()=>c({weather:d.weather===!1}))}
      ${g("W\xE4rme-Fokus",d.thermal_mode==="focus",()=>c({thermal_mode:d.thermal_mode==="focus"?"normal":"focus"}))}
      ${g("W\xE4rme sichtbar",d.thermal_mode!=="off",()=>c({thermal_mode:d.thermal_mode==="off"?"normal":"off"}))}
      ${g("Namen",d.room_names!==!1,()=>c({room_names:d.room_names===!1}))}
      ${g("Umgebung",d.surroundings!==!1,()=>c({surroundings:d.surroundings===!1}))}
      ${g("Etagen",d.explode===!0,()=>c({explode:!d.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let u={...this._overrides};delete u[i.id],this._overrides=u}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let i=(e.entities??[]).filter(Boolean);return i.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:i,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:i,show_header_toggle:!1}:null}showWidget(e){let i=e.entityId?this.hass?.states[e.entityId]:void 0,r=i?.state??"\u2013",d=String(i?.attributes.unit_of_measurement??""),c=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?a`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(g=>g.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:a`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return a`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):m} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:m}<span>${c||"Weiter"}</span></button>`;if(e.kind==="clock"){let g=new Date(this._time);return a`<div class="studio-clock"><div class="clock-digits">${g.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${g.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return a`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let g=Number(r),u=e.min??0,x=e.max??100,y=k(g,u,x);return a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:m}<div class="gauge" style=${"--gauge:"+y+"%"}><div class="widget-value">${r} ${d}</div></div><div class="gauge-range">${u} · ${x}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let g=this.cardConfig(e);return this.canEdit?a`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${c}</b><small>${g?String(g.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:g?a`<homestudio-studio-native .hass=${this.hass} .config=${g}></homestudio-studio-native>`:a`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?a`<div class="widget-content">${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:m}${e.showTitle!==!1?a`<small>${c}</small>`:m}<div class="widget-value">${r} ${d}</div></div>`:a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:m}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(r=>r.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let i=this.cameraElement(e),r=i?.currentView?.();if(!r||![r.theta,r.phi,r.radius,r.target?.x,r.target?.y,r.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let d=i.floorId??null;if(i.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===i.roomId)||e.floorId&&d!==e.floorId||!e.floorId&&d&&i.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:r,start_floor:d}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return a`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let i=(n,$,C)=>a`<label>${n}<input .value=${$} @change=${q=>C(q.target.value)}></label>`,r=(n,$,C,q)=>a`<label>${n}<select .value=${$} @change=${z=>q(z.target.value)}>${C.map(([z,K])=>a`<option value=${z} ?selected=${z===$}>${K}</option>`)}</select></label>`,d=n=>this.editWidget(e.id,n),c=he(e,this.device),g=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],u=e.view??{},x=e.appearance??{},y=n=>d({view:{...u,...n}}),T=n=>d({appearance:{...x,...n}}),E=(n,$,C)=>a`<label class="check"><input type="checkbox" .checked=${$} @change=${q=>C(q.target.checked)}>${n}</label>`,v=(n,$,C,q,z,K)=>a`<label>${n} · ${$}<input type="range" min=${C} max=${q} step=${z} .value=${String($)} @change=${V=>K(Number(V.target.value))}></label>`;return a`<h3>${D(e.kind)}</h3>
      ${i("Titel",e.title,n=>d({title:n.slice(0,120)}))}
      ${e.kind==="text"?i("Text",e.text??"",n=>d({text:n.slice(0,2e3)})):m}
      ${E("Titel anzeigen",e.showTitle!==!1,n=>d({showTitle:n}))}
      ${e.kind==="sensor"?i("Icon (mdi:...)",e.icon??"",n=>d({icon:n.slice(0,100)})):m}
      ${e.kind==="gauge"?a`<div class="numbers">${i("Minimum",String(e.min??0),n=>{let $=Number(n);Number.isFinite($)&&d({min:$})})}${i("Maximum",String(e.max??100),n=>{let $=Number(n);Number.isFinite($)&&d({max:$})})}</div>`:m}
      ${e.kind==="entities"||e.kind==="chart"?a`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${n=>d({entities:n.target.value.split(/[\n,]+/).map($=>$.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${n=>{let $=n.target.value;$&&d({entities:[...new Set([...e.entities??[],$])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(n=>a`<option value=${n}>${this.hass.states[n]?.attributes.friendly_name??n} · ${n}</option>`)}</select></label>`:m}
      ${e.kind==="ha-card"?a`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${n=>{try{d({cardConfig:W(n.target.value)}),this._error=""}catch($){this._error=B($)}}}></textarea></label><div class="add"><button @click=${()=>d({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(n=>n.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>d({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>d({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>d({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:m}
      ${e.kind==="settings"?a`${r("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(n=>n.kind==="building").map(n=>[n.id,n.title])],n=>d({targetWidgetId:n||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:m}
      ${e.kind==="navigation"?a`${i("Icon (mdi:...)",e.icon??"",n=>d({icon:n.slice(0,100)}))}${this.actionFields(this.widgetAction(e),n=>d({action:n,targetPageId:void 0}))}`:m}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?a`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${n=>d({entityId:n.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(n=>e.kind!=="weather"||n.startsWith("weather.")).sort().map(n=>a`<option value=${n}>${this.hass.states[n]?.attributes.friendly_name??n}</option>`)}</datalist>`:m}
      ${e.kind==="building"?a`${r("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(n=>n.id!=="main").map(n=>[n.id,n.name??n.id]),["site","Gesamtes Grundst\xFCck"]],n=>d({planId:n,floorId:void 0,roomIds:[],view:{...u,start_view:null,start_floor:null}}))}
        ${g&&e.planId!=="site"?a`${r("Etage",e.floorId??"",[["","Alle Etagen"],...g.floors.map(n=>[n.id,n.name])],n=>d({floorId:n||void 0,roomIds:[],view:{...u,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${n=>d({roomIds:Array.from(n.target.selectedOptions,$=>$.value),view:{...u,start_view:null,start_floor:null}})}>${g.floors.filter(n=>!e.floorId||n.id===e.floorId).flatMap(n=>n.rooms.map($=>a`<option value=${$.id} ?selected=${e.roomIds?.includes($.id)}>${$.name} · ${n.name}</option>`))}</select></label>`:m}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${n=>d({showFurniture:n.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${E("Haus freistellen (Himmel und Raster ausblenden)",u.studio_transparent===!0,n=>{d({transparent:n?!0:e.transparent,view:{...u,studio_transparent:n}})})}
<label>Automatisch zur Startansicht zurück</label>
${r("Nach Inaktivit\xE4t",String(u.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],n=>y({idle_return:Number(n)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${u.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?a`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:a`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!u.start_view} @click=${()=>{y({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${r("Stil",u.theme??"neon",this.themeOptions(e),n=>y({theme:n}))}
      ${r("Stil beim Zoomen",u.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([n])=>n!=="auto"&&n!=="house")],n=>y({zoom_style:n}))}
      ${r("W\xE4rmedarstellung",u.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],n=>y({thermal_mode:n}))}
      ${r("Qualit\xE4t",u.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],n=>y({quality:n}))}
      ${r("W\xE4nde",u.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],n=>y({walls:n}))}
      ${r("Etagenansicht",u.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],n=>y({floor_stack:n}))}
      ${r("Ger\xE4tesymbole",u.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],n=>y({markers:n}))}
      ${r("Raumwerte",u.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],n=>y({heatmap:n}))}
      ${r("Wetterentit\xE4t",u.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(n=>n.startsWith("weather.")).map(n=>[n,n])],n=>y({weather_entity:n}))}
      <label>Akzentfarbe<input type="color" .value=${u.accent??"#37e0ff"} @change=${n=>y({accent:n.target.value})}></label>
      ${O.filter(([n])=>n!=="roof_fade").map(([n,$,C])=>E($,typeof u[n]=="boolean"?!!u[n]:C,q=>y({[n]:q})))}
      </details>${l(this,e,g?.settings)}
      `:m}
      ${this.singleDashboard?m:a`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${n=>d({transparent:n.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${x.background??"#182535"} @change=${n=>T({background:n.target.value})}></label><label>Schriftfarbe<input type="color" .value=${x.color??"#e4eefb"} @change=${n=>T({color:n.target.value})}></label></div>
      ${v("Ecken",x.radius??20,0,40,1,n=>T({radius:n}))}
      ${v("Schriftfaktor",x.fontScale??1,.5,2.5,.1,n=>T({fontScale:n}))}
      ${v("Hintergrund-Deckkraft",x.opacity??.85,0,1,.05,n=>T({opacity:n}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(n=>a`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[n]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(c[n]*10)/10)} @change=${$=>{let C=$.target.valueAsNumber;Number.isFinite(C)&&this.position(e.id,{...c,[n]:C})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?a`<button @click=${()=>{let n={...e.responsive};delete n[this.device],d({responsive:n})}}>Desktop-Position übernehmen</button>`:m}
      <div class="add"><button @click=${()=>this.position(e.id,{...c,x:(100-c.width)/2,y:(100-c.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let n=P(),$=this.page.id,C=JSON.parse(JSON.stringify(e));if(C.id=n,C.bounds=te({...C.bounds,x:C.bounds.x+2,y:C.bounds.y+2}),C.responsive)for(let q of Object.keys(C.responsive)){let z=C.responsive[q];z&&(C.responsive[q]=te({...z,x:z.x+2,y:z.y+2}))}this.edit(q=>q.pages.find(z=>z.id===$)?.widgets.push(C)),this._selected=n}}>Duplizieren</button><button @click=${()=>{let n=this.page.id;this.edit($=>{let C=$.pages.find(z=>z.id===n).widgets,q=C.findIndex(z=>z.id===e.id);C.push(...C.splice(q,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let n=this.page.id;this.edit($=>{let C=$.pages.find(q=>q.id===n);C.widgets=C.widgets.filter(q=>q.id!==e.id),C.chrome&&e.kind==="weather"&&(C.chrome.showWeather=!1),C.chrome&&e.kind==="clock"&&(C.chrome.showClock=C.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,i=this.page;if(!e||!i)return a`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let r=this.canEdit,d=this.singleDashboard||!r&&this.hsUseOverview(i),c=!d,g=i.widgets.find(v=>v.kind==="building"),u=$e(e),x=this.singleDashboard?{...u,items:(e.navigation?.items??[]).filter(v=>v.action.kind!=="page"||v.action.pageId===i.id)}:u,y=this.frameSize,T=this._frameScale,E=this.editing?`width:${y.width*T}px;height:${y.height*T}px;--frame-width:${y.width}px;--frame-height:${y.height}px;--frame-scale:${T}`:"";return a`<div class="root ${r?"editing":""}" style=${ve(this.hsColor)}>
      ${this.editing?a`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?a`<select aria-label="Vorschauformat" .value=${this._device} @change=${v=>this._device=v.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:m}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:m}
      ${this._error?a`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:m}
      ${r?a`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(v=>a`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:m}
      <main>
        <div class="workspace ${this.editing?r?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${E}>
          <div class="display-frame ${this.editing?this.device:""} ${c?"free-view":""}">
            ${c?this.hsFreeHeader(i):m}
            <div class="display-body nav-${x.position}">
          <div class="canvas ${c&&this.hsAutoStack(i)&&!r?"stacked":""} ${c&&r&&this._grid?"grid-on":""}" @pointerdown=${()=>{c&&r&&(this._selected="",this._inspectorTab="cards")}}>
            ${d?a`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${i} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:I(i.widgets,v=>v.id,v=>{let n=he(v,this.device);return a`<article class=${"widget widget-"+v.kind+" "+(v.transparent?"transparent ":"")+(r&&v.id===this._selected?"selected":"")} style=${`left:calc(${n.x}% + var(--hs-gap,0px));top:calc(${n.y}% + var(--hs-gap,0px));width:calc(${n.width}% - 2 * var(--hs-gap,0px));height:calc(${n.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${v.appearance?.background??"var(--hs-panel)"} ${Math.round((v.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${v.appearance?.color??"var(--hs-fg)"};--studio-radius:${v.appearance?.radius??20}px;--studio-font:${v.appearance?.fontScale??1}`} @pointerdown=${$=>{r&&($.stopPropagation(),this._selected=v.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(v)}
              ${r?a`<button class="drag" aria-label="Element verschieben" @pointerdown=${$=>this.begin($,v,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${v.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${$=>this.begin($,v,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:m}
            </article>`})}
            ${r&&!i.widgets.length?a`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:m}
          </div>
          ${this.renderNavigation(x)}
          </div>
          </div>
          </div>
        </div>
        ${r?a`<div class="side-grip" @pointerdown=${v=>this.resizeSide(v)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([v,n])=>a`<button class=${this._inspectorTab===v?"active":""} @click=${()=>this._inspectorTab=v}>${n}</button>`)}</div>${this._inspectorTab==="page"?a`<h3>Dashboard-Einstellungen</h3><label>Name<input .value=${i.title} maxlength="120" @change=${v=>this.edit(n=>{n.pages.find($=>$.id===i.id).title=v.target.value||"Seite"})}></label>
          ${this.singleDashboard?a`
            ${s(this,i)}
            <button class="model-link" @click=${()=>{this._selected=g.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell →</button>
            ${l(this,g,this._catalog[g.planId==="site"?"main":g.planId]?.settings)}
          `:this.navigationSettings()}
          ${this.hsChooseColor()}
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${v=>this.edit(n=>n.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>a`<option value=${v} ?selected=${v===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===!0} @change=${v=>this.edit(n=>n.kiosk=v.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?a`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${L.filter(([v])=>!this.singleDashboard||["clock","weather"].includes(v)&&!i.widgets.some(n=>n.kind===v)).map(([v,n])=>a`<button @click=${()=>this.add(v)}><ha-icon icon=${"mdi:"+_[v]}></ha-icon><span>${n}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${i.widgets.map(v=>a`<button class="layer-row" @click=${()=>{this._selected=v.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+_[v.kind]}></ha-icon>${v.title}</button>`)} `:this.inspector()}</aside>`:m}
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

  `}customElements.get(t+"-dashboard-editor")||customElements.define(t+"-dashboard-editor",o);class p extends o{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(t+"-dashboard-panel")||customElements.define(t+"-dashboard-panel",p);class f extends o{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(t+"-dashboard-card")||customElements.define(t+"-dashboard-card",f)}function ze(h,a){let S=(a.angle+(h.rotation??0))*Math.PI/180,m=h.diameter/2+.1;return{x:h.x+Math.sin(S)*m,z:h.z+Math.cos(S)*m,y:h.y+h.height*a.height/100+(h.kind==="solar_thermal"?Math.cos(a.angle*Math.PI/180)*m*Math.tan((h.pitch??0)*Math.PI/180):0),port:h.id+":"+a.id}}function Ie(h,a){if(!h.length)return null;let S=h.slice(1).map((I,F)=>Math.hypot(I.x-h[F].x,I.y-h[F].y,I.z-h[F].z)),m=Math.min(1,Math.max(0,Number.isFinite(a)?a:0))*S.reduce((I,F)=>I+F,0);for(let I=0;I<S.length;I++){let F=S[I];if(F>1e-9&&m<=F+1e-9){let R=h[I],M=h[I+1],B=Math.min(1,m/F);return{x:R.x+(M.x-R.x)*B,y:R.y+(M.y-R.y)*B,z:R.z+(M.z-R.z)*B,dx:(M.x-R.x)/F,dy:(M.y-R.y)/F,dz:(M.z-R.z)/F}}m-=F}return{...h[h.length-1],dx:0,dy:1,dz:0}}var Pe=h=>JSON.stringify([h.plan,h.floor,h.tank,h.port]);function Se(h,a){let S={ports:[],tanks:[],rooms:[],local:[]},m=[{id:"main",building:h,site:{on:!0,x:0,y:0,rot:0}},...a.filter(I=>I.site?.on&&I.building)];for(let I of m){if(!I.building||!I.site)continue;let F=I.site,R=F.rot*Math.PI/180,M=Math.cos(R),B=Math.sin(R),N=(k,W)=>({x:k*M-W*B+F.x,z:k*B+W*M+F.y});for(let k of I.building.floors){for(let P of k.rooms??[])S.rooms.push({plan:I.id,floor:k.id,name:P.name,points:P.points.map(([D,L])=>N(D,L))});let W=new Map;for(let P of k.thermal?.tanks??[]){let D={...N(P.x,P.z),plan:I.id,floor:k.id,floorName:k.name,tank:P.id,name:P.name,kind:P.kind??"storage",diameter:P.diameter,elevation:k.elevation,y:k.elevation+P.y,ports:[]};for(let L of P.ports??[]){let _={plan:I.id,floor:k.id,tank:P.id,port:L.id},O=ze(P,L),H=O.y,A={...N(O.x,O.z),y:k.elevation+H},b={ref:_,key:Pe(_),point:A,role:L.role,name:L.name,tankName:P.name,floorName:k.name,height:L.height,angle:((L.angle+(P.rotation??0)-F.rot)%360+360)%360,localHeight:H};S.ports.push(b),D.ports.push(b),W.set(P.id+":"+L.id,A)}S.tanks.push(D)}for(let P of k.thermal?.pipes??[])S.local.push({role:P.role,points:P.points.map(D=>(D.port?W.get(D.port):void 0)??{...N(D.x,D.z),y:k.elevation+D.y})})}}return S}function Qe(h){let a,S=fe({...h,icon:m=>a(m)});a=me({...h,weatherNames:S.weatherNames,hsHeatCatalog:Se,hsPipeAt:Ie}),_e({...h,...S,icon:a,prefix:"hs3d"})}export{Qe as registerDashboard};
