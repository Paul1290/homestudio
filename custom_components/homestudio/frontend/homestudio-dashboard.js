function ge({LitElement:c,html:s,css:M,nothing:g,weatherEntity:D,icon:A}){var C={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function S(l){let u=l.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),b=u.length?Math.min(...u):0,$=u.length?Math.max(...u):1;return{min:b,span:Math.max(1,$-b)}}function P(l){return C[l]?.[0]??"weather-cloudy-alert"}function q(l){return/sunny|partlycloudy/.test(l??"")?"sun":/rain|lightning|hail/.test(l??"")?"rain":/snow/.test(l??"")?"snow":"cloud"}class k extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let u of this._unsubs)Promise.resolve().then(()=>u()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let u=this.widget?.entityId||this.hass&&D(this.hass),b=this.hass?.connection,$=u&&this.hass?.states?.[u];if(!u||!b||!$){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number($.attributes?.supported_features??0),i=u+":"+e;if(i===this._key&&b===this._conn)return;this.stopForecasts(),this._conn=b,this._key=i,this._forecasts={};let n=this._generation;for(let[p,h]of[["daily",1],["hourly",2]])e&&!(e&h)||Promise.resolve().then(()=>b.subscribeMessage(f=>{if(n===this._generation&&this.isConnected){let m=f?.forecast??f?.event?.forecast;Array.isArray(m)&&(this._forecasts={...this._forecasts,[p]:m})}},{type:"weather/subscribe_forecast",entity_id:u,forecast_type:p})).then(f=>{if(n!==this._generation||!this.isConnected)return f();this._unsubs.push(f)}).catch(()=>{})}render(){let u=this.widget??{},b=u.entityId||this.hass&&D(this.hass),$=b&&this.hass?.states?.[b],e=$?.attributes??{},i=$?.state??"",n=this.hass?.language||"de",p=e.temperature_unit??"\xB0C",h=(x,o="\xB0")=>Number.isFinite(x)?Math.round(x)+o:"\u2013",f=x=>customElements.get("ha-icon")?s`<ha-icon class=${"wx-icon "+q(x)} icon=${"mdi:"+P(x)}></ha-icon>`:s`<span class="wx-icon symbol">${A(/rain|pour|hail|lightning/.test(x)?"rain":x==="sunny"?"sun":"cloud")}</span>`,m=(x,o)=>{let z=new Date(x);return Number.isFinite(z.getTime())?z.toLocaleString(n,o):"\u2013"},v=(this._forecasts.daily??[]).slice(0,5),_=(this._forecasts.hourly??[]).slice(0,6),T=S(v),y=Number.isFinite(e.temperature);return s`<section class="wx-card">${u.showTitle!==!1?s`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:g}<div class="current">${f(i)}<div class="reading"><strong>${y?h(e.temperature):"\u2013"}</strong><span>${C[i]?.[1]??"Keine Wetterdaten"} ${y&&p!=="\xB0C"?p:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?s`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:g}${Number.isFinite(e.wind_speed)?s`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:g}</div>
 ${_.length?s`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${_.map(x=>s`<div><span>${m(x.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${f(x.condition)}<b>${h(x.temperature)}</b></div>`)}</div></div>`:g}
 ${v.length?s`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${v.map(x=>{let o=x.temperature,z=x.templow,N=Number.isFinite(o)&&Number.isFinite(z),I=Math.min(z,o),R=Math.max(z,o),j=N?Math.max(0,Math.min(100,(I-T.min)/T.span*100)):0,V=N?Math.max(0,Math.min(100-j,(R-I)/T.span*100)):0;return s`<div class="day"><span>${m(x.datetime,{weekday:"short"})}</span>${f(x.condition)}<b class="low">${h(z)}</b><div class="track">${N?s`<i style=${"left:"+j+"%;width:"+V+"%"}></i>`:g}</div><b>${h(o)}</b></div>`})}</div>`:g}</section>`}static styles=M`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",k);var F=class extends c{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return s`<div class="native-host"></div>${this._error?s`<p>${this._error}</p>`:g}`}updated(){this.card&&(this.card.hass=this.hass);let l=JSON.stringify(this.config);l!==this.key&&(this.key=l,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let l=++this.generation;this._error="";let u=this.renderRoot.querySelector(".native-host");if(u){u.replaceChildren(),this.card=void 0;try{let b=window.loadCardHelpers;if(!b)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let $=await(await b()).createCardElement(this.config);if(l!==this.generation||!this.isConnected)return;this.card=$,$.hass=this.hass,u.append($)}catch(b){l===this.generation&&(this._error=String(b.message??b))}}}static styles=M`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",F);function E(l,u,b){return b==="desktop"||b==="tablet"||b==="phone"?b:l==="auto"?u:l??"tablet"}function W(l,u,b){return Number.isFinite(l)&&b>u?Math.max(0,Math.min(100,(l-u)/(b-u)*100)):0}function B(l){let u=JSON.parse(l);if(!u||typeof u!="object"||Array.isArray(u)||typeof u.type!="string"||!u.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(u.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return u}var H=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],L=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],G={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},w=l=>H.find(([u])=>u===l)?.[1]??l,t=()=>"w_"+Math.random().toString(36).slice(2,12),a=l=>String(l?.message??l),d=l=>l.callWS({type:"homestudio/dashboard/get"}),r=class extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let l=Math.floor(this.clientHeight);l>100&&(this._height=l)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return s`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let l=this.widget,u=this.renderRoot.querySelector("homestudio-card");if(!l||!u?.setConfig)return;let b={type:"custom:homestudio-card",plan:l.planId||"main",floor:l.floorId||void 0,rooms:l.roomIds?.length?l.roomIds:void 0,roof:l.showRoof!==!1,plain:l.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...l.view,idle_return:l.view?.idle_return??300,studio_start_floor:l.view?.start_floor??null,weather:l.view?.weather!==!1,studio_weather:!0},$=JSON.stringify(b);$!==this.key&&(u.setConfig(b),this.key=$)}static styles=M`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",r),{forecastRange:S,weatherNames:C,loadLayout:d,errorText:a,resolveProfile:E,gaugePercent:W,parseCardConfig:B,widgetId:t,widgetTitle:w,widgetKinds:H,widgetIcons:G,viewFlags:L}}var X={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},ce={...X,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},se=c=>({action:c,icon:c,label:X[c],visible:!0,showLabel:!1}),oe={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],pathOpacity:[0,100,92],floorPinDistance:[2,120,36],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,120,8],thermalCardDistance:[0,120,16],thermalPipeDistance:[0,120,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function ne(c={},s=[]){let M=A=>s.some(C=>C.kind===A),g={sidebarMode:"context",showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:M("clock"),showDate:M("clock"),showWeather:M("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...c};for(let[A,[C,S,P]]of Object.entries(oe))g[A]=Number.isFinite(c[A])?Math.min(S,Math.max(C,c[A])):P;["context","overview"].includes(g.sidebarMode)||(g.sidebarMode="context");let D=(A,C)=>Array.isArray(A)?A.filter(S=>S&&Object.prototype.hasOwnProperty.call(X,S.action)).slice(0,12).map(S=>({...se(S.action),...S,icon:Object.prototype.hasOwnProperty.call(ce,S.icon)?S.icon:S.action})):C.map(se);return g.buttons=D(c.buttons,["reset","roof","furniture","heat","settings"]),g.cameraButtons=D(c.cameraButtons,["plus","minus","top","fit"]),g}function fe(c,s,M){let g=s.x-c.x,D=s.z-c.z,A=Math.cos(c.angle),C=Math.sin(c.angle),S=Math.max(0,Math.abs(g*A+D*C)-c.halfX),P=Math.max(0,Math.abs(D*A-g*C)-c.halfZ),q=Math.max(0,M-s.y,s.y-M-c.height);return Math.hypot(S,P,q)}function me(c,s,M,g=5){let D=P=>P.reduce((q,k)=>q+k.h,0)+Math.max(0,P.length-1)*g,A=c.slice().sort((P,q)=>(P.distance??0)-(q.distance??0));for(;A.length&&D(A)>M-s;)A.pop();let C=A.sort((P,q)=>P.y-q.y),S=s;for(let P of C)P.y=Math.max(P.y,S+P.h),S=P.y+g;if(S-g>M){S=M;for(let P of C.slice().reverse())P.y=Math.min(P.y,S),S=P.y-P.h-g}return C}function be({LitElement:c,html:s,css:M,nothing:g,indexBuilding:D,weatherEntity:A,weatherNames:C,hsHeatCatalog:S,hsPipeAt:P}){if(customElements.get("homestudio-overview"))return;let q={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},k=w=>s`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${q[w]}></path>
    </svg>`,F=w=>String(w??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),E=(w,t)=>{let a=t&&w?.states?.[t];if(!a)return"";try{if(w.formatEntityState)return w.formatEntityState(a)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[a.state]??[a.state,a.attributes?.unit_of_measurement].filter(Boolean).join(" ")},W=(w,t)=>{let a=1/0,d=-1/0,r=1/0,l=-1/0;for(let e of w.rooms)for(let[i,n]of e.points)a=Math.min(a,i),d=Math.max(d,i),r=Math.min(r,n),l=Math.max(l,n);if(!Number.isFinite(a))return null;let u=(a+d)/2,b=(r+l)/2,$=(t?.rot??0)*Math.PI/180;return{x:u*Math.cos($)-b*Math.sin($)+(t?.x??0),z:u*Math.sin($)+b*Math.cos($)+(t?.y??0),y:w.elevation+w.height+1,halfX:(d-a)/2,halfZ:(l-r)/2,angle:$,elevation:w.elevation,height:w.height}};function B(w,t,a){let d=t.filter(u=>u&&Number.isFinite(u.x)&&Number.isFinite(u.z));if(!d.length)return[];let r=u=>P(d,u),l=w.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[w.role]||"Leitung";return[{...a,...r(.5),name:l,entity:w.entity},...(w.attachments??[]).map(u=>({...a,...r(Number.isFinite(u.position)?u.position:.5),entity:u.entity,name:u.name||u.kind||"Sensor",where:[l,a.where].join(" \xB7 ")}))]}function H(w,t){if(!w?.data.building)return[];let{data:a,watch:d}=w,r=d.all(a),l=[],u=w.roomsLocked||!!w._config.floor,b=w.isSite&&!u,$=b?a.plans.filter(e=>e.id==="main"||e.site?.on):[a.plans.find(e=>e.id===a.planId)??{id:a.planId}];for(let e of $){let i=b?r.get(e.id):w.hsShownPlan();if(!i)continue;let n=i.floors.filter(y=>(!w._config.floor||y.id===w._config.floor)&&y.rooms.some(x=>w.allowed(x.id)&&x.points.length>=3));if(!n.length)continue;let p=b?e.id:null,h=w.isSite&&u?"Grundst\xFCck":e.name||"Mein Zuhause",f={planId:p,planName:h},m=D(t,{...i,floors:n}).filter(y=>!w.roomsLocked||y.roomId&&w.allowed(y.roomId)),v=m.filter(y=>y.kind==="room"),_=y=>y===1?"1 Raum":y+" R\xE4ume",T=n.find(y=>y.elevation>=0)??n[0];l.push({...f,kind:"building",name:h,where:(n.length===1?"1 Etage":n.length+" Etagen")+" \xB7 "+_(v.length),anchor:W(n.reduce((y,x)=>y.elevation+y.height>x.elevation+x.height?y:x,T),e.id==="main"?null:e.site)});for(let y of n){let x=[h,y.name].filter(Boolean).join(" \xB7 "),o=y.id;if(l.push({...f,floorId:o,kind:"floor",name:y.name||"Etage",anchor:W(y,e.id==="main"?null:e.site),where:h+" \xB7 "+_(v.filter(I=>I.floorId===o).length)}),w.roomsLocked)continue;let z={...f,floorId:o,kind:"heat",where:x};for(let I of y.rooms){let R=v.find(O=>O.floorId===o&&O.roomId===I.id);if(!R||I.heating?.mode==="off")continue;let j=I.heating,V=new Set([j?.entity,...j?.circuitEntities??[],i.settings?.homestudio_heating?.entities?.[I.id]]);for(let O of V){if(!O||O==="none"||!t.states[O])continue;let Z=m.find(J=>J.entity===O&&J.floorId===o);if(Z){Z.heating=!0;continue}l.push({...z,x:R.x,z:R.z,y:.1,entity:O,name:t.states[O].attributes?.friendly_name||O,where:x+" \xB7 "+I.name})}}let N=new Map(S({floors:[y]},[]).ports.map(I=>[I.ref.tank+":"+I.ref.port,{...I.point,y:I.localHeight}]));for(let I of y.thermal?.tanks??[])l.push({...z,name:I.name||"Speicher",x:I.x,z:I.z,y:(I.y??0)+(I.height??1.6)/2,entity:I.top||I.middle||I.bottom,refs:[...new Set([I.top,I.middle,I.bottom,I.infoCard?.supply,I.infoCard?.return,I.infoCard?.status,I.infoCard?.rate,I.infoCard?.extra,...(I.heaters??[]).map(R=>R.entity)].filter(Boolean))]});for(let I of y.thermal?.pipes??[])l.push(...B(I,(I.points??[]).map(R=>N.get(R.port)??R),z))}for(let y of m)l.push({...f,...y,where:[h,y.where].filter(Boolean).join(" \xB7 ")})}if(b)for(let e of d.site(a)?.siteThermalPipes??[])l.push(...B(e,e.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return l}let L={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"};class G extends c{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(a=>a.isContentEditable||["textarea","select","input"].includes(a.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let a=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==a&&(this.pageKey=a,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let a=t.detail;if(a!==this.card||!a._config?.studio_overview)return;this.tapCard!==a&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=a,a.addEventListener("room-tap",this.tapRoom,!0));let d=[a,a.data.building,a.data.plans,a.watch.others,a._config.floor,a._config.rooms,this.hass?.entities];if((!this.modelKey||d.some((u,b)=>u!==this.modelKey[b]))&&(this.modelKey=d,this.targets=H(a,this.hass),this.selection&&(this.selection=this.targets.find(u=>u.planId===this.selection.planId&&u.kind===this.selection.kind&&u.floorId===this.selection.floorId&&u.roomId===this.selection.roomId&&u.name===this.selection.name&&u.entity===this.selection.entity)??null),a.hsPlan&&!this.targets.some(u=>u.planId===a.hsPlan))){a.returnHome();return}let r=a.currentFloor(),l=JSON.stringify([a.hsPlan,r,a._roomId]);if(l!==this.scope){this.scope=l;let u=this.selection;if(a._roomId){let b=this.targets.find($=>$.kind==="room"&&this.sceneRoom($)===a._roomId&&(!r||this.sceneFloor($)===r));b&&b!==u&&this.selectTarget(b)}else if(u&&(u.planId??null)!==(a.hsPlan??null)||u?.kind==="room"||u?.floorId&&this.sceneFloor(u)!==r||a._floorId&&(!u||u.kind==="building")){let b=a._floorId&&this.targets.find($=>$.kind==="floor"&&(!a.hsPlan||$.planId===a.hsPlan)&&this.sceneFloor($)===r);this.selectTarget(b??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let a=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!a){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===a)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=a,a.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let d=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(d){let l=()=>this.toggleAttribute("has-alerts",d.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(l),this.alertObserver.observe(d,{attributeFilter:["class"]}),l()}let r=0;this.frameObserver=new ResizeObserver(([l])=>{if(this.positionBars(),this.layoutPins(),!l.target.classList.contains("stage"))return;let{width:u,height:b}=l.contentRect;if(!u||!b)return;let $=u/b;r&&Math.abs($/r-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===a&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&a.fit(0,!0)},160)),r=$}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&a.fit(0,!0),a.placeGround(),a.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let a=this.renderRoot.querySelector(".result[aria-current]");a?.offsetWidth&&a.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let a=this.renderRoot.querySelector(".crumbs");a&&(a.scrollLeft=a.scrollWidth)}this.positionBars(),this.layoutPins()}grip(t){return this.moving?s`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:g}barArea(){let t=this.renderRoot.querySelector(".hud"),a=t.getBoundingClientRect(),d=a.width/t.offsetWidth||1,r=this.hasAttribute("has-alerts")?48:6;return{scale:d,x:a.left+6*d,y:a.top+r*d,w:a.width-12*d,h:a.height-(r+6)*d}}placeBar(t,a,d){let r=t.getBoundingClientRect(),l=+(t.dataset.dx||0),u=+(t.dataset.dy||0),b=d.x+Math.max(0,d.w-r.width)*a.x/100,$=d.y+Math.max(0,d.h-r.height)*a.y/100;t.dataset.dx=String(l+(b-r.left)/d.scale),t.dataset.dy=String(u+($-r.top)/d.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let a=this.barArea();for(let d of["identity","context","camera","crumbs","dock"]){let r=this.renderRoot.querySelector("."+d);!r||this.drag?.el===r||(t?.[d]&&r.offsetWidth?this.placeBar(r,t[d],a):r.dataset.dx&&(r.style.translate="",delete r.dataset.dx,delete r.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let a=t.currentTarget,d=a.parentElement,r=d.getBoundingClientRect();a.setPointerCapture(t.pointerId),this.drag={el:d,key:a.dataset.grip,id:t.pointerId,x:t.clientX-r.left,y:t.clientY-r.top}}moveBar(t){let a=this.drag;if(!a||a.id!==t.pointerId)return;let d=this.barArea(),r=a.el.getBoundingClientRect(),l=(u,b)=>Math.round(Math.max(0,Math.min(100,100*u/Math.max(1,b)))*100)/100;a.pos={x:l(t.clientX-a.x-d.x,d.w-r.width),y:l(t.clientY-a.y-d.y,d.h-r.height)},this.placeBar(a.el,a.pos,d)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let a=this.drag;!a||t.pointerId!==a.id||(this.drag=null,!(!a.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(d=>{let r=d.pages.find(l=>l.id===this.pageData.id);r.chrome??={},r.chrome.positions={...r.chrome.positions,[a.key]:a.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t||!this.anchors?.length){this.pinBounds=null;return}let a=this.renderRoot.querySelector(".rack"),d=this.renderRoot.querySelector(".dock"),r=a.offsetTop,l=Array.from(t.children,u=>({button:u,width:u.offsetWidth,height:u.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:l,top:r,bottom:r+a.offsetHeight,dock:d?.offsetWidth?{left:d.offsetLeft,right:d.offsetLeft+d.offsetWidth,top:d.offsetTop,bottom:d.offsetTop+d.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds||!this.anchors?.length)return;let{width:a,height:d,buttons:r,top:l,bottom:u,dock:b}=this.pinBounds;if(!a||!d)return;let $=t.controls.view.target.clone(),e=t.camera.position,i=(T,y,x)=>{let o=$.set(T,y,x).project(t.camera);return{x:(o.x+1)*a/2,y:(1-o.y)*d/2,z:o.z}},n=[];for(let[T,y]of r.entries()){let x=this.anchors[T],o=x?.anchor;if(x?.kind!=="floor"||!o)continue;let z=t.floorMap.get(this.sceneFloor(x));if(!z?.group.visible)continue;let N=z.floor.elevation+z.y,I=fe(o,e,N);if(I>this.labelSettings.floorPinDistance)continue;let R=i(o.x,N+o.height*.55,o.z);if(R.z<-1||R.z>1)continue;let j=Math.cos(o.angle),V=Math.sin(o.angle),O=[];for(let K of[-o.halfX,o.halfX])for(let ue of[-o.halfZ,o.halfZ])O.push(i(o.x+K*j-ue*V,N+o.height*.55,o.z+K*V+ue*j));let Z=Math.min(...O.map(K=>K.x)),J=Math.max(...O.map(K=>K.x));J<0||Z>a||R.y<-80||R.y>d+80||n.push({...y,index:T,item:x,distance:I,left:Z,right:J,y:R.y})}let p=n.slice().sort((T,y)=>T.distance-y.distance)[0],h=p?.item.planId,f=p&&(!this.wholeSite||t.controls.view.radius<=this.labelSettings.floorPinDistance)?n.filter(T=>T.item.planId===h):[],m=new Map;if(f.length){let T=Math.min(...f.map(R=>R.left)),y=Math.max(...f.map(R=>R.right)),x=Math.max(...f.map(R=>R.width)),o=a-y>=T?"right":"left",z=Math.min(a-x/2-8,Math.max(x/2+8,o==="right"?y+x/2+14:T-x/2-14)),N=b&&z+x/2>b.left-4&&z-x/2<b.right+4,I=f.map(R=>({...R,h:R.height||36,x:z,side:o}));for(let R of me(I,l+8,Math.min(u-8,N&&b.top>l+80?b.top-8:u-8)))m.set(R.index,R)}let v=[...m.values()].map(T=>({x:T.x,y:T.y,w:T.width,h:T.h})),_=t.labelRoofMeshes();for(let[T,{button:y,width:x,height:o}]of r.entries()){let z=this.anchors[T],N=z?.anchor,I=m.get(T);if(z?.kind==="floor"){if(y.hidden=!I,I){y.dataset.side=I.side;let K="translate("+Math.round(I.x)+"px,"+Math.round(I.y)+"px) translate(-50%,-100%)";y.style.transform!==K&&(y.style.transform=K)}continue}if(!N||z.kind==="building"&&m.size&&z.planId===h){y.hidden=!0;continue}let R=$.set(N.x,N.y,N.z);z.focus||t.raiseBuildingLabel(R,_);let j=!z.focus&&t.buildingBlocked(R,_),V=R.project(t.camera),O=(V.x+1)*a/2,Z=(1-V.y)*d/2,J=j||V.z>1||V.z<-1||O<x/2||O>a-x/2||Z<l+46||Z>u-26||b&&O+x/2>b.left-4&&O-x/2<b.right+4&&Z+26>b.top&&Z-46<b.bottom||v.some(K=>Math.abs(O-K.x)<(x+K.w)/2+8&&Math.abs(Z-K.y)<Math.max(o,K.h)+4);if(y.hidden!==J&&(y.hidden=J),!J){v.push({x:O,y:Z,w:x,h:o});let K="translate("+Math.round(O)+"px,"+Math.round(Z)+"px) translate(-50%,-100%)";y.style.transform!==K&&(y.style.transform=K)}}};restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let a=t.detail;if(!a?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===a.roomId)return;let d=this.targets.find(r=>r.kind==="room"&&this.sceneRoom(r)===a.roomId&&(!a.floorId||this.sceneFloor(r)===a.floorId));d&&(t.stopPropagation(),this.go(d))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let d=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(u=>u.id===t.floorId)?.rooms[0],r=t.planId+":"+t.floorId;return(this.card.hsShownPlan()?.floors??[]).find(u=>u.id===r||d&&u.rooms.some(b=>b.id===t.planId+":"+d.id))?.id??r}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let a=this.card.data.plans.find(r=>r.id===t.planId)?.site,d=(a?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(d)-t.z*Math.sin(d)+(a?.x??0),z:t.x*Math.sin(d)+t.z*Math.cos(d)+(a?.y??0)}}focusBuilding(t,a){let d=a.planId==="main"?"":a.planId+":",r=f=>d?f.startsWith(d):!f.includes(":"),l=t.controls.view.target.clone(),u=l.clone(),b=1/0,$=1/0,e=1/0,i=-1/0,n=-1/0,p=-1/0,h=this.sceneFloor(a);for(let f of t.floors)if(!h||f.floor.id===h){for(let m of f.floor.rooms)if(r(m.id))for(let[v,_]of m.points)b=Math.min(b,v),$=Math.min($,_),i=Math.max(i,v),n=Math.max(n,_),e=Math.min(e,f.floor.elevation+f.ty),p=Math.max(p,f.floor.elevation+f.ty+f.floor.height)}if(!Number.isFinite(b))return t.fit(650,!0);l.set((b+i)/2,e+(p-e)*.45,($+n)/2),u.set(i-b,p-e,n-$),t.controls.flyTo({target:l,radius:Math.max(4,t.distanceFor(u)*1.12)},650,!0),t.invalidate()}selectTarget(t){this.selection=t??null,t&&(this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="")}async go(t){if(!t||!this.card)return;let a=this.card;t.kind==="room"&&!a.roomsLocked&&!a._config.floor&&((a.hsPlan??null)!==(t.planId??null)||a._floorId!==this.sceneFloor(t))&&(t=this.targets.find(e=>e.kind==="floor"&&e.planId===t.planId&&e.floorId===t.floorId)??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let d=this.card,r=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),d.touch(),d.hsPlan=t.planId??null;let l=this.sceneFloor(t),u=this.sceneRoom(t),b=this.scenePoint(t);d._floorId=l??d._config.floor??null,d._roomId=t.kind==="room"?u:null,d.roomApplied=!0,d.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await d.updateComplete;let $=d.view3d();await $?.updateComplete;for(let e=0;e<65&&this.isConnected&&this.seq===r;e++){let i=$?.viewer;if(i&&(!l||i.floorMap.has(l))){if(t.world){let n=i.controls.view.target.clone().set(t.x,t.y,t.z);i.controls.flyTo({target:n,radius:10,phi:.58},650),i.invalidate()}else if(t.kind==="device"||t.kind==="heat")i.focus(l,b.x,b.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let n=i.floorMap.get(l)?.floor.rooms.find(h=>h.id===u),p=n?Math.max(...n.points.map(([h,f])=>Math.hypot(h-b.x,f-b.z))):3;i.focus(l,b.x,b.z,.35,null,{radius:Math.max(4.6,p*2.1),phi:.4})}else if(t.kind==="floor"&&t.anchor){let n=t.anchor,p=i.floorMap.get(l),h=i.controls.view.target.clone().set(n.x,p.floor.elevation+p.ty+n.height*.3,n.z),f=h.clone().set(n.halfX*2,n.height*.5,n.halfZ*2),m=i.controls.view.phi;i.controls.flyTo({target:h,radius:Math.max(4,i.distanceFor(f)*1.07),phi:Math.min(.68,Math.max(.45,m))},650,!0),i.invalidate()}else d.isSite&&t.planId&&t.kind==="building"?this.focusBuilding(i,t):i.fit(650,!0);return}await new Promise(n=>setTimeout(n,80))}this.seq===r&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let a=this.viewer;if(!a)return;this.card.touch();let d=a.controls.view;if(t==="fit"){a.fit(550,!0);return}t==="top"?a.controls.flyTo({phi:d.phi<.2?.88:.06},450,!0):a.controls.flyTo({radius:Math.min(a.controls.maxRadius,Math.max(1,d.radius*(t==="plus"?.75:1.33)))},300,!0),a.invalidate()}button(t,a,d){return s`<button
        class="tool"
        aria-label=${a}
        title=${a}
        @click=${d}
      >
        ${k(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(u=>u.kind==="weather"),a=this.hass?.states?.[t?.entityId||A(this.hass)],d=a?.attributes?.temperature,r=a?.state,l=/rain|pour|hail|lightning/.test(r)?"rain":r==="sunny"?"sun":"cloud";return s`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${k(l)}<b
          >${Number.isFinite(d)?Math.round(d)+(a.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${C[r]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,a=this.targets.filter(r=>!t||r.planId===t),d=F(this.query).trim().split(/\s+/).filter(Boolean);return d.length?this.targets.filter(r=>{let l=r.refs??[r.entity],u=F([r.name,...l,...l.map(b=>this.hass?.states?.[b]?.attributes?.friendly_name),r.where,r.kind==="room"?"R\xE4ume":r.kind==="floor"?"Etage":L[r.kind]].join(" "));return d.every(b=>u.includes(b))}).sort((r,l)=>Number(F(l.name).startsWith(d[0]))-Number(F(r.name).startsWith(d[0]))):this.group==="building"?this.targets.filter(r=>r.kind==="building"):this.group==="heat"?this.targets.filter(r=>r.kind==="heat"||r.kind==="device"&&(r.heating||/^(climate|water_heater|valve)\./.test(r.entity)||this.hass?.states?.[r.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(r.entity+" "+r.name))):a.filter(r=>r.kind===this.group)}row(t,a=!1){let d=E(this.hass,t.entity);return s`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":g}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${k(t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!a||t.kind==="building"?s`<small>${t.where}</small>`:g}
        </span>
        ${d?s`<span class="value">${d}</span>`:a?g:k("next")}
      </button>`}buildingNavigation(t){let a=this.activePlan,d=!!a&&(!this.wholeSite||!!this.card?.hsPlan),r=this.card?._floorId?this.floors.find($=>this.sceneFloor($)===this.card.currentFloor()):null,l=r?this.targets.filter($=>$.kind==="room"&&$.planId===r.planId&&$.floorId===r.floorId):[],u=this.labelSettings.sidebarMode==="overview";return s`
        ${!d||u?s`<h3>Gebäude <span>${t.length}</span></h3><div class="building-list">${t.map($=>this.row($))}</div>`:g}
        ${d?s`
          ${!u&&(t.length>1||this.card?.isSite)?s`<label class="building-switch"><span>Gebäude wechseln</span><select aria-label="Gebäude wechseln"
            .value=${a.planId??""} @change=${$=>{let e=$.target.value;if(e==="__site"){this.home();return}this.go(t.find(i=>(i.planId??"")===e))}}>
            ${this.card?.isSite?s`<option value="__site">Gesamtes Grundstück</option>`:g}
            ${t.map($=>s`<option value=${$.planId??""} ?selected=${$.planId===a.planId}>${$.name}</option>`)}
          </select></label>`:g}
          <h3>Etagen <span>${this.floors.length}</span></h3>
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!r} @click=${()=>this.go(a)}>${k("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map($=>s`<button class="level-choice" data-kind="floor" aria-pressed=${r===$} @click=${()=>this.go($)}>${k("floor")}<span>${$.name}</span></button>`)}
          </div>
          ${r?s`<h3>Räume <span>${l.length}</span></h3><div class="room-list">${l.map($=>this.row($,!0))}</div>`:g}
        `:g}`}get activePlan(){let t=this.targets.filter(a=>a.kind==="building");return t.find(a=>a.planId===(this.card?.hsPlan??null))??(t.length===1?t[0]:void 0)}get floors(){let t=this.activePlan;return t?this.targets.filter(a=>a.kind==="floor"&&a.planId===t.planId):[]}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let a=this.renderRoot.querySelector(".results");a&&(a.scrollTop=0)}sidebar(){let t=this.filters(),a=!!this.query.trim(),d=Object.keys(L).filter(l=>l==="building"||l==="heat"||l==="energy"||this.targets.some(u=>u.kind===l)),r=a?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return s`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${k("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${l=>{this.query=l.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${l=>{l.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):s`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${d.map(l=>s`<button data-group=${l} aria-pressed=${!a&&this.group===l} @click=${()=>this.selectGroup(l)}>${k(l)}${L[l]}</button>`)}
        </div>
        <section class="results">
          ${!a&&this.group==="energy"?s`<div class="energyEmpty" role="status">${k("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:!a&&this.group==="building"&&t.length?this.buildingNavigation(t):s`<h3 aria-live="polite">${r} <span>${t.length}</span></h3>
              ${t.length?t.map(l=>this.row(l)):s`<p>${this.card?.data?.error||(this.card?.data?.building?a?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?g:s`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${k("grid")}Freies Layout${k("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",a=this.effective,d=a.view??{},r=this.card?._config?.room_names??!0,l=[["room_names","Raumnamen",r],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],u=()=>this.popup="";return s`<div class="shade" @click=${u}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",u)}
          </div>
          ${t?s`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?s`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:g}
                    ${l.map(([b,$,e])=>s`<button role="switch" aria-checked=${b==="room_names"?r:d[b]??e} @click=${()=>this.change({view:{[b]:!(b==="room_names"?r:d[b]??e)}})}>${$}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${d.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:d.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let b={...this.hostPanel._overrides};delete b[this.widget.id],this.hostPanel._overrides=b,this.home()}}
                  >
                    ${k("reset")}Standard wiederherstellen
                  </button>`:s`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(b=>b.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let a=new Date(this.tick??Date.now()),d=t.showTitle||t.showGreeting,r=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(u=>u.visible&&u.action==="expand"),l=t.showWeather||t.showDate||t.showClock||r;return!d&&!l?g:s`<header data-align=${t.headerAlign}>
        ${d?s`<div class="identity">${this.grip("identity")}
          <span class="logo">${k("home")}</span>
          <div>
            ${t.showGreeting?s`<span class="greeting">${t.greeting}</span>`:g}
            ${t.showTitle?s`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:g}
          </div>
        </div>`:g}
        ${l?s`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?s`<div class="clock">
            ${t.showClock?s`<b>${a.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:g}
            ${t.showDate?s`<span class="date">${a.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:g}
          </div>`:g}
          ${t.showWeather?this.weather():g}
          ${r?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):g}
        </div>`:g}
      </header>`}toolbar(t,a,d=!1){let r=(d?t.cameraButtons:t.buttons).filter(e=>e.visible&&(e.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!r.length)return g;let l=a.view.thermal_mode==="focus",u={explode:!!a.view.explode,roof:!this.card?._floorId&&!l&&a.showRoof!==!1,heat:l,furniture:a.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},b={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!u.explode}})},roof:()=>{let e=!!(this.card?._floorId||this.card?._roomId),i=e||!(this.viewer?.roof?.group.visible??u.roof);i&&e&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:i,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!u.furniture}),heat:()=>this.change({view:{thermal_mode:l?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},$=r.map(({action:e,label:i,icon:n,showLabel:p})=>{let h=e==="expand"&&this.kiosk,f=h?"Kiosk beenden":i,m=e==="roof"&&l;return s`<button data-action=${e} aria-label=${f} ?disabled=${m}
          title=${m?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":f}
          aria-pressed=${e in u?String(u[e]):g}
          @click=${b[e]??(()=>this.camera(e))}>
          ${k(h&&n==="expand"?"shrink":n)}
          ${p?s`<span>${f}</span>`:g}
        </button>`});return d?s`<div class="camera" ?hidden=${!!this.card?._roomId&&a.view.room_panel!==!1}>${this.grip("camera")}${$}</div>`:s`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${$}</footer>`}chromeStyle(t){let a="0 6px 22px #030b1933, 0 2px 5px #02061222",d=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",r=[1,3,5].map(b=>parseInt(d.slice(b,b+2),16)),l=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${r[0]*.299+r[1]*.587+r[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${l};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?a:"none"};--dock-shadow:${t.dockShadow?a:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${d};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=ne(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t;let a=this.effective,d=a.view??{},r=this.selection,l=this.card?._roomId&&d.room_panel!==!1,u=this.autoCutaway,b=a.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(y=>y.kind==="building").length>1;this.wholeSite=b;let $={...a,showRoof:d.roof_mode==="always"?!0:d.roof_mode==="hidden"||u?!1:a.showRoof,view:{studio_transparent:!0,surroundings:!1,...d,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,thermal_label_distances:{badges:t.thermalBadgeDistance,cards:t.thermalCardDistance,pipes:t.thermalPipeDistance},room_names:b?this.overrides?.[a.id]?.view?.room_names===!0:d.room_names!==!1,markers:b&&d.markers==null?"none":d.markers??"important"}},e=a.planId==="site",i=this.activePlan,n=this.floors.find(y=>y.floorId===r?.floorId)??(this.card?._floorId&&this.floors.find(y=>this.sceneFloor(y)===this.card.currentFloor())),p=e?"Grundst\xFCck":i?.name||"Mein Zuhause",h=e&&i?.planId&&this.card?.hsPlan?i:null,f=r&&(r.kind==="device"||r.kind==="heat"),m=this.targets.filter(y=>y.kind==="building"&&y.planId&&y.anchor),v=t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!f&&!this.card?.roomsLocked?this.targets.filter(y=>y.kind==="floor"&&y.anchor&&(!this.card?.hsPlan||y.planId===this.card.hsPlan)):[];this.anchors=b&&!f?[...m,...v]:v;let _=f&&!r.world&&this.viewer?.floorMap.get(this.sceneFloor(r));if(_){let y=this.scenePoint(r);this.anchors=[{...r,anchor:{x:y.x,y:(r.y??0)+_.floor.elevation+_.ty+.35,z:y.z},focus:!0}]}let T=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return s`<div class="shell ${l?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${T} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?s`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:g}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${$}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(y=>s`<button data-kind=${y.kind} class=${y.focus?"pin selected":y.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(y)}>${k(y.focus?"mark":y.kind==="floor"?"floor":"building")}<span>${y.name}</span></button>`)}
            </div>
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${k("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${k("home")}<span>${p}</span></button>
                ${h?s`${k("next")}<button @click=${()=>this.go(h)}>${h.name}</button>`:g}
                ${n?s`${k("next")}<button @click=${()=>this.go(n)}>${n.name}</button>`:g}
                ${r&&!["building","floor"].includes(r.kind)?s`${k("next")}<button aria-current="location" @click=${()=>this.go(r)}>${r.name}</button>`:g}
              </div>
              ${this.toolbar(t,$,!0)}
            </div>
            <div class="rack">${this.toolbar(t,$)}</div>
            ${this.notice?s`<span class="notice" role="status">${this.notice}</span>`:g}
            ${f?s`<div class="focusDetail" role="status">
                    ${k(r.kind)}
                    <div class="info"><b>${r.name}</b><small>${r.where}</small></div>
                    <span class="reading"
                      >${(r.refs?.length?r.refs:[r.entity]).map(y=>E(this.hass,y)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>n?this.go(n):this.home())}
                  </div>`:g}
          </div>
        </main>
        ${this.popup?this.inspector():g}
      </div>`}static styles=M`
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
    `}return customElements.define("homestudio-overview",G),customElements.define("homestudio-map",class extends G{updated(w){super.updated(w),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),k}var ae={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function Pe(c,s={}){let M=Math.max(0,Math.min(95,c.roof_fade_start??s.roof_fade_start??25)),g=c.roof_fade_range??s.roof_fade_range??30;return[M,Math.max(M+1,Math.min(100,M+g))]}function ve(c,s,M){let g=(S,P)=>Object.entries(S).map(([q,k])=>c`<option value=${q} ?selected=${P===q}>${k}</option>`),D={left:"Links",center:"Mitte",right:"Rechts"};function A(S,P,q){let k=ne(P.chrome,P.widgets),F=w=>S.edit(t=>{let a=t.pages.find(d=>d.id===P.id);a.chrome={...a.chrome,...w}}),E=(w,t)=>c`<label class="check"><input type="checkbox" data-chrome=${w}
      .checked=${k[w]} @change=${a=>F({[w]:a.target.checked})}>${t}</label>`,W=(w,t,a)=>c`<label>${t}<select data-chrome=${w}
      @change=${d=>F({[w]:d.target.value})}>${g(a,k[w])}</select></label>`,B=(w,t,a="px")=>{let[d,r]=oe[w];return c`<label class="setting-range"><span>${t}</span><span class="range-value">
        <input type="number" aria-label=${t+" ("+a+")"} min=${d} max=${r} .value=${String(k[w])}
          @change=${l=>{let u=l.target.valueAsNumber;Number.isFinite(u)?F({[w]:Math.min(r,Math.max(d,u))}):l.target.value=String(k[w])}}>
        ${a}</span><input type="range" aria-label=${t} data-chrome=${w} min=${d} max=${r}
          .value=${String(k[w])} @input=${l=>F({[w]:l.target.valueAsNumber})}></label>`};function H(w){let t=(d,r)=>F({[w]:k[w].map((l,u)=>u===d?{...l,...r}:l)}),a=(d,r)=>{let l=k[w].slice();l.splice(d+r,0,...l.splice(d,1)),F({[w]:l})};return c`
        ${k[w].map((d,r)=>c`<details class="dock-item">
          <summary>${M(d.icon)} ${d.label}${d.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${l=>{let u=l.target.value;t(r,{action:u,...d.label===X[d.action]?{label:X[u]}:{},...d.icon===d.action?{icon:u}:{}})}}>${g(X,d.action)}</select></label>
          <label>Symbol<select @change=${l=>t(r,{icon:l.target.value})}>${g(ce,d.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${d.label} @change=${l=>t(r,{label:l.target.value.trim()||X[d.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${d.visible} @change=${l=>t(r,{visible:l.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${d.showLabel} @change=${l=>t(r,{showLabel:l.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!r} @click=${()=>a(r,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${r===k[w].length-1} @click=${()=>a(r,1)}>↓</button>
            <button @click=${()=>F({[w]:k[w].filter((l,u)=>u!==r)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${w==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${k[w].length>=12} @change=${d=>{let r=d.target.value;r&&F({[w]:[...k[w],se(r)]}),d.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${g(X,"")}</select>
        <button @click=${()=>F({[w]:void 0})}>Standardschaltflächen</button>`}let L=w=>{let t=P.widgets.find(l=>l.kind==="building"),a=S.cameraElement(t)?.viewer?.thermalHooks?.nearestCardDistance?.(),d=w.currentTarget.parentElement.querySelector("[role=status]");if(!Number.isFinite(a)){d.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return}let r=Math.min(oe.thermalCardDistance[1],Math.ceil(a)+1);d.textContent="Gemessene Entfernung: "+a.toFixed(1)+" m \xB7 Sichtweite "+r+" m",F({thermalCardDistance:r})};return{navigation:()=>c`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${W("sidebarMode","Ansicht",{context:"Kontext \xB7 Ebenen und R\xE4ume",overview:"\xDCbersicht \xB7 Alle Geb\xE4ude sichtbar"})}
        ${B("sidebarWidth","Breite der Seitenleiste")}
        ${B("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${S.navigationSettings()}</details>`,model:()=>c`<details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${E("showFloorPins","Etagen-Hologramme anzeigen")}
        ${k.showFloorPins?c`${B("floorPinDistance","Etagen sichtbar bis","m")}${B("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${B("floorPinOpacity","Etagen-Deckkraft","%")}`:s}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${B("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${B("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${L}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${B("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${E("compactEffects","Glaseffekte reduzieren")}
      </details>`,header:()=>c`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${W("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${E("showTitle","Titel anzeigen")}${E("showKiosk","Kiosktaste anzeigen")}
        ${E("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${k.showGreeting?c`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${k.greeting} @change=${w=>F({greeting:w.target.value})}></label>`:s}
        ${W("headerAlign","Titelposition",D)}
        ${B("headerSize","Gr\xF6\xDFe","%")}${B("headerGap","Randabstand")}
        ${E("headerGlass","Glasfl\xE4che")}${B("headerOpacity","Deckkraft","%")}
        ${E("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${E("showWeather","Wetter anzeigen")}${E("showClock","Uhrzeit anzeigen")}${E("showDate","Datum anzeigen")}
        ${k.showWeather?c`<label>Wetterquelle<select @change=${w=>{let t=w.target.value;S.edit(a=>{let d=a.pages.find(l=>l.id===P.id),r=d.widgets.find(l=>l.kind==="weather");r?r.entityId=t:t&&d.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:t,bounds:{x:0,y:0,width:20,height:20}})})}}>${g({"":"Automatisch",...Object.fromEntries(Object.keys(S.hass.states).filter(w=>w.startsWith("weather.")).map(w=>[w,S.hass.states[w].attributes.friendly_name||w]))},P.widgets.find(w=>w.kind==="weather")?.entityId||"")}</select></label>`:s}
      </details>`,controls:()=>c`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!S.moveBars}
          @change=${w=>{S.moveBars=w.target.checked,S.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>F({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${W("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${W("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${W("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${B("dockSize","Symbolgr\xF6\xDFe")}${B("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${k.dockColor}
          @change=${w=>F({dockColor:w.target.value})}></label>
        ${B("dockOpacity","Deckkraft","%")}${B("dockBlur","Glasst\xE4rke")}${E("dockShadow","Schatten")}
        ${H("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${H("cameraButtons")}
      </details>`}[q]?.()??s}function C(S,P,q){let k=P.view??{},F=k.roof_mode??(P.showRoof===!1?"hidden":k.roof_fade===!1?"always":"auto"),[E,W]=Pe(k,q),B=Object.keys(ae).find(t=>ae[t][0]===E&&ae[t][1]===W-E)??"custom";function H(t,a={}){S.editWidget(P.id,{view:{...k,...t},...a})}function L(t,a){H({roof_mode:"auto",roof_fade:!0,roof_fade_start:t,roof_fade_range:a-t},{showRoof:!0})}function G(t,a){let d=S.cameraElement(P)?.viewer,r=Math.round(d?.roofZoomPercent?.()),l=a.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(r)||d.roomId||d.floorId&&d.floors.length>1){l.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(t?r>95:r<=E){l.textContent=t?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}l.textContent=(t?"Beginn":"Ende")+" bei "+r+" % \xFCbernommen.",t?L(r,r>=W?Math.min(100,r+30):W):L(E,r)}let w=(t,a,d,r,l,u,b,$)=>c`<label>${a} · ${d} ${b}
      <input type="range" data-roof=${t} min=${r} max=${l} step=${u} .value=${String(d)}
        @input=${e=>$(e.target.valueAsNumber)}></label>`;return c`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${t=>{let a=t.target.value;H({roof_mode:a,roof_fade:a==="auto"},{showRoof:a!=="hidden"})}}>${g({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},F)}</select></label>
      ${F==="manual"?c`<label class="check"><input type="checkbox" .checked=${P.showRoof!==!1}
        @change=${t=>H({},{showRoof:t.target.checked})}>Beim Öffnen sichtbar</label>`:s}
      ${F==="auto"?c`
        <label>Zeitpunkt<select data-roof="preset" @change=${t=>{let a=t.target.value;if(a==="custom"){t.target.closest("details").querySelector(".roof-range").open=!0;return}let[d,r]=ae[a];L(d,d+r)}}>${g({...Object.fromEntries(Object.keys(ae).map(t=>[t,t])),custom:"Benutzerdefiniert"},B)}</select></label>
        <div class="fade-strip" style=${"--start:"+E+"%;--end:"+W+"%"}></div>
        <small class="muted">${E} % bis ${W} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${t=>G(!0,t)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${t=>G(!1,t)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${w("roof_fade_start","Beginn",E,0,95,1,"%",t=>L(t,Math.min(100,Math.max(t+1,W))))}
        ${w("roof_fade_end","Ende",W,E+1,100,1,"%",t=>L(E,t))}
        </details>`:s}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${k.roof_animation!==!1}
        @change=${t=>H({roof_animation:t.target.checked})}>Übergang animieren</label>
      ${k.roof_animation===!1?s:c`
        ${w("roof_duration","Dauer",k.roof_duration??600,0,3e3,50,"ms",t=>H({roof_duration:t}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${t=>H({roof_fade_only:t.target.value==="fade"})}>
          ${g({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},k.roof_fade_only?"fade":"lift")}</select></label>
        ${k.roof_fade_only?s:w("roof_lift","Anhebung",k.roof_lift??2.2,0,6,.1,"m",t=>H({roof_lift:t}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let t={...k};for(let a of Object.keys(t))a.startsWith("roof_")&&delete t[a];S.editWidget(P.id,{view:t,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:A,roofFields:C}}var re=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function de(c){return typeof c=="string"&&/^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():null}function he(c){return[1,3,5].map(s=>parseInt(c.slice(s,s+2),16))}function U(c,s,M){let g=he(s);return"#"+he(c).map((D,A)=>Math.round(D+(g[A]-D)*M).toString(16).padStart(2,"0")).join("")}function xe(c){let s=de(c)??re[0][1],M=re.find(W=>W[1]===s),[g,D,A]=he(s).map(W=>Math.pow((W/255+.055)/1.055,2.4)),C=.2126*g+.7152*D+.0722*A>.28,S=C?"#ffffff":"#06070a",P=C?"#1e2024":"#f6f8fa",q=M?s:U(s,S,C?.58:.56),k=M?.[2]??U(s,C?"#08080a":"#ffffff",C?.62:.65),F=W=>U(q,P,W),E={base:q,canvas:U(q,S,C?.18:.12),panel:C?U(q,S,.61):F(.046),raised:C?U(q,S,.88):F(.083),field:C?F(.036):U(q,S,.28),fg:P,soft:F(.7),label:F(.81),accent:k,selected:U(q,k,C?.13:.16),line:F(.135),edge:F(.22),glow:U(F(C?.06:.122),k,C?.035:.105),chrome:C?U(q,S,.7):F(.028),hint:F(.6),mark:C?"#ffffff":"#13211e",scheme:C?"light":"dark",gold:C?"#774407":"#f4d492",heat:C?"#954426":"#ffc4a1"};return Object.entries(E).map(([W,B])=>"--hs-"+W+":"+B).join(";")}var Q=(c,s)=>Number.isFinite(c)?c:s,Y=(c,s,M)=>Math.max(s,Math.min(M,c)),ee=c=>Math.round(c*1e4)/1e4;function le(c,s){return{...c.responsive?.[s]??c.bounds}}function te(c,s){return Number.isFinite(s)&&s>0?Math.round(c/s)*s:c}function ie(c,s=0){let M=ee(Y(te(Q(c.width,10),s),1,100)),g=ee(Y(te(Q(c.height,10),s),1,100));return{x:ee(Y(te(Q(c.x,0),s),0,100-M)),y:ee(Y(te(Q(c.y,0),s),0,100-g)),width:M,height:g}}function we(c,s,M,g=0){let D=ie(c);return{...D,x:ee(Y(te(D.x+Q(s,0),g),0,100-D.width)),y:ee(Y(te(D.y+Q(M,0),g),0,100-D.height))}}function ye(c,s,M,g=0){let D=ie(c);return{...D,width:ee(Y(te(D.width+Q(s,0),g),1,100-D.x)),height:ee(Y(te(D.height+Q(M,0),g),1,100-D.y))}}function ke(c,s,M){let g=ie(M);return s==="base"?{...c,bounds:g}:{...c,responsive:{...c.responsive,[s]:g}}}function pe(c,s){return!c||typeof c!="object"||!("kind"in c)?!1:c.kind==="page"?"pageId"in c&&typeof c.pageId=="string"&&s.has(c.pageId):c.kind==="more-info"||c.kind==="toggle"||c.kind==="scene"?!("entityId"in c)||typeof c.entityId!="string"||c.entityId.length>255||/\s/.test(c.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(c.entityId)?!1:c.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(c.entityId):c.kind==="scene"?c.entityId.startsWith("scene."):!0:c.kind==="navigate"?"path"in c&&typeof c.path=="string"&&c.path.length<=512&&c.path.startsWith("/")&&!c.path.startsWith("//")&&!/[\\\x00-\x20]/.test(c.path):!1}function $e(c,s={}){return c.widgets.filter(g=>g.kind==="building").length!==1?"free":s.session?s.session:c.presentation==="free"||c.presentation==="overview"?c.presentation:c.widgets.every(g=>["building","clock","weather","settings"].includes(g.kind))&&new Set(c.widgets.map(g=>g.kind)).size===c.widgets.length&&!s.embedded?"overview":"free"}function _e(c){return c.navigation?c.navigation:{position:"bottom",items:c.pages.length>1?c.pages.map(s=>({id:s.id,title:s.title,action:{kind:"page",pageId:s.id}})):[]}}function ze({LitElement:c,html:s,css:M,nothing:g,repeat:D,loadLayout:A,loadPlans:C,loadBuilding:S,errorText:P,resolveProfile:q,gaugePercent:k,parseCardConfig:F,widgetId:E,widgetTitle:W,widgetKinds:B,widgetIcons:H,viewFlags:L,looks:G,translate:w,icon:t,prefix:a="homestudio"}){let{chromeFields:d,roofFields:r}=ve(s,g,t);class l extends c{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:i,height:n}=this.frameSize,p=Math.max(1,e.clientWidth-28),h=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,p/i,h/n)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let i of this.page?.widgets??[])i.kind==="building"&&this.catalog(!i.planId||i.planId==="site"?"main":i.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let i=await A(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(i.layout.displayLayout)&&(this._device=i.layout.displayLayout),(this._layout===null||i.revision!==this.revision||e)&&(this._layout=i.layout,this.revision=i.revision,this.hsModes={},this._overrides={},i.layout.pages.some(n=>n.id===this._page)||(this._page=i.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await C(this.hass)).plans)}catch(i){this._error=P(i)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let i=this.pending;if(!i.has(e)){i.add(e);try{let n=await S(this.hass,e);this._catalog={...this._catalog,[e]:n.building}}catch(n){this._error=P(n)}finally{i.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=P(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==a+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(h=>h.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let i=e.find(h=>h.id===this._layout.startPageId)??e[0],n=i.widgets.some(h=>h.kind==="building")?i:e.find(h=>h.widgets.some(f=>f.kind==="building"))??i,p=n.widgets.find(h=>h.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...n,widgets:[p,...["clock","weather","settings"].map(h=>n.widgets.find(f=>f.kind===h)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return q(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let i=JSON.parse(JSON.stringify(this._layout));e(i),this._layout=i,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let i=e?this.past:this.future,n=e?this.future:this.past,p=i.pop();p&&(n.push(this._layout),this._layout=p,this._dirty=!0,this._historyVersion++,p.pages.some(h=>h.id===this._page)||(this._page=p.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let i=e.currentTarget,n=e.clientX,p=this._sideWidth;i.setPointerCapture(e.pointerId);let h=m=>this._sideWidth=Math.max(280,Math.min(560,p+n-m.clientX)),f=()=>{i.removeEventListener("pointermove",h),i.removeEventListener("pointerup",f),i.removeEventListener("pointercancel",f)};i.addEventListener("pointermove",h),i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f)}editWidget(e,i){let n=this.page?.id;if(i.view||"showRoof"in i||"showFurniture"in i){let p={...this._overrides};delete p[e],this._overrides=p}this.edit(p=>{let h=p.pages.find(f=>f.id===n);if(h)if(this.singleDashboard&&!h.widgets.some(f=>f.id===e)){let f=this.page.widgets.find(m=>m.id===e);f&&h.widgets.push({...f,...i})}else h.widgets=h.widgets.map(f=>f.id===e?{...f,...i}:f)})}position(e,i){let n=this.page?.id;this.edit(p=>{let h=p.pages.find(v=>v.id===n),f=h?.widgets.find(v=>v.id===e);if(!f)return;let m=this.device==="desktop"&&!f.responsive?.desktop?"base":this.device;h.widgets=h.widgets.map(v=>v.id===e?ke(v,m,i):v),h.presentation="free",this.hsModes&&delete this.hsModes[n]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(f=>f.kind===e)))return;let i=E(),n=this.page.id,p=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},h={id:i,kind:e,title:W(e),bounds:p,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(f=>{let m=f.pages.find(v=>v.id===n);m?.widgets.push(h),m?.chrome&&e==="weather"&&(m.chrome.showWeather=!0),m?.chrome&&e==="clock"&&(m.chrome.showClock=m.chrome.showDate=!0),m&&!this.singleDashboard&&m.presentation!=="overview"&&(m.presentation="free")}),this._selected=i,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,i=E(),n=(f,m,v,_)=>({x:f,y:m,width:v,height:_}),p=(f,m,v,_,T={})=>({id:E(),kind:f,title:m,bounds:v,responsive:{phone:_},...T}),h=[p("building","Haus",n(28,0,72,100),n(0,15,100,67),{id:i,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),p("clock","Uhr",n(0,0,28,30),n(0,0,50,15)),p("weather","Wetter",n(0,30,28,35),n(50,0,50,15)),p("settings","Haussteuerung",n(0,65,28,35),n(0,82,100,18),{targetWidgetId:i})];this.edit(f=>{let m=f.pages.find(v=>v.id===e);m.presentation="free",m.widgets=h}),this._selected=i,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=E();this.edit(i=>i.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(i=>{i.pages=i.pages.filter(n=>n.id!==e),i.startPageId===e&&(i.startPageId=i.pages[0].id);for(let n of i.pages)for(let p of n.widgets)p.targetPageId===e&&(p.targetPageId=i.startPageId),p.action?.kind==="page"&&p.action.pageId===e&&(p.action={kind:"page",pageId:i.startPageId});i.navigation&&(i.navigation.items=i.navigation.items.filter(n=>n.action.kind!=="page"||n.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,i,n){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let p=this.renderRoot.querySelector(".canvas");p&&(this._selected=i.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:i.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:p.getBoundingClientRect(),bounds:{...le(i,this.device)},resize:n},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let i=this.drag;if(!i||i.pointer!==e.pointerId||!i.rect.width||!i.rect.height)return;let n=(e.clientX-i.x)/i.rect.width*100,p=(e.clientY-i.y)/i.rect.height*100,h=this._snap?2:0;this.position(i.id,i.resize?ye(i.bounds,n,p,h):we(i.bounds,n,p,h))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return de(this._layout?.background)||"#101827"}hsSetColor(e){let i=de(e);this.canEdit&&this.localName===a+"-dashboard-editor"&&i&&i!==this.hsColor&&this.edit(n=>n.background=i)}hsChooseColor(){if(!this.canEdit||this.localName!==a+"-dashboard-editor")return g;let e=this.hsColor;return s`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${re.map(([i,n,p])=>s`<button class="hs-sample" aria-pressed=${e===n} @click=${()=>this.hsSetColor(n)}><span class="hs-paint" style=${"background:"+n+";color:"+p}><i></i></span>${i}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${i=>this.hsSetColor(i.target.value)}></label></section>`}hsFreeHeader(e){return s`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(i=>i.kind==="building").length===1?s`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${t("building")}<span>Hausansicht</span></button>`:g}
        ${this.setKiosk||this.editing?s`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${t(this.kioskActive?"shrink":"expand")}</button>`:g}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let i=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return s`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let n=this.page.widgets.find(_=>_.kind==="building"),p=this.effectiveWidget(n),h=(_,T,y,x)=>s`<button ?disabled=${this.canEdit} aria-label=${_} title=${_} aria-pressed=${y==null?g:String(y)} @click=${x}>${t(T)}<span>${_}</span></button>`,f=_=>this.updateView(n,_),m=p.view?.thermal_mode==="focus",v=i()?.autoCutaway?!1:p.showRoof!==!1;return s`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>i()?.home()}>${t("reset")}</button></div><div class="hs-tiles">
        ${h("Dach","roof",v,()=>{let _=i();_&&(_.roofAuto=!1),f({showRoof:!v})})}
        ${h("M\xF6bel","furniture",p.showFurniture!==!1,()=>f({showFurniture:p.showFurniture===!1}))}
        ${h("W\xE4rme","heat",m,()=>f({view:{thermal_mode:m?"normal":"focus"}}))}
        ${h("Ansicht","settings",null,()=>i()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?s`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>i()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(i=>["building","clock","weather","settings"].includes(i.kind)&&!i.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(i=>i.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let i=this.hsModes?.[e.id];if(!i&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{i=localStorage.getItem(this.hsOverviewKey(e))}catch{}return $e(e,{embedded:this.localName===a+"-dashboard-card",session:i==="free"||i==="overview"?i:void 0})==="overview"}hsToggleOverview(e,i){if(this.canEdit||this.singleDashboard)return;let n=i?"overview":"free";if((this.hsModes??={})[e.id]=n,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),n)}catch{}this.requestUpdate()}setPresentation(e,i){this.hsModes&&delete this.hsModes[e],this.edit(n=>{n.pages.find(p=>p.id===e).presentation=i})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!pe(e,new Set(this._layout.pages.map(i=>i.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let i=this.hass?.states[e.entityId];if(!i||i.state==="unavailable"||e.kind==="toggle"&&i.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let n=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(n,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(p=>this._error=P(p))}catch(p){this._error=P(p)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,i){let n=Object.keys(this.hass?.states??{}).filter(v=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(v)).sort(),p=n.filter(v=>/^(?:light|switch|fan|input_boolean)\./.test(v)),h=n.filter(v=>v.startsWith("scene.")),f=v=>v==="toggle"?p:v==="scene"?h:n,m=v=>{pe(v,new Set(this._layout.pages.map(_=>_.id)))?(this._error="",i(v)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return s`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${v=>{let _=v.target.value;_==="page"&&m({kind:_,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(_)&&f(_).length&&m({kind:_,entityId:f(_)[0]}),_==="navigate"&&m({kind:_,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!n.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!p.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!h.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?g:s`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${v=>m({kind:"page",pageId:v.target.value})}>${this._layout.pages.map(v=>s`<option value=${v.id} ?selected=${v.id===e.pageId}>${v.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?s`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${v=>m({kind:e.kind,entityId:v.target.value})}>${[...new Set([e.entityId,...f(e.kind)])].map(v=>s`<option value=${v} ?selected=${v===e.entityId}>${this.hass?.states[v]?.attributes.friendly_name??v} · ${v}</option>`)}</select></label>`:s`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${v=>m({kind:"navigate",path:v.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let i=e.currentTarget,n=i.parentElement,p=n.parentElement.getBoundingClientRect(),h=n.getBoundingClientRect(),f=e.clientX-h.x,m=e.clientY-h.y,v=(T,y)=>Math.round(1e4*Math.max(0,Math.min(1,T/Math.max(1,y))))/100,_;i.setPointerCapture(e.pointerId),i.onpointermove=T=>{let y=n.getBoundingClientRect();_={x:v(T.clientX-f-p.x,p.width-y.width),y:v(T.clientY-m-p.y,p.height-y.height)},n.style.cssText=this.navStyle(_)},i.onlostpointercapture=T=>{i.onpointermove=i.onlostpointercapture=null,_&&this.edit(y=>{let x=y.pages.find(o=>o.id===this.page.id);x.chrome??={},x.chrome.positions={...x.chrome.positions,navigation:_}})}}renderNavigation(e){return e.items.length?s`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?s`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:g}${e.items.map(i=>{let n=i.action.kind==="page"&&i.action.pageId===this.page?.id;return s`<button class=${n||this.actionPressed(i.action)?"active":""} aria-current=${n?"page":g} aria-pressed=${i.action.kind==="toggle"?String(this.actionPressed(i.action)):g} aria-label=${i.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(i.action)}>${i.icon?s`<ha-icon icon=${i.icon}></ha-icon>`:g}<span>${i.title}</span></button>`})}</nav>`:g}navigationSettings(){let e=this._layout.navigation,i=h=>this.edit(f=>h(f.navigation)),n=(h,f)=>i(m=>{m.items=m.items.map(v=>v.id===h?{...v,...f}:v)}),p=(h,f)=>i(m=>{let v=h+f;v>=0&&v<m.items.length&&([m.items[h],m.items[v]]=[m.items[v],m.items[h]])});return s`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${h=>this.edit(f=>{h.target.value==="auto"?delete f.navigation:f.navigation={position:"bottom",items:this.singleDashboard?[]:f.pages.slice(0,12).map(m=>({id:m.id,title:m.title,action:{kind:"page",pageId:m.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?s`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${h=>i(f=>f.position=h.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([h,f])=>s`<option value=${h} ?selected=${h===e.position}>${f}</option>`)}</select></label>
      ${e.items.map((h,f)=>s`<details class="nav-item"><summary>${h.title}</summary><label>Titel<input maxlength="120" .value=${h.title} @change=${m=>n(h.id,{title:m.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${h.icon??""} @change=${m=>n(h.id,{icon:m.target.value.trim()})}></label>${this.actionFields(h.action,m=>n(h.id,{action:m}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${f===0} @click=${()=>p(f,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${f===e.items.length-1} @click=${()=>p(f,1)}>↓</button><button class="danger" @click=${()=>i(m=>m.items=m.items.filter(v=>v.id!==h.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>i(h=>h.items.push({id:E(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:g}</section>`}effectiveWidget(e){let i=this._overrides[e.id];return i?{...e,...i,view:{...e.view,...i.view}}:e}updateView(e,i){let n=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...n,...i,view:{...n?.view,...i.view}}}}themeOptions(e){let i=!e.planId||e.planId==="site"?"main":e.planId,n=this._catalog[i]?.settings.styles_custom??[],p=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...G.map(h=>[h.id,h.name??w(this.hass,`style_${h.id}`)]),...n.map(h=>[h.id,h.name])]);for(let h of[e.view?.theme,e.view?.zoom_style])h&&!p.has(h)&&p.set(h,h);return[...p.entries()]}settingsWidget(e){let i=this.page?.widgets.find(m=>m.id===e.targetWidgetId&&m.kind==="building")??this.page?.widgets.find(m=>m.kind==="building");if(!i)return s`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let n=this.effectiveWidget(i),p=n.view??{},h=m=>this.updateView(i,{view:m}),f=(m,v,_)=>s`<button class=${v?"active":""} ?disabled=${this.canEdit} @click=${_}>${m}</button>`;return s`<div class="control-card"><b>${e.title}</b>
      <div class="add">${f("Dach",n.showRoof!==!1,()=>this.updateView(i,{showRoof:n.showRoof===!1}))}${f("M\xF6bel",n.showFurniture!==!1,()=>this.updateView(i,{showFurniture:n.showFurniture===!1}))}
      ${f("Wetter",p.weather!==!1,()=>h({weather:p.weather===!1}))}
      ${f("W\xE4rme-Fokus",p.thermal_mode==="focus",()=>h({thermal_mode:p.thermal_mode==="focus"?"normal":"focus"}))}
      ${f("W\xE4rme sichtbar",p.thermal_mode!=="off",()=>h({thermal_mode:p.thermal_mode==="off"?"normal":"off"}))}
      ${f("Namen",p.room_names!==!1,()=>h({room_names:p.room_names===!1}))}
      ${f("Umgebung",p.surroundings!==!1,()=>h({surroundings:p.surroundings===!1}))}
      ${f("Etagen",p.explode===!0,()=>h({explode:!p.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let m={...this._overrides};delete m[i.id],this._overrides=m}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let i=(e.entities??[]).filter(Boolean);return i.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:i,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:i,show_header_toggle:!1}:null}showWidget(e){let i=e.entityId?this.hass?.states[e.entityId]:void 0,n=i?.state??"\u2013",p=String(i?.attributes.unit_of_measurement??""),h=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?s`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(f=>f.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:s`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return s`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):g} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?s`<ha-icon icon=${e.icon}></ha-icon>`:g}<span>${h||"Weiter"}</span></button>`;if(e.kind==="clock"){let f=new Date(this._time);return s`<div class="studio-clock"><div class="clock-digits">${f.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${f.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return s`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let f=Number(n),m=e.min??0,v=e.max??100,_=k(f,m,v);return s`<div class="widget-content">${e.showTitle!==!1?s`<small>${h}</small>`:g}<div class="gauge" style=${"--gauge:"+_+"%"}><div class="widget-value">${n} ${p}</div></div><div class="gauge-range">${m} · ${v}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let f=this.cardConfig(e);return this.canEdit?s`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${h}</b><small>${f?String(f.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:f?s`<homestudio-studio-native .hass=${this.hass} .config=${f}></homestudio-studio-native>`:s`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?s`<div class="widget-content">${e.icon?s`<ha-icon icon=${e.icon}></ha-icon>`:g}${e.showTitle!==!1?s`<small>${h}</small>`:g}<div class="widget-value">${n} ${p}</div></div>`:s`<div class="widget-content">${e.showTitle!==!1?s`<small>${h}</small>`:g}<span class="widget-text">${e.text??""}</span></div>`}dashboardSettings(e,i,n){let p=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & W\xE4rme","cube-outline"],["controls","Bedienung","gesture-tap-button"]],h=this.singleDashboard?p:p.slice(0,2),f=h.some(([m])=>m===this._settingsCategory)?this._settingsCategory:"general";return s`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${h.map(([m,v,_])=>s`<button data-settings-category=${m} aria-pressed=${f===m} @click=${()=>{this._settingsCategory=m,this.requestUpdate()}}><ha-icon icon=${"mdi:"+_}></ha-icon><span>${v}</span></button>`)}
    </div>
    ${f==="general"?s`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${e.title} maxlength="120" @change=${m=>this.edit(v=>{v.pages.find(_=>_.id===e.id).title=m.target.value||"Seite"})}></label>
      <label>Ansicht in Home Assistant<select .value=${i.displayLayout??"tablet"} @change=${m=>this.edit(v=>v.displayLayout=m.target.value)}>${["tablet","desktop","phone","auto"].map(m=>s`<option value=${m} ?selected=${m===(i.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[m]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${i.kiosk===!0} @change=${m=>this.edit(v=>v.kiosk=m.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:this.singleDashboard?s`${d(this,e,f)}${f==="model"&&n?s`
        <button class="model-link" @click=${()=>{this._selected=n.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${r(this,n,this._catalog[n.planId==="site"?"main":n.planId]?.settings)}`:g}`:this.navigationSettings()}`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(n=>n.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let i=this.cameraElement(e),n=i?.currentView?.();if(!n||![n.theta,n.phi,n.radius,n.target?.x,n.target?.y,n.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let p=i.floorId??null;if(i.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===i.roomId)||e.floorId&&p!==e.floorId||!e.floorId&&p&&i.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:n,start_floor:p}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return s`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let i=(o,z,N)=>s`<label>${o}<input .value=${z} @change=${I=>N(I.target.value)}></label>`,n=(o,z,N,I)=>s`<label>${o}<select .value=${z} @change=${R=>I(R.target.value)}>${N.map(([R,j])=>s`<option value=${R} ?selected=${R===z}>${j}</option>`)}</select></label>`,p=o=>this.editWidget(e.id,o),h=le(e,this.device),f=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],m=e.view??{},v=e.appearance??{},_=o=>p({view:{...m,...o}}),T=o=>p({appearance:{...v,...o}}),y=(o,z,N)=>s`<label class="check"><input type="checkbox" .checked=${z} @change=${I=>N(I.target.checked)}>${o}</label>`,x=(o,z,N,I,R,j)=>s`<label>${o} · ${z}<input type="range" min=${N} max=${I} step=${R} .value=${String(z)} @change=${V=>j(Number(V.target.value))}></label>`;return s`<h3>${W(e.kind)}</h3>
      ${i("Titel",e.title,o=>p({title:o.slice(0,120)}))}
      ${e.kind==="text"?i("Text",e.text??"",o=>p({text:o.slice(0,2e3)})):g}
      ${y("Titel anzeigen",e.showTitle!==!1,o=>p({showTitle:o}))}
      ${e.kind==="sensor"?i("Icon (mdi:...)",e.icon??"",o=>p({icon:o.slice(0,100)})):g}
      ${e.kind==="gauge"?s`<div class="numbers">${i("Minimum",String(e.min??0),o=>{let z=Number(o);Number.isFinite(z)&&p({min:z})})}${i("Maximum",String(e.max??100),o=>{let z=Number(o);Number.isFinite(z)&&p({max:z})})}</div>`:g}
      ${e.kind==="entities"||e.kind==="chart"?s`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${o=>p({entities:o.target.value.split(/[\n,]+/).map(z=>z.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${o=>{let z=o.target.value;z&&p({entities:[...new Set([...e.entities??[],z])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(o=>s`<option value=${o}>${this.hass.states[o]?.attributes.friendly_name??o} · ${o}</option>`)}</select></label>`:g}
      ${e.kind==="ha-card"?s`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${o=>{try{p({cardConfig:F(o.target.value)}),this._error=""}catch(z){this._error=P(z)}}}></textarea></label><div class="add"><button @click=${()=>p({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(o=>o.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>p({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>p({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>p({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:g}
      ${e.kind==="settings"?s`${n("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(o=>o.kind==="building").map(o=>[o.id,o.title])],o=>p({targetWidgetId:o||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:g}
      ${e.kind==="navigation"?s`${i("Icon (mdi:...)",e.icon??"",o=>p({icon:o.slice(0,100)}))}${this.actionFields(this.widgetAction(e),o=>p({action:o,targetPageId:void 0}))}`:g}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?s`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${o=>p({entityId:o.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(o=>e.kind!=="weather"||o.startsWith("weather.")).sort().map(o=>s`<option value=${o}>${this.hass.states[o]?.attributes.friendly_name??o}</option>`)}</datalist>`:g}
      ${e.kind==="building"?s`${n("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(o=>o.id!=="main").map(o=>[o.id,o.name??o.id]),["site","Gesamtes Grundst\xFCck"]],o=>p({planId:o,floorId:void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
        ${f&&e.planId!=="site"?s`${n("Etage",e.floorId??"",[["","Alle Etagen"],...f.floors.map(o=>[o.id,o.name])],o=>p({floorId:o||void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${o=>p({roomIds:Array.from(o.target.selectedOptions,z=>z.value),view:{...m,start_view:null,start_floor:null}})}>${f.floors.filter(o=>!e.floorId||o.id===e.floorId).flatMap(o=>o.rooms.map(z=>s`<option value=${z.id} ?selected=${e.roomIds?.includes(z.id)}>${z.name} · ${o.name}</option>`))}</select></label>`:g}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${o=>p({showFurniture:o.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${y("Haus freistellen (Himmel und Raster ausblenden)",m.studio_transparent===!0,o=>{p({transparent:o?!0:e.transparent,view:{...m,studio_transparent:o}})})}
<label>Automatisch zur Startansicht zurück</label>
${n("Nach Inaktivit\xE4t",String(m.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],o=>_({idle_return:Number(o)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${m.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?s`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:s`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!m.start_view} @click=${()=>{_({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${n("Stil",m.theme??"neon",this.themeOptions(e),o=>_({theme:o}))}
      ${n("Stil beim Zoomen",m.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([o])=>o!=="auto"&&o!=="house")],o=>_({zoom_style:o}))}
      ${n("W\xE4rmedarstellung",m.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],o=>_({thermal_mode:o}))}
      ${n("Qualit\xE4t",m.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],o=>_({quality:o}))}
      ${n("W\xE4nde",m.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],o=>_({walls:o}))}
      ${n("Etagenansicht",m.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],o=>_({floor_stack:o}))}
      ${n("Ger\xE4tesymbole",m.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],o=>_({markers:o}))}
      ${n("Raumwerte",m.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],o=>_({heatmap:o}))}
      ${n("Wetterentit\xE4t",m.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(o=>o.startsWith("weather.")).map(o=>[o,o])],o=>_({weather_entity:o}))}
      <label>Akzentfarbe<input type="color" .value=${m.accent??"#37e0ff"} @change=${o=>_({accent:o.target.value})}></label>
      ${L.filter(([o])=>o!=="roof_fade").map(([o,z,N])=>y(z,typeof m[o]=="boolean"?!!m[o]:N,I=>_({[o]:I})))}
      </details>${r(this,e,f?.settings)}
      `:g}
      ${this.singleDashboard?g:s`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${o=>p({transparent:o.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${v.background??"#182535"} @change=${o=>T({background:o.target.value})}></label><label>Schriftfarbe<input type="color" .value=${v.color??"#e4eefb"} @change=${o=>T({color:o.target.value})}></label></div>
      ${x("Ecken",v.radius??20,0,40,1,o=>T({radius:o}))}
      ${x("Schriftfaktor",v.fontScale??1,.5,2.5,.1,o=>T({fontScale:o}))}
      ${x("Hintergrund-Deckkraft",v.opacity??.85,0,1,.05,o=>T({opacity:o}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(o=>s`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[o]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(h[o]*10)/10)} @change=${z=>{let N=z.target.valueAsNumber;Number.isFinite(N)&&this.position(e.id,{...h,[o]:N})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?s`<button @click=${()=>{let o={...e.responsive};delete o[this.device],p({responsive:o})}}>Desktop-Position übernehmen</button>`:g}
      <div class="add"><button @click=${()=>this.position(e.id,{...h,x:(100-h.width)/2,y:(100-h.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let o=E(),z=this.page.id,N=JSON.parse(JSON.stringify(e));if(N.id=o,N.bounds=ie({...N.bounds,x:N.bounds.x+2,y:N.bounds.y+2}),N.responsive)for(let I of Object.keys(N.responsive)){let R=N.responsive[I];R&&(N.responsive[I]=ie({...R,x:R.x+2,y:R.y+2}))}this.edit(I=>I.pages.find(R=>R.id===z)?.widgets.push(N)),this._selected=o}}>Duplizieren</button><button @click=${()=>{let o=this.page.id;this.edit(z=>{let N=z.pages.find(R=>R.id===o).widgets,I=N.findIndex(R=>R.id===e.id);N.push(...N.splice(I,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let o=this.page.id;this.edit(z=>{let N=z.pages.find(I=>I.id===o);N.widgets=N.widgets.filter(I=>I.id!==e.id),N.chrome&&e.kind==="weather"&&(N.chrome.showWeather=!1),N.chrome&&e.kind==="clock"&&(N.chrome.showClock=N.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,i=this.page;if(!e||!i)return s`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let n=this.canEdit,p=this.singleDashboard||!n&&this.hsUseOverview(i),h=!p,f=i.widgets.find(x=>x.kind==="building"),m=_e(e),v=this.singleDashboard?{...m,items:(e.navigation?.items??[]).filter(x=>x.action.kind!=="page"||x.action.pageId===i.id)}:m,_=this.frameSize,T=this._frameScale,y=this.editing?`width:${_.width*T}px;height:${_.height*T}px;--frame-width:${_.width}px;--frame-height:${_.height}px;--frame-scale:${T}`:"";return s`<div class="root ${n?"editing":""}" style=${xe(this.hsColor)}>
      ${this.editing?s`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?s`<select aria-label="Vorschauformat" .value=${this._device} @change=${x=>this._device=x.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:g}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:g}
      ${this._error?s`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:g}
      ${n?s`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(x=>s`<button class=${x===this._device?"active":""} @click=${()=>this._device=x}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[x]}</button>`)}</div>`:g}
      <main>
        <div class="workspace ${this.editing?n?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${y}>
          <div class="display-frame ${this.editing?this.device:""} ${h?"free-view":""}">
            ${h?this.hsFreeHeader(i):g}
            <div class="display-body nav-${v.position}">
          <div class="canvas ${h&&this.hsAutoStack(i)&&!n?"stacked":""} ${h&&n&&this._grid?"grid-on":""}" @pointerdown=${()=>{h&&n&&(this._selected="",this._inspectorTab="cards")}}>
            ${p?s`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${i} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:D(i.widgets,x=>x.id,x=>{let o=le(x,this.device);return s`<article class=${"widget widget-"+x.kind+" "+(x.transparent?"transparent ":"")+(n&&x.id===this._selected?"selected":"")} style=${`left:calc(${o.x}% + var(--hs-gap,0px));top:calc(${o.y}% + var(--hs-gap,0px));width:calc(${o.width}% - 2 * var(--hs-gap,0px));height:calc(${o.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${x.appearance?.background??"var(--hs-panel)"} ${Math.round((x.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${x.appearance?.color??"var(--hs-fg)"};--studio-radius:${x.appearance?.radius??20}px;--studio-font:${x.appearance?.fontScale??1}`} @pointerdown=${z=>{n&&(z.stopPropagation(),this._selected=x.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(x)}
              ${n?s`<button class="drag" aria-label="Element verschieben" @pointerdown=${z=>this.begin(z,x,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${x.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${z=>this.begin(z,x,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:g}
            </article>`})}
            ${n&&!i.widgets.length?s`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:g}
          </div>
          ${this.renderNavigation(v)}
          </div>
          </div>
          </div>
        </div>
        ${n?s`<div class="side-grip" @pointerdown=${x=>this.resizeSide(x)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([x,o])=>s`<button class=${this._inspectorTab===x?"active":""} @click=${()=>this._inspectorTab=x}>${o}</button>`)}</div>${this._inspectorTab==="page"?this.dashboardSettings(i,e,f):this._inspectorTab==="cards"?s`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${B.filter(([x])=>!this.singleDashboard||["clock","weather"].includes(x)&&!i.widgets.some(o=>o.kind===x)).map(([x,o])=>s`<button @click=${()=>this.add(x)}><ha-icon icon=${"mdi:"+H[x]}></ha-icon><span>${o}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${i.widgets.map(x=>s`<button class="layer-row" @click=${()=>{this._selected=x.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+H[x.kind]}></ha-icon>${x.title}</button>`)} `:this.inspector()}</aside>`:g}
      </main>
    </div>`}static styles=M`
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

  `}customElements.get(a+"-dashboard-editor")||customElements.define(a+"-dashboard-editor",l);class u extends l{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(a+"-dashboard-panel")||customElements.define(a+"-dashboard-panel",u);class b extends l{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(a+"-dashboard-card")||customElements.define(a+"-dashboard-card",b)}function Ie(c,s){let M=(s.angle+(c.rotation??0))*Math.PI/180,g=c.diameter/2+.1;return{x:c.x+Math.sin(M)*g,z:c.z+Math.cos(M)*g,y:c.y+c.height*s.height/100+(c.kind==="solar_thermal"?Math.cos(s.angle*Math.PI/180)*g*Math.tan((c.pitch??0)*Math.PI/180):0),port:c.id+":"+s.id}}function Se(c,s){if(!c.length)return null;let M=c.slice(1).map((D,A)=>Math.hypot(D.x-c[A].x,D.y-c[A].y,D.z-c[A].z)),g=Math.min(1,Math.max(0,Number.isFinite(s)?s:0))*M.reduce((D,A)=>D+A,0);for(let D=0;D<M.length;D++){let A=M[D];if(A>1e-9&&g<=A+1e-9){let C=c[D],S=c[D+1],P=Math.min(1,g/A);return{x:C.x+(S.x-C.x)*P,y:C.y+(S.y-C.y)*P,z:C.z+(S.z-C.z)*P,dx:(S.x-C.x)/A,dy:(S.y-C.y)/A,dz:(S.z-C.z)/A}}g-=A}return{...c[c.length-1],dx:0,dy:1,dz:0}}var De=c=>JSON.stringify([c.plan,c.floor,c.tank,c.port]);function Me(c,s){let M={ports:[],tanks:[],rooms:[],local:[]},g=[{id:"main",building:c,site:{on:!0,x:0,y:0,rot:0}},...s.filter(D=>D.site?.on&&D.building)];for(let D of g){if(!D.building||!D.site)continue;let A=D.site,C=A.rot*Math.PI/180,S=Math.cos(C),P=Math.sin(C),q=(k,F)=>({x:k*S-F*P+A.x,z:k*P+F*S+A.y});for(let k of D.building.floors){for(let E of k.rooms??[])M.rooms.push({plan:D.id,floor:k.id,name:E.name,points:E.points.map(([W,B])=>q(W,B))});let F=new Map;for(let E of k.thermal?.tanks??[]){let W={...q(E.x,E.z),plan:D.id,floor:k.id,floorName:k.name,tank:E.id,name:E.name,kind:E.kind??"storage",diameter:E.diameter,elevation:k.elevation,y:k.elevation+E.y,ports:[]};for(let B of E.ports??[]){let H={plan:D.id,floor:k.id,tank:E.id,port:B.id},L=Ie(E,B),G=L.y,w={...q(L.x,L.z),y:k.elevation+G},t={ref:H,key:De(H),point:w,role:B.role,name:B.name,tankName:E.name,floorName:k.name,height:B.height,angle:((B.angle+(E.rotation??0)-A.rot)%360+360)%360,localHeight:G};M.ports.push(t),W.ports.push(t),F.set(E.id+":"+B.id,w)}M.tanks.push(W)}for(let E of k.thermal?.pipes??[])M.local.push({role:E.role,points:E.points.map(W=>(W.port?F.get(W.port):void 0)??{...q(W.x,W.z),y:k.elevation+W.y})})}}return M}function tt(c){let s,M=ge({...c,icon:g=>s(g)});s=be({...c,weatherNames:M.weatherNames,hsHeatCatalog:Me,hsPipeAt:Se}),ze({...c,...M,icon:s,prefix:"hs3d"})}export{tt as registerDashboard};
