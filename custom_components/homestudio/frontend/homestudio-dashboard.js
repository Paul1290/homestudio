function me({LitElement:c,html:a,css:P,nothing:u,weatherEntity:I,icon:N}){var C={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function z(d){let h=d.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),w=h.length?Math.min(...h):0,k=h.length?Math.max(...h):1;return{min:w,span:Math.max(1,k-w)}}function D(d){return C[d]?.[0]??"weather-cloudy-alert"}function q(d){return/sunny|partlycloudy/.test(d??"")?"sun":/rain|lightning|hail/.test(d??"")?"rain":/snow/.test(d??"")?"snow":"cloud"}class $ extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let h of this._unsubs)Promise.resolve().then(()=>h()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let h=this.widget?.entityId||this.hass&&I(this.hass),w=this.hass?.connection,k=h&&this.hass?.states?.[h];if(!h||!w||!k){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(k.attributes?.supported_features??0),s=h+":"+e;if(s===this._key&&w===this._conn)return;this.stopForecasts(),this._conn=w,this._key=s,this._forecasts={};let n=this._generation;for(let[p,g]of[["daily",1],["hourly",2]])e&&!(e&g)||Promise.resolve().then(()=>w.subscribeMessage(f=>{if(n===this._generation&&this.isConnected){let m=f?.forecast??f?.event?.forecast;Array.isArray(m)&&(this._forecasts={...this._forecasts,[p]:m})}},{type:"weather/subscribe_forecast",entity_id:h,forecast_type:p})).then(f=>{if(n!==this._generation||!this.isConnected)return f();this._unsubs.push(f)}).catch(()=>{})}render(){let h=this.widget??{},w=h.entityId||this.hass&&I(this.hass),k=w&&this.hass?.states?.[w],e=k?.attributes??{},s=k?.state??"",n=this.hass?.language||"de",p=e.temperature_unit??"\xB0C",g=(y,r="\xB0")=>Number.isFinite(y)?Math.round(y)+r:"\u2013",f=y=>customElements.get("ha-icon")?a`<ha-icon class=${"wx-icon "+q(y)} icon=${"mdi:"+D(y)}></ha-icon>`:a`<span class="wx-icon symbol">${N(/rain|pour|hail|lightning/.test(y)?"rain":y==="sunny"?"sun":"cloud")}</span>`,m=(y,r)=>{let v=new Date(y);return Number.isFinite(v.getTime())?v.toLocaleString(n,r):"\u2013"},b=(this._forecasts.daily??[]).slice(0,5),_=(this._forecasts.hourly??[]).slice(0,6),F=z(b),M=Number.isFinite(e.temperature);return a`<section class="wx-card">${h.showTitle!==!1?a`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:u}<div class="current">${f(s)}<div class="reading"><strong>${M?g(e.temperature):"\u2013"}</strong><span>${C[s]?.[1]??"Keine Wetterdaten"} ${M&&p!=="\xB0C"?p:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?a`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:u}${Number.isFinite(e.wind_speed)?a`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:u}</div>
 ${_.length?a`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${_.map(y=>a`<div><span>${m(y.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${f(y.condition)}<b>${g(y.temperature)}</b></div>`)}</div></div>`:u}
 ${b.length?a`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${b.map(y=>{let r=y.temperature,v=y.templow,S=Number.isFinite(r)&&Number.isFinite(v),B=Math.min(v,r),O=Math.max(v,r),V=S?Math.max(0,Math.min(100,(B-F.min)/F.span*100)):0,T=S?Math.max(0,Math.min(100-V,(O-B)/F.span*100)):0;return a`<div class="day"><span>${m(y.datetime,{weekday:"short"})}</span>${f(y.condition)}<b class="low">${g(v)}</b><div class="track">${S?a`<i style=${"left:"+V+"%;width:"+T+"%"}></i>`:u}</div><b>${g(r)}</b></div>`})}</div>`:u}</section>`}static styles=P`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",$);var R=class extends c{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return a`<div class="native-host"></div>${this._error?a`<p>${this._error}</p>`:u}`}updated(){this.card&&(this.card.hass=this.hass);let d=JSON.stringify(this.config);d!==this.key&&(this.key=d,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let d=++this.generation;this._error="";let h=this.renderRoot.querySelector(".native-host");if(h){h.replaceChildren(),this.card=void 0;try{let w=window.loadCardHelpers;if(!w)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let k=await(await w()).createCardElement(this.config);if(d!==this.generation||!this.isConnected)return;this.card=k,k.hass=this.hass,h.append(k)}catch(w){d===this.generation&&(this._error=String(w.message??w))}}}static styles=P`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",R);function E(d,h,w){return w==="desktop"||w==="tablet"||w==="phone"?w:d==="auto"?h:d??"tablet"}function A(d,h,w){return Number.isFinite(d)&&w>h?Math.max(0,Math.min(100,(d-h)/(w-h)*100)):0}function W(d){let h=JSON.parse(d);if(!h||typeof h!="object"||Array.isArray(h)||typeof h.type!="string"||!h.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(h.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return h}var H=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],K=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],j={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},x=d=>H.find(([h])=>h===d)?.[1]??d,t=()=>"w_"+Math.random().toString(36).slice(2,12),i=d=>String(d?.message??d),l=d=>d.callWS({type:"homestudio/dashboard/get"}),o=class extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let d=Math.floor(this.clientHeight);d>100&&(this._height=d)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return a`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let d=this.widget,h=this.renderRoot.querySelector("homestudio-card");if(!d||!h?.setConfig)return;let w={type:"custom:homestudio-card",plan:d.planId||"main",floor:d.floorId||void 0,rooms:d.roomIds?.length?d.roomIds:void 0,roof:d.showRoof!==!1,plain:d.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...d.view,idle_return:d.view?.idle_return??300,studio_start_floor:d.view?.start_floor??null,weather:d.view?.weather!==!1,studio_weather:!0},k=JSON.stringify(w);k!==this.key&&(h.setConfig(w),this.key=k)}static styles=P`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",o),{forecastRange:z,weatherNames:C,loadLayout:l,errorText:i,resolveProfile:E,gaugePercent:A,parseCardConfig:W,widgetId:t,widgetTitle:x,widgetKinds:H,widgetIcons:j,viewFlags:K}}var J={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},pe={...J,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},ne=c=>({action:c,icon:c,label:J[c],visible:!0,showLabel:!1}),re={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],pathOpacity:[0,100,92],floorPinDistance:[2,120,36],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,120,8],thermalCardDistance:[0,120,16],thermalPipeDistance:[0,120,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function de(c={},a=[]){let P=N=>a.some(C=>C.kind===N),u={sidebarMode:"context",showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:P("clock"),showDate:P("clock"),showWeather:P("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...c};for(let[N,[C,z,D]]of Object.entries(re))u[N]=Number.isFinite(c[N])?Math.min(z,Math.max(C,c[N])):D;["context","overview"].includes(u.sidebarMode)||(u.sidebarMode="context");let I=(N,C)=>Array.isArray(N)?N.filter(z=>z&&Object.prototype.hasOwnProperty.call(J,z.action)).slice(0,12).map(z=>({...ne(z.action),...z,icon:Object.prototype.hasOwnProperty.call(pe,z.icon)?z.icon:z.action})):C.map(ne);return u.buttons=I(c.buttons,["reset","roof","furniture","heat","settings"]),u.cameraButtons=I(c.cameraButtons,["plus","minus","top","fit"]),u}function be(c,a,P){let u=a.x-c.x,I=a.z-c.z,N=Math.cos(c.angle),C=Math.sin(c.angle),z=Math.max(0,Math.abs(u*N+I*C)-c.halfX),D=Math.max(0,Math.abs(I*N-u*C)-c.halfZ),q=Math.max(0,P-a.y,a.y-P-c.height);return Math.hypot(z,D,q)}function ve(c,a,P,u,I){let N=[],C=(z,D)=>z.x-z.width/2<D.x+D.width/2+5&&z.x+z.width/2>D.x-D.width/2-5&&z.y-z.h<D.y+5&&z.y>D.y-D.h-5;for(let z of c.slice().sort((D,q)=>D.y-q.y)){let D=z.height||28,q=z.width||100,$=a-z.right>=z.left?"right":"left",R=[$,$==="left"?"right":"left"],E;for(let A of[0,-12,12,-24,24,-36,36]){for(let W of R){let H=Math.min(a-q/2-8,Math.max(q/2+8,W==="right"?z.right+q/2+10:z.left-q/2-10)),K=Math.min(u,Math.max(P+D,z.y+D/2+A)),j={...z,x:H,y:K,h:D,width:q,side:W};if(!(I&&H+q/2>I.left-4&&H-q/2<I.right+4&&K>I.top-5&&K-D<I.bottom+5)&&!N.some(x=>C(j,x))){E=j;break}}if(E)break}E&&N.push(E)}return N}var se=c=>c.trim().normalize("NFC").toLocaleLowerCase("de"),Ne=/\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;function xe(c){let a=new Set(c.map(u=>se(u.display_level?.trim()||u.name))),P=new Map;for(let u of[...c].sort((I,N)=>I.elevation-N.elevation)){let I=u.name.trim()||"Etage",N=I.replace(Ne,"").trim(),C=u.display_level?.trim()||(N!==I&&a.has(se(N))?N:I),z=se(C),D=P.get(z);D?(D.floors.push(u),se(I)===z&&se(D.primary.name)!==z&&(D.primary=u,D.name=C)):P.set(z,{name:C,primary:u,floors:[u]})}return[...P.values()]}function we(c,a,P){if(!a||a==="main")return c.id;let u=a+":"+c.id,I=c.rooms[0];return P.find(N=>N.id===u||I&&N.rooms.some(C=>C.id===a+":"+I.id))?.id??u}function ye({LitElement:c,html:a,css:P,nothing:u,indexBuilding:I,weatherEntity:N,weatherNames:C,hsHeatCatalog:z,hsPipeAt:D}){if(customElements.get("homestudio-overview"))return;let q={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",sensor:"M12 3v10a4 4 0 1 1-4 4c0-1.7.8-2.9 2-3.6V3a1 1 0 1 1 2 0z",switch:"M4 8h16v8H4zM9 8v8",cover:"M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",media:"M3 5h18v13H3zM9 21h6",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},$=x=>a`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${q[x]}></path>
    </svg>`,R=x=>String(x??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),E=(x,t)=>{let i=t&&x?.states?.[t];if(!i)return"";try{if(x.formatEntityState)return x.formatEntityState(i)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[i.state]??[i.state,i.attributes?.unit_of_measurement].filter(Boolean).join(" ")},A=(x,t)=>{let i=1/0,l=-1/0,o=1/0,d=-1/0;for(let e of x.rooms)for(let[s,n]of e.points)i=Math.min(i,s),l=Math.max(l,s),o=Math.min(o,n),d=Math.max(d,n);if(!Number.isFinite(i))return null;let h=(i+l)/2,w=(o+d)/2,k=(t?.rot??0)*Math.PI/180;return{x:h*Math.cos(k)-w*Math.sin(k)+(t?.x??0),z:h*Math.sin(k)+w*Math.cos(k)+(t?.y??0),y:x.elevation+x.height+1,halfX:(l-i)/2,halfZ:(d-o)/2,angle:k,elevation:x.elevation,height:x.height}};function W(x,t,i){let l=t.filter(h=>h&&Number.isFinite(h.x)&&Number.isFinite(h.z));if(!l.length)return[];let o=h=>D(l,h),d=x.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[x.role]||"Leitung";return[{...i,...o(.5),name:d,entity:x.entity},...(x.attachments??[]).map(h=>({...i,...o(Number.isFinite(h.position)?h.position:.5),entity:h.entity,name:h.name||h.kind||"Sensor",where:[d,i.where].join(" \xB7 ")}))]}function H(x,t){if(!x?.data.building)return[];let{data:i,watch:l}=x,o=l.all(i),d=[],h=x.roomsLocked||!!x._config.floor,w=x.isSite&&!h,k=w?i.plans.filter(e=>e.id==="main"||e.site?.on):[i.plans.find(e=>e.id===i.planId)??{id:i.planId}];for(let e of k){let s=w?o.get(e.id):x.hsShownPlan();if(!s)continue;let n=s.floors.filter(v=>(!x._config.floor||v.id===x._config.floor)&&v.rooms.some(S=>x.allowed(S.id)&&S.points.length>=3));if(!n.length)continue;let p=w?e.id:null,g=x.isSite&&h?"Grundst\xFCck":e.name||"Mein Zuhause",f={planId:p,planName:g},m=I(t,{...s,floors:n}).filter(v=>!x.roomsLocked||v.roomId&&x.allowed(v.roomId)),b=m.filter(v=>v.kind==="room"),_=xe(n),F=new Map(_.flatMap(v=>v.floors.map(S=>[S.id,v.name]))),M=new Map(b.map(v=>[v.roomId,v.name])),y=v=>v===1?"1 Raum":v+" R\xE4ume",r=n.find(v=>v.elevation>=0)??n[0];d.push({...f,kind:"building",name:g,where:(_.length===1?"1 Etage":_.length+" Etagen")+" \xB7 "+y(b.length),anchor:A(n.reduce((v,S)=>v.elevation+v.height>S.elevation+S.height?v:S,r),e.id==="main"?null:e.site)});for(let v of _){let S=v.floors.map(T=>T.id),B=Math.min(...v.floors.map(T=>T.elevation)),O=Math.max(...v.floors.map(T=>T.elevation+T.height))-B,V={...v.primary,elevation:B,height:O,rooms:v.floors.flatMap(T=>T.rooms)};d.push({...f,kind:"floor",floorId:v.primary.id,floorIds:S,name:v.name,anchor:A(V,e.id==="main"?null:e.site),where:g+" \xB7 "+y(b.filter(T=>S.includes(T.floorId)).length)})}for(let v of n){let S=[g,F.get(v.id)].filter(Boolean).join(" \xB7 "),B=v.id;if(x.roomsLocked)continue;let O={...f,floorId:B,kind:"heat",where:S};for(let T of v.rooms){let G=b.find(L=>L.floorId===B&&L.roomId===T.id);if(!G||T.heating?.mode==="off")continue;let Z=T.heating,X=new Set([Z?.entity,...Z?.circuitEntities??[],s.settings?.homestudio_heating?.entities?.[T.id]]);for(let L of X){if(!L||L==="none"||!t.states[L])continue;let ae=m.find(fe=>fe.entity===L&&fe.floorId===B);if(ae){ae.heating=!0;continue}d.push({...O,x:G.x,z:G.z,y:.1,entity:L,name:t.states[L].attributes?.friendly_name||L,where:S+" \xB7 "+T.name})}}let V=new Map(z({floors:[v]},[]).ports.map(T=>[T.ref.tank+":"+T.ref.port,{...T.point,y:T.localHeight}]));for(let T of v.thermal?.tanks??[])d.push({...O,name:T.name||"Speicher",x:T.x,z:T.z,y:(T.y??0)+(T.height??1.6)/2,entity:T.top||T.middle||T.bottom,refs:[...new Set([T.top,T.middle,T.bottom,T.infoCard?.supply,T.infoCard?.return,T.infoCard?.status,T.infoCard?.rate,T.infoCard?.extra,...(T.heaters??[]).map(G=>G.entity)].filter(Boolean))]});for(let T of v.thermal?.pipes??[])d.push(...W(T,(T.points??[]).map(G=>V.get(G.port)??G),O))}for(let v of m)d.push({...f,...v,roomName:M.get(v.roomId),levelName:F.get(v.floorId),where:[g,F.get(v.floorId),v.kind==="device"?M.get(v.roomId):null].filter(Boolean).join(" \xB7 ")})}if(w)for(let e of l.site(i)?.siteThermalPipes??[])d.push(...W(e,e.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return d}let K={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"};class j extends c{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(i=>i.isContentEditable||["textarea","select","input"].includes(i.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let i=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==i&&(this.pageKey=i,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let i=t.detail;if(i!==this.card||!i._config?.studio_overview)return;this.tapCard!==i&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=i,i.addEventListener("room-tap",this.tapRoom,!0));let l=[i,i.data.building,i.data.plans,i.watch.others,i._config.floor,i._config.rooms,this.hass?.entities];if((!this.modelKey||l.some((h,w)=>h!==this.modelKey[w]))&&(this.modelKey=l,this.targets=H(i,this.hass),this.selection&&(this.selection=this.targets.find(h=>h.planId===this.selection.planId&&h.kind===this.selection.kind&&h.floorId===this.selection.floorId&&h.roomId===this.selection.roomId&&h.name===this.selection.name&&h.entity===this.selection.entity)??null),i.hsPlan&&!this.targets.some(h=>h.planId===i.hsPlan))){i.returnHome();return}let o=i.currentFloor(),d=JSON.stringify([i.hsPlan,o,i._roomId]);if(d!==this.scope){this.scope=d;let h=this.selection;if(i._roomId){let w=this.targets.find(k=>k.kind==="room"&&this.sceneRoom(k)===i._roomId&&(!o||this.sceneFloor(k)===o));w&&w!==h&&this.selectTarget(w)}else if(h&&(h.planId??null)!==(i.hsPlan??null)||h?.kind==="room"||h?.floorId&&!this.matchesLevel(h,o)||i._floorId&&(!h||h.kind==="building")){let w=i._floorId&&this.targets.find(k=>k.kind==="floor"&&(!i.hsPlan||k.planId===i.hsPlan)&&this.matchesLevel(k,o));this.selectTarget(w??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let i=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!i){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===i)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=i,i.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let l=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(l){let d=()=>this.toggleAttribute("has-alerts",l.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(d),this.alertObserver.observe(l,{attributeFilter:["class"]}),d()}let o=0;this.frameObserver=new ResizeObserver(([d])=>{if(this.positionBars(),this.layoutPins(),!d.target.classList.contains("stage"))return;let{width:h,height:w}=d.contentRect;if(!h||!w)return;let k=h/w;o&&Math.abs(k/o-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===i&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&i.fit(0,!0)},160)),o=k}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&i.fit(0,!0),i.placeGround(),i.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let i=this.renderRoot.querySelector(".result[aria-current]");i?.offsetWidth&&i.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let i=this.renderRoot.querySelector(".crumbs");i&&(i.scrollLeft=i.scrollWidth)}this.positionBars(),this.layoutPins()}grip(t){return this.moving?a`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:u}barArea(){let t=this.renderRoot.querySelector(".hud"),i=t.getBoundingClientRect(),l=i.width/t.offsetWidth||1,o=this.hasAttribute("has-alerts")?48:6;return{scale:l,x:i.left+6*l,y:i.top+o*l,w:i.width-12*l,h:i.height-(o+6)*l}}placeBar(t,i,l){let o=t.getBoundingClientRect(),d=+(t.dataset.dx||0),h=+(t.dataset.dy||0),w=l.x+Math.max(0,l.w-o.width)*i.x/100,k=l.y+Math.max(0,l.h-o.height)*i.y/100;t.dataset.dx=String(d+(w-o.left)/l.scale),t.dataset.dy=String(h+(k-o.top)/l.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let i=this.barArea();for(let l of["identity","context","camera","crumbs","dock"]){let o=this.renderRoot.querySelector("."+l);!o||this.drag?.el===o||(t?.[l]&&o.offsetWidth?this.placeBar(o,t[l],i):o.dataset.dx&&(o.style.translate="",delete o.dataset.dx,delete o.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let i=t.currentTarget,l=i.parentElement,o=l.getBoundingClientRect();i.setPointerCapture(t.pointerId),this.drag={el:l,key:i.dataset.grip,id:t.pointerId,x:t.clientX-o.left,y:t.clientY-o.top}}moveBar(t){let i=this.drag;if(!i||i.id!==t.pointerId)return;let l=this.barArea(),o=i.el.getBoundingClientRect(),d=(h,w)=>Math.round(Math.max(0,Math.min(100,100*h/Math.max(1,w)))*100)/100;i.pos={x:d(t.clientX-i.x-l.x,l.w-o.width),y:d(t.clientY-i.y-l.y,l.h-o.height)},this.placeBar(i.el,i.pos,l)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let i=this.drag;!i||t.pointerId!==i.id||(this.drag=null,!(!i.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(l=>{let o=l.pages.find(d=>d.id===this.pageData.id);o.chrome??={},o.chrome.positions={...o.chrome.positions,[i.key]:i.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t||!this.anchors?.length){this.pinBounds=null;return}let i=this.renderRoot.querySelector(".rack"),l=this.renderRoot.querySelector(".dock"),o=i.offsetTop,d=Array.from(t.children,h=>({button:h,width:h.offsetWidth,height:h.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:d,top:o,bottom:o+i.offsetHeight,dock:l?.offsetWidth?{left:l.offsetLeft,right:l.offsetLeft+l.offsetWidth,top:l.offsetTop,bottom:l.offsetTop+l.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds||!this.anchors?.length)return;let{width:i,height:l,buttons:o,top:d,bottom:h,dock:w}=this.pinBounds;if(!i||!l)return;let k=t.controls.view.target.clone(),e=t.camera.position,s=(F,M,y)=>{let r=k.set(F,M,y).project(t.camera);return{x:(r.x+1)*i/2,y:(1-r.y)*l/2,z:r.z}},n=[];for(let[F,M]of o.entries()){let y=this.anchors[F],r=y?.anchor;if(y?.kind!=="floor"||!r)continue;let v=t.floorMap.get(this.sceneFloor(y));if(!v?.group.visible)continue;let S=r.elevation+v.y,B=be(r,e,S);if(B>this.labelSettings.floorPinDistance)continue;let O=s(r.x,S+r.height*.55,r.z);if(O.z<-1||O.z>1)continue;let V=Math.cos(r.angle),T=Math.sin(r.angle),G=[];for(let L of[-r.halfX,r.halfX])for(let ae of[-r.halfZ,r.halfZ])G.push(s(r.x+L*V-ae*T,S+r.height*.55,r.z+L*T+ae*V));let Z=Math.min(...G.map(L=>L.x)),X=Math.max(...G.map(L=>L.x));X<0||Z>i||O.y<-80||O.y>l+80||n.push({...M,index:F,item:y,distance:B,left:Z,right:X,y:O.y})}let p=n.slice().sort((F,M)=>F.distance-M.distance)[0],g=p?.item.planId,f=p&&(!this.wholeSite||t.controls.view.radius<=this.labelSettings.floorPinDistance)?n.filter(F=>F.item.planId===g):[],m=new Map;if(f.length)for(let F of ve(f,i,d+8,h-8,w))m.set(F.index,F);let b=[...m.values()].map(F=>({x:F.x,y:F.y,w:F.width,h:F.h})),_=t.labelRoofMeshes();for(let[F,{button:M,width:y,height:r}]of o.entries()){let v=this.anchors[F],S=v?.anchor,B=m.get(F);if(v?.kind==="floor"){if(M.hidden=!B,B){M.dataset.side=B.side;let L="translate("+Math.round(B.x)+"px,"+Math.round(B.y)+"px) translate(-50%,-100%)";M.style.transform!==L&&(M.style.transform=L)}continue}if(!S||v.kind==="building"&&m.size&&v.planId===g){M.hidden=!0;continue}let O=k.set(S.x,S.y,S.z);v.focus||t.raiseBuildingLabel(O,_);let V=!v.focus&&t.buildingBlocked(O,_),T=O.project(t.camera),G=(T.x+1)*i/2,Z=(1-T.y)*l/2,X=V||T.z>1||T.z<-1||G<y/2||G>i-y/2||Z<d+46||Z>h-26||w&&G+y/2>w.left-4&&G-y/2<w.right+4&&Z+26>w.top&&Z-46<w.bottom||b.some(L=>Math.abs(G-L.x)<(y+L.w)/2+8&&Math.abs(Z-L.y)<Math.max(r,L.h)+4);if(M.hidden!==X&&(M.hidden=X),!X){b.push({x:G,y:Z,w:y,h:r});let L="translate("+Math.round(G)+"px,"+Math.round(Z)+"px) translate(-50%,-100%)";M.style.transform!==L&&(M.style.transform=L)}}};restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let i=t.detail;if(!i?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===i.roomId)return;let l=this.targets.find(o=>o.kind==="room"&&this.sceneRoom(o)===i.roomId&&(!i.floorId||this.sceneFloor(o)===i.floorId));l&&(t.stopPropagation(),this.go(l))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let i=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(l=>l.id===t.floorId);return i?we(i,t.planId,this.card.hsShownPlan()?.floors??[]):t.planId+":"+t.floorId}matchesLevel(t,i){return(t.floorIds??[t.floorId]).some(l=>this.sceneFloor({...t,floorId:l})===i)}levelForItem(t){return t&&this.targets.find(i=>i.kind==="floor"&&i.planId===t.planId&&i.floorIds.includes(t.floorId))}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let i=this.card.data.plans.find(o=>o.id===t.planId)?.site,l=(i?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(l)-t.z*Math.sin(l)+(i?.x??0),z:t.x*Math.sin(l)+t.z*Math.cos(l)+(i?.y??0)}}focusBuilding(t,i){let l=i.planId==="main"?"":i.planId+":",o=f=>l?f.startsWith(l):!f.includes(":"),d=t.controls.view.target.clone(),h=d.clone(),w=1/0,k=1/0,e=1/0,s=-1/0,n=-1/0,p=-1/0,g=this.sceneFloor(i);for(let f of t.floors)if(!g||f.floor.id===g){for(let m of f.floor.rooms)if(o(m.id))for(let[b,_]of m.points)w=Math.min(w,b),k=Math.min(k,_),s=Math.max(s,b),n=Math.max(n,_),e=Math.min(e,f.floor.elevation+f.ty),p=Math.max(p,f.floor.elevation+f.ty+f.floor.height)}if(!Number.isFinite(w))return t.fit(650,!0);d.set((w+s)/2,e+(p-e)*.45,(k+n)/2),h.set(s-w,p-e,n-k),t.controls.flyTo({target:d,radius:Math.max(4,t.distanceFor(h)*1.12)},650,!0),t.invalidate()}selectTarget(t){this.selection=t??null,t&&(this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="")}async go(t){if(!t||!this.card)return;let i=this.card,l=this.levelForItem(t);t.kind==="room"&&!i.roomsLocked&&!i._config.floor&&((i.hsPlan??null)!==(t.planId??null)||!i._floorId||!(l?this.matchesLevel(l,i._floorId):i._floorId===this.sceneFloor(t)))&&(t=l??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let o=this.card,d=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),o.touch(),o.hsPlan=t.planId??null;let h=this.sceneFloor(t),w=this.sceneRoom(t),k=this.scenePoint(t);o._floorId=h??o._config.floor??null,o._roomId=t.kind==="room"?w:null,o.roomApplied=!0,o.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await o.updateComplete;let e=o.view3d();await e?.updateComplete;for(let s=0;s<65&&this.isConnected&&this.seq===d;s++){let n=e?.viewer;if(n&&(!h||n.floorMap.has(h))){if(t.world){let p=n.controls.view.target.clone().set(t.x,t.y,t.z);n.controls.flyTo({target:p,radius:10,phi:.58},650),n.invalidate()}else if(t.kind==="device"||t.kind==="heat")n.focus(h,k.x,k.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let p=n.floorMap.get(h)?.floor.rooms.find(M=>M.id===w),g=p?Math.max(...p.points.map(([M,y])=>Math.hypot(M-k.x,y-k.z))):3,f=l?.anchor,m=n.controls.view.target.clone(),b=f?n.distanceFor(m.set(f.halfX*2,f.height,f.halfZ*2))*1.07:n.controls.view.radius,_=1/Math.min(1,Math.max(.5,n.camera.aspect||1)),F=m.set(k.x,n.floorMap.get(h).floor.elevation+n.floorMap.get(h).ty+.35,k.z);n.controls.flyTo({target:F,radius:Math.max(4.6*_,g*2.1*_,b*.8)},650),n.invalidate()}else if(t.kind==="floor"&&t.anchor){let p=t.anchor,g=n.floorMap.get(h),f=n.controls.view.target.clone().set(p.x,p.elevation+g.ty+p.height*.3,p.z),m=f.clone().set(p.halfX*2,p.height,p.halfZ*2),b=n.controls.view.phi;n.controls.flyTo({target:f,radius:Math.max(4,n.distanceFor(m)*1.07),phi:Math.min(.68,Math.max(.45,b))},650,!0),n.invalidate()}else o.isSite&&t.planId&&t.kind==="building"?this.focusBuilding(n,t):n.fit(650,!0);return}await new Promise(p=>setTimeout(p,80))}this.seq===d&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let i=this.viewer;if(!i)return;this.card.touch();let l=i.controls.view;if(t==="fit"){i.fit(550,!0);return}t==="top"?i.controls.flyTo({phi:l.phi<.2?.88:.06},450,!0):i.controls.flyTo({radius:Math.min(i.controls.maxRadius,Math.max(1,l.radius*(t==="plus"?.75:1.33)))},300,!0),i.invalidate()}button(t,i,l){return a`<button
        class="tool"
        aria-label=${i}
        title=${i}
        @click=${l}
      >
        ${$(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(h=>h.kind==="weather"),i=this.hass?.states?.[t?.entityId||N(this.hass)],l=i?.attributes?.temperature,o=i?.state,d=/rain|pour|hail|lightning/.test(o)?"rain":o==="sunny"?"sun":"cloud";return a`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${$(d)}<b
          >${Number.isFinite(l)?Math.round(l)+(i.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${C[o]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,i=this.targets.filter(o=>!t||o.planId===t),l=R(this.query).trim().split(/\s+/).filter(Boolean);return l.length?this.targets.filter(o=>{let d=o.refs??[o.entity],h=R([o.name,...d,...d.map(w=>this.hass?.states?.[w]?.attributes?.friendly_name),o.where,o.kind==="room"?"R\xE4ume":o.kind==="floor"?"Etage":K[o.kind]].join(" "));return l.every(w=>h.includes(w))}).sort((o,d)=>Number(R(d.name).startsWith(l[0]))-Number(R(o.name).startsWith(l[0]))):this.group==="building"?this.targets.filter(o=>o.kind==="building"):this.group==="heat"?this.targets.filter(o=>o.kind==="heat"||o.kind==="device"&&(o.heating||/^(climate|water_heater|valve)\./.test(o.entity)||this.hass?.states?.[o.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(o.entity+" "+o.name))):i.filter(o=>o.kind===this.group)}deviceSections(t){let i=new Map;for(let o of t){let d=o.roomName||"Ohne Raum",h=JSON.stringify([o.planId,o.levelName,o.roomId]);i.has(h)||i.set(h,{heading:d,where:[o.planName,o.levelName].filter(Boolean).join(" \xB7 "),items:[]}),i.get(h).items.push(o)}let l=[...i.values()].sort((o,d)=>o.where.localeCompare(d.where,"de")||o.heading.localeCompare(d.heading,"de"));return a`${l.map((o,d)=>a`<details class="device-section" ?open=${d===0||l.length<=4||o.items.some(h=>h===this.selection||this.card?._roomId===this.sceneRoom(h))}>
        <summary>${$("room")}<span><b>${o.heading}</b><small>${o.where}</small></span><em>${o.items.length}</em>${$("next")}</summary>
        <div class="device-list">${o.items.slice().sort((h,w)=>h.name.localeCompare(w.name,"de")).map(h=>this.row(h,!0))}</div>
      </details>`)}`}deviceIcon(t){let i=t.entity?.split(".")[0];return{sensor:"sensor",binary_sensor:"sensor",climate:"heat",water_heater:"heat",switch:"switch",input_boolean:"switch",cover:"cover",media_player:"media"}[i]??"device"}row(t,i=!1){let l=E(this.hass,t.entity);return a`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":u}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${$(t.kind==="device"?this.deviceIcon(t):t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!i||t.kind==="building"?a`<small>${t.where}</small>`:u}
        </span>
        ${l?a`<span class="value">${l}</span>`:i?u:$("next")}
      </button>`}buildingNavigation(t){let i=this.activePlan,l=!!i&&(!this.wholeSite||!!this.card?.hsPlan),o=this.card?._floorId?this.floors.find(k=>this.matchesLevel(k,this.card.currentFloor())):null,d=o?this.targets.filter(k=>k.kind==="room"&&k.planId===o.planId&&o.floorIds.includes(k.floorId)):[],h=this.labelSettings.sidebarMode==="overview";return a`
        ${!l||h?a`<h3>Gebäude <span>${t.length}</span></h3><div class="building-list">${t.map(k=>this.row(k))}</div>`:u}
        ${l?a`
          ${!h&&(t.length>1||this.card?.isSite)?a`<label class="building-switch"><span>Gebäude wechseln</span><select aria-label="Gebäude wechseln"
            .value=${i.planId??""} @change=${k=>{let e=k.target.value;if(e==="__site"){this.home();return}this.go(t.find(s=>(s.planId??"")===e))}}>
            ${this.card?.isSite?a`<option value="__site">Gesamtes Grundstück</option>`:u}
            ${t.map(k=>a`<option value=${k.planId??""} ?selected=${k.planId===i.planId}>${k.name}</option>`)}
          </select></label>`:u}
          <h3>Etagen <span>${this.floors.length}</span></h3>
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!o} @click=${()=>this.go(i)}>${$("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map(k=>a`<button class="level-choice" data-kind="floor" aria-pressed=${o===k} @click=${()=>this.go(k)}>${$("floor")}<span>${k.name}</span></button>`)}
          </div>
          ${o?a`<h3>Räume <span>${d.length}</span></h3><div class="room-list">${d.map(k=>this.row(k,!0))}</div>`:u}
        `:u}`}get activePlan(){let t=this.targets.filter(i=>i.kind==="building");return t.find(i=>i.planId===(this.card?.hsPlan??null))??(t.length===1?t[0]:void 0)}get floors(){let t=this.activePlan;return t?this.targets.filter(i=>i.kind==="floor"&&i.planId===t.planId):[]}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let i=this.renderRoot.querySelector(".results");i&&(i.scrollTop=0)}sidebar(){let t=this.filters(),i=!!this.query.trim(),l=Object.keys(K).filter(d=>d==="building"||d==="heat"||d==="energy"||this.targets.some(h=>h.kind===d)),o=i?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return a`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${$("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${d=>{this.query=d.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${d=>{d.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):a`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${l.map(d=>a`<button data-group=${d} aria-pressed=${!i&&this.group===d} @click=${()=>this.selectGroup(d)}>${$(d)}${K[d]}</button>`)}
        </div>
        <section class="results">
          ${!i&&this.group==="energy"?a`<div class="energyEmpty" role="status">${$("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:!i&&this.group==="building"&&t.length?this.buildingNavigation(t):a`<h3 aria-live="polite">${o} <span>${t.length}</span></h3>
              ${t.length?!i&&this.group==="device"?this.deviceSections(t):t.map(d=>this.row(d)):a`<p>${this.card?.data?.error||(this.card?.data?.building?i?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?u:a`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${$("grid")}Freies Layout${$("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",i=this.effective,l=i.view??{},o=this.card?._config?.room_names??!0,d=[["room_names","Raumnamen",o],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],h=()=>this.popup="";return a`<div class="shade" @click=${h}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",h)}
          </div>
          ${t?a`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?a`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:u}
                    ${d.map(([w,k,e])=>a`<button role="switch" aria-checked=${w==="room_names"?o:l[w]??e} @click=${()=>this.change({view:{[w]:!(w==="room_names"?o:l[w]??e)}})}>${k}<i></i></button>`)}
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
                    ${$("reset")}Standard wiederherstellen
                  </button>`:a`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(w=>w.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let i=new Date(this.tick??Date.now()),l=t.showTitle||t.showGreeting,o=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(h=>h.visible&&h.action==="expand"),d=t.showWeather||t.showDate||t.showClock||o;return!l&&!d?u:a`<header data-align=${t.headerAlign}>
        ${l?a`<div class="identity">${this.grip("identity")}
          <span class="logo">${$("home")}</span>
          <div>
            ${t.showGreeting?a`<span class="greeting">${t.greeting}</span>`:u}
            ${t.showTitle?a`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:u}
          </div>
        </div>`:u}
        ${d?a`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?a`<div class="clock">
            ${t.showClock?a`<b>${i.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:u}
            ${t.showDate?a`<span class="date">${i.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:u}
          </div>`:u}
          ${t.showWeather?this.weather():u}
          ${o?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):u}
        </div>`:u}
      </header>`}toolbar(t,i,l=!1){let o=(l?t.cameraButtons:t.buttons).filter(e=>e.visible&&(e.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!o.length)return u;let d=i.view.thermal_mode==="focus",h={explode:!!i.view.explode,roof:!this.card?._floorId&&!d&&i.showRoof!==!1,heat:d,furniture:i.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},w={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!h.explode}})},roof:()=>{let e=!!(this.card?._floorId||this.card?._roomId),s=e||!(this.viewer?.roof?.group.visible??h.roof);s&&e&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:s,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!h.furniture}),heat:()=>this.change({view:{thermal_mode:d?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},k=o.map(({action:e,label:s,icon:n,showLabel:p})=>{let g=e==="expand"&&this.kiosk,f=g?"Kiosk beenden":s,m=e==="roof"&&d;return a`<button data-action=${e} aria-label=${f} ?disabled=${m}
          title=${m?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":f}
          aria-pressed=${e in h?String(h[e]):u}
          @click=${w[e]??(()=>this.camera(e))}>
          ${$(g&&n==="expand"?"shrink":n)}
          ${p?a`<span>${f}</span>`:u}
        </button>`});return l?a`<div class="camera" ?hidden=${!!this.card?._roomId&&i.view.room_panel!==!1}>${this.grip("camera")}${k}</div>`:a`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${k}</footer>`}chromeStyle(t){let i="0 6px 22px #030b1933, 0 2px 5px #02061222",l=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",o=[1,3,5].map(w=>parseInt(l.slice(w,w+2),16)),d=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${o[0]*.299+o[1]*.587+o[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${d};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?i:"none"};--dock-shadow:${t.dockShadow?i:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${l};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=de(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t;let i=this.effective,l=i.view??{},o=this.selection,d=this.card?._roomId&&l.room_panel!==!1,h=this.autoCutaway,w=i.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(M=>M.kind==="building").length>1;this.wholeSite=w;let k={...i,showRoof:l.roof_mode==="always"?!0:l.roof_mode==="hidden"||h?!1:i.showRoof,view:{studio_transparent:!0,surroundings:!1,...l,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,thermal_label_distances:{badges:t.thermalBadgeDistance,cards:t.thermalCardDistance,pipes:t.thermalPipeDistance},room_names:w?this.overrides?.[i.id]?.view?.room_names===!0:l.room_names!==!1,markers:w&&l.markers==null?"none":l.markers??"important"}},e=i.planId==="site",s=this.activePlan,n=this.levelForItem(o)??(this.card?._floorId&&this.floors.find(M=>this.matchesLevel(M,this.card.currentFloor()))),p=e?"Grundst\xFCck":s?.name||"Mein Zuhause",g=e&&s?.planId&&this.card?.hsPlan?s:null,f=o&&(o.kind==="device"||o.kind==="heat"),m=this.targets.filter(M=>M.kind==="building"&&M.planId&&M.anchor),b=l.thermal_mode!=="focus"&&t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!f&&!this.card?.roomsLocked?this.targets.filter(M=>M.kind==="floor"&&M.anchor&&(!this.card?.hsPlan||M.planId===this.card.hsPlan)):[];this.anchors=w&&!f?[...m,...b]:b;let _=f&&!o.world&&this.viewer?.floorMap.get(this.sceneFloor(o));if(_){let M=this.scenePoint(o);this.anchors=[{...o,anchor:{x:M.x,y:(o.y??0)+_.floor.elevation+_.ty+.35,z:M.z},focus:!0}]}let F=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return a`<div class="shell ${d?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${F} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?a`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:u}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${k}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(M=>a`<button data-kind=${M.kind} class=${M.focus?"pin selected":M.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(M)}>${$(M.focus?"mark":M.kind==="floor"?"floor":"building")}<span>${M.name}</span></button>`)}
            </div>
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${$("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${$("home")}<span>${p}</span></button>
                ${g?a`${$("next")}<button @click=${()=>this.go(g)}>${g.name}</button>`:u}
                ${n?a`${$("next")}<button @click=${()=>this.go(n)}>${n.name}</button>`:u}
                ${o&&!["building","floor"].includes(o.kind)?a`${$("next")}<button aria-current="location" @click=${()=>this.go(o)}>${o.name}</button>`:u}
              </div>
              ${this.toolbar(t,k,!0)}
            </div>
            <div class="rack">${this.toolbar(t,k)}</div>
            ${this.notice?a`<span class="notice" role="status">${this.notice}</span>`:u}
            ${f?a`<div class="focusDetail" role="status">
                    ${$(o.kind)}
                    <div class="info"><b>${o.name}</b><small>${o.where}</small></div>
                    <span class="reading"
                      >${(o.refs?.length?o.refs:[o.entity]).map(M=>E(this.hass,M)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>n?this.go(n):this.home())}
                  </div>`:u}
          </div>
        </main>
        ${this.popup?this.inspector():u}
      </div>`}static styles=P`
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
    `}return customElements.define("homestudio-overview",j),customElements.define("homestudio-map",class extends j{updated(x){super.updated(x),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),$}var oe={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function Te(c,a={}){let P=Math.max(0,Math.min(95,c.roof_fade_start??a.roof_fade_start??25)),u=c.roof_fade_range??a.roof_fade_range??30;return[P,Math.max(P+1,Math.min(100,P+u))]}function ke(c,a,P){let u=(z,D)=>Object.entries(z).map(([q,$])=>c`<option value=${q} ?selected=${D===q}>${$}</option>`),I={left:"Links",center:"Mitte",right:"Rechts"};function N(z,D,q){let $=de(D.chrome,D.widgets),R=x=>z.edit(t=>{let i=t.pages.find(l=>l.id===D.id);i.chrome={...i.chrome,...x}}),E=(x,t)=>c`<label class="check"><input type="checkbox" data-chrome=${x}
      .checked=${$[x]} @change=${i=>R({[x]:i.target.checked})}>${t}</label>`,A=(x,t,i)=>c`<label>${t}<select data-chrome=${x}
      @change=${l=>R({[x]:l.target.value})}>${u(i,$[x])}</select></label>`,W=(x,t,i="px")=>{let[l,o]=re[x];return c`<label class="setting-range"><span>${t}</span><span class="range-value">
        <input type="number" aria-label=${t+" ("+i+")"} min=${l} max=${o} .value=${String($[x])}
          @change=${d=>{let h=d.target.valueAsNumber;Number.isFinite(h)?R({[x]:Math.min(o,Math.max(l,h))}):d.target.value=String($[x])}}>
        ${i}</span><input type="range" aria-label=${t} data-chrome=${x} min=${l} max=${o}
          .value=${String($[x])} @input=${d=>R({[x]:d.target.valueAsNumber})}></label>`};function H(x){let t=(l,o)=>R({[x]:$[x].map((d,h)=>h===l?{...d,...o}:d)}),i=(l,o)=>{let d=$[x].slice();d.splice(l+o,0,...d.splice(l,1)),R({[x]:d})};return c`
        ${$[x].map((l,o)=>c`<details class="dock-item">
          <summary>${P(l.icon)} ${l.label}${l.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${d=>{let h=d.target.value;t(o,{action:h,...l.label===J[l.action]?{label:J[h]}:{},...l.icon===l.action?{icon:h}:{}})}}>${u(J,l.action)}</select></label>
          <label>Symbol<select @change=${d=>t(o,{icon:d.target.value})}>${u(pe,l.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${l.label} @change=${d=>t(o,{label:d.target.value.trim()||J[l.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${l.visible} @change=${d=>t(o,{visible:d.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${l.showLabel} @change=${d=>t(o,{showLabel:d.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!o} @click=${()=>i(o,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${o===$[x].length-1} @click=${()=>i(o,1)}>↓</button>
            <button @click=${()=>R({[x]:$[x].filter((d,h)=>h!==o)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${x==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${$[x].length>=12} @change=${l=>{let o=l.target.value;o&&R({[x]:[...$[x],ne(o)]}),l.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${u(J,"")}</select>
        <button @click=${()=>R({[x]:void 0})}>Standardschaltflächen</button>`}let K=x=>{let t=D.widgets.find(d=>d.kind==="building"),i=z.cameraElement(t)?.viewer?.thermalHooks?.nearestCardDistance?.(),l=x.currentTarget.parentElement.querySelector("[role=status]");if(!Number.isFinite(i)){l.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return}let o=Math.min(re.thermalCardDistance[1],Math.ceil(i)+1);l.textContent="Gemessene Entfernung: "+i.toFixed(1)+" m \xB7 Sichtweite "+o+" m",R({thermalCardDistance:o})};return{navigation:()=>c`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${A("sidebarMode","Ansicht",{context:"Kontext \xB7 Ebenen und R\xE4ume",overview:"\xDCbersicht \xB7 Alle Geb\xE4ude sichtbar"})}
        ${W("sidebarWidth","Breite der Seitenleiste")}
        ${W("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${z.navigationSettings()}</details>`,model:()=>c`<details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${E("showFloorPins","Etagen-Hologramme anzeigen")}
        ${$.showFloorPins?c`${W("floorPinDistance","Etagen sichtbar bis","m")}${W("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${W("floorPinOpacity","Etagen-Deckkraft","%")}`:a}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${W("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${W("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${K}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${W("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${E("compactEffects","Glaseffekte reduzieren")}
      </details>`,header:()=>c`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${A("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${E("showTitle","Titel anzeigen")}${E("showKiosk","Kiosktaste anzeigen")}
        ${E("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${$.showGreeting?c`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${$.greeting} @change=${x=>R({greeting:x.target.value})}></label>`:a}
        ${A("headerAlign","Titelposition",I)}
        ${W("headerSize","Gr\xF6\xDFe","%")}${W("headerGap","Randabstand")}
        ${E("headerGlass","Glasfl\xE4che")}${W("headerOpacity","Deckkraft","%")}
        ${E("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${E("showWeather","Wetter anzeigen")}${E("showClock","Uhrzeit anzeigen")}${E("showDate","Datum anzeigen")}
        ${$.showWeather?c`<label>Wetterquelle<select @change=${x=>{let t=x.target.value;z.edit(i=>{let l=i.pages.find(d=>d.id===D.id),o=l.widgets.find(d=>d.kind==="weather");o?o.entityId=t:t&&l.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:t,bounds:{x:0,y:0,width:20,height:20}})})}}>${u({"":"Automatisch",...Object.fromEntries(Object.keys(z.hass.states).filter(x=>x.startsWith("weather.")).map(x=>[x,z.hass.states[x].attributes.friendly_name||x]))},D.widgets.find(x=>x.kind==="weather")?.entityId||"")}</select></label>`:a}
      </details>`,controls:()=>c`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!z.moveBars}
          @change=${x=>{z.moveBars=x.target.checked,z.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>R({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${A("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${A("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${A("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${W("dockSize","Symbolgr\xF6\xDFe")}${W("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${$.dockColor}
          @change=${x=>R({dockColor:x.target.value})}></label>
        ${W("dockOpacity","Deckkraft","%")}${W("dockBlur","Glasst\xE4rke")}${E("dockShadow","Schatten")}
        ${H("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${H("cameraButtons")}
      </details>`}[q]?.()??a}function C(z,D,q){let $=D.view??{},R=$.roof_mode??(D.showRoof===!1?"hidden":$.roof_fade===!1?"always":"auto"),[E,A]=Te($,q),W=Object.keys(oe).find(t=>oe[t][0]===E&&oe[t][1]===A-E)??"custom";function H(t,i={}){z.editWidget(D.id,{view:{...$,...t},...i})}function K(t,i){H({roof_mode:"auto",roof_fade:!0,roof_fade_start:t,roof_fade_range:i-t},{showRoof:!0})}function j(t,i){let l=z.cameraElement(D)?.viewer,o=Math.round(l?.roofZoomPercent?.()),d=i.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(o)||l.roomId||l.floorId&&l.floors.length>1){d.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(t?o>95:o<=E){d.textContent=t?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}d.textContent=(t?"Beginn":"Ende")+" bei "+o+" % \xFCbernommen.",t?K(o,o>=A?Math.min(100,o+30):A):K(E,o)}let x=(t,i,l,o,d,h,w,k)=>c`<label>${i} · ${l} ${w}
      <input type="range" data-roof=${t} min=${o} max=${d} step=${h} .value=${String(l)}
        @input=${e=>k(e.target.valueAsNumber)}></label>`;return c`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${t=>{let i=t.target.value;H({roof_mode:i,roof_fade:i==="auto"},{showRoof:i!=="hidden"})}}>${u({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},R)}</select></label>
      ${R==="manual"?c`<label class="check"><input type="checkbox" .checked=${D.showRoof!==!1}
        @change=${t=>H({},{showRoof:t.target.checked})}>Beim Öffnen sichtbar</label>`:a}
      ${R==="auto"?c`
        <label>Zeitpunkt<select data-roof="preset" @change=${t=>{let i=t.target.value;if(i==="custom"){t.target.closest("details").querySelector(".roof-range").open=!0;return}let[l,o]=oe[i];K(l,l+o)}}>${u({...Object.fromEntries(Object.keys(oe).map(t=>[t,t])),custom:"Benutzerdefiniert"},W)}</select></label>
        <div class="fade-strip" style=${"--start:"+E+"%;--end:"+A+"%"}></div>
        <small class="muted">${E} % bis ${A} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${t=>j(!0,t)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${t=>j(!1,t)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${x("roof_fade_start","Beginn",E,0,95,1,"%",t=>K(t,Math.min(100,Math.max(t+1,A))))}
        ${x("roof_fade_end","Ende",A,E+1,100,1,"%",t=>K(E,t))}
        </details>`:a}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${$.roof_animation!==!1}
        @change=${t=>H({roof_animation:t.target.checked})}>Übergang animieren</label>
      ${$.roof_animation===!1?a:c`
        ${x("roof_duration","Dauer",$.roof_duration??600,0,3e3,50,"ms",t=>H({roof_duration:t}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${t=>H({roof_fade_only:t.target.value==="fade"})}>
          ${u({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},$.roof_fade_only?"fade":"lift")}</select></label>
        ${$.roof_fade_only?a:x("roof_lift","Anhebung",$.roof_lift??2.2,0,6,.1,"m",t=>H({roof_lift:t}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let t={...$};for(let i of Object.keys(t))i.startsWith("roof_")&&delete t[i];z.editWidget(D.id,{view:t,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:N,roofFields:C}}var le=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function ce(c){return typeof c=="string"&&/^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():null}function ue(c){return[1,3,5].map(a=>parseInt(c.slice(a,a+2),16))}function U(c,a,P){let u=ue(a);return"#"+ue(c).map((I,N)=>Math.round(I+(u[N]-I)*P).toString(16).padStart(2,"0")).join("")}function $e(c){let a=ce(c)??le[0][1],P=le.find(A=>A[1]===a),[u,I,N]=ue(a).map(A=>Math.pow((A/255+.055)/1.055,2.4)),C=.2126*u+.7152*I+.0722*N>.28,z=C?"#ffffff":"#06070a",D=C?"#1e2024":"#f6f8fa",q=P?a:U(a,z,C?.58:.56),$=P?.[2]??U(a,C?"#08080a":"#ffffff",C?.62:.65),R=A=>U(q,D,A),E={base:q,canvas:U(q,z,C?.18:.12),panel:C?U(q,z,.61):R(.046),raised:C?U(q,z,.88):R(.083),field:C?R(.036):U(q,z,.28),fg:D,soft:R(.7),label:R(.81),accent:$,selected:U(q,$,C?.13:.16),line:R(.135),edge:R(.22),glow:U(R(C?.06:.122),$,C?.035:.105),chrome:C?U(q,z,.7):R(.028),hint:R(.6),mark:C?"#ffffff":"#13211e",scheme:C?"light":"dark",gold:C?"#774407":"#f4d492",heat:C?"#954426":"#ffc4a1"};return Object.entries(E).map(([A,W])=>"--hs-"+A+":"+W).join(";")}var Q=(c,a)=>Number.isFinite(c)?c:a,Y=(c,a,P)=>Math.max(a,Math.min(P,c)),ee=c=>Math.round(c*1e4)/1e4;function he(c,a){return{...c.responsive?.[a]??c.bounds}}function te(c,a){return Number.isFinite(a)&&a>0?Math.round(c/a)*a:c}function ie(c,a=0){let P=ee(Y(te(Q(c.width,10),a),1,100)),u=ee(Y(te(Q(c.height,10),a),1,100));return{x:ee(Y(te(Q(c.x,0),a),0,100-P)),y:ee(Y(te(Q(c.y,0),a),0,100-u)),width:P,height:u}}function _e(c,a,P,u=0){let I=ie(c);return{...I,x:ee(Y(te(I.x+Q(a,0),u),0,100-I.width)),y:ee(Y(te(I.y+Q(P,0),u),0,100-I.height))}}function ze(c,a,P,u=0){let I=ie(c);return{...I,width:ee(Y(te(I.width+Q(a,0),u),1,100-I.x)),height:ee(Y(te(I.height+Q(P,0),u),1,100-I.y))}}function Ie(c,a,P){let u=ie(P);return a==="base"?{...c,bounds:u}:{...c,responsive:{...c.responsive,[a]:u}}}function ge(c,a){return!c||typeof c!="object"||!("kind"in c)?!1:c.kind==="page"?"pageId"in c&&typeof c.pageId=="string"&&a.has(c.pageId):c.kind==="more-info"||c.kind==="toggle"||c.kind==="scene"?!("entityId"in c)||typeof c.entityId!="string"||c.entityId.length>255||/\s/.test(c.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(c.entityId)?!1:c.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(c.entityId):c.kind==="scene"?c.entityId.startsWith("scene."):!0:c.kind==="navigate"?"path"in c&&typeof c.path=="string"&&c.path.length<=512&&c.path.startsWith("/")&&!c.path.startsWith("//")&&!/[\\\x00-\x20]/.test(c.path):!1}function Me(c,a={}){return c.widgets.filter(u=>u.kind==="building").length!==1?"free":a.session?a.session:c.presentation==="free"||c.presentation==="overview"?c.presentation:c.widgets.every(u=>["building","clock","weather","settings"].includes(u.kind))&&new Set(c.widgets.map(u=>u.kind)).size===c.widgets.length&&!a.embedded?"overview":"free"}function Se(c){return c.navigation?c.navigation:{position:"bottom",items:c.pages.length>1?c.pages.map(a=>({id:a.id,title:a.title,action:{kind:"page",pageId:a.id}})):[]}}function Pe({LitElement:c,html:a,css:P,nothing:u,repeat:I,loadLayout:N,loadPlans:C,loadBuilding:z,errorText:D,resolveProfile:q,gaugePercent:$,parseCardConfig:R,widgetId:E,widgetTitle:A,widgetKinds:W,widgetIcons:H,viewFlags:K,looks:j,translate:x,icon:t,prefix:i="homestudio"}){let{chromeFields:l,roofFields:o}=ke(a,u,t);class d extends c{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:s,height:n}=this.frameSize,p=Math.max(1,e.clientWidth-28),g=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,p/s,g/n)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let s of this.page?.widgets??[])s.kind==="building"&&this.catalog(!s.planId||s.planId==="site"?"main":s.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let s=await N(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(s.layout.displayLayout)&&(this._device=s.layout.displayLayout),(this._layout===null||s.revision!==this.revision||e)&&(this._layout=s.layout,this.revision=s.revision,this.hsModes={},this._overrides={},s.layout.pages.some(n=>n.id===this._page)||(this._page=s.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await C(this.hass)).plans)}catch(s){this._error=D(s)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let s=this.pending;if(!s.has(e)){s.add(e);try{let n=await z(this.hass,e);this._catalog={...this._catalog,[e]:n.building}}catch(n){this._error=D(n)}finally{s.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=D(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==i+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(g=>g.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let s=e.find(g=>g.id===this._layout.startPageId)??e[0],n=s.widgets.some(g=>g.kind==="building")?s:e.find(g=>g.widgets.some(f=>f.kind==="building"))??s,p=n.widgets.find(g=>g.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...n,widgets:[p,...["clock","weather","settings"].map(g=>n.widgets.find(f=>f.kind===g)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return q(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let s=JSON.parse(JSON.stringify(this._layout));e(s),this._layout=s,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let s=e?this.past:this.future,n=e?this.future:this.past,p=s.pop();p&&(n.push(this._layout),this._layout=p,this._dirty=!0,this._historyVersion++,p.pages.some(g=>g.id===this._page)||(this._page=p.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let s=e.currentTarget,n=e.clientX,p=this._sideWidth;s.setPointerCapture(e.pointerId);let g=m=>this._sideWidth=Math.max(280,Math.min(560,p+n-m.clientX)),f=()=>{s.removeEventListener("pointermove",g),s.removeEventListener("pointerup",f),s.removeEventListener("pointercancel",f)};s.addEventListener("pointermove",g),s.addEventListener("pointerup",f),s.addEventListener("pointercancel",f)}editWidget(e,s){let n=this.page?.id;if(s.view||"showRoof"in s||"showFurniture"in s){let p={...this._overrides};delete p[e],this._overrides=p}this.edit(p=>{let g=p.pages.find(f=>f.id===n);if(g)if(this.singleDashboard&&!g.widgets.some(f=>f.id===e)){let f=this.page.widgets.find(m=>m.id===e);f&&g.widgets.push({...f,...s})}else g.widgets=g.widgets.map(f=>f.id===e?{...f,...s}:f)})}position(e,s){let n=this.page?.id;this.edit(p=>{let g=p.pages.find(b=>b.id===n),f=g?.widgets.find(b=>b.id===e);if(!f)return;let m=this.device==="desktop"&&!f.responsive?.desktop?"base":this.device;g.widgets=g.widgets.map(b=>b.id===e?Ie(b,m,s):b),g.presentation="free",this.hsModes&&delete this.hsModes[n]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(f=>f.kind===e)))return;let s=E(),n=this.page.id,p=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},g={id:s,kind:e,title:A(e),bounds:p,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(f=>{let m=f.pages.find(b=>b.id===n);m?.widgets.push(g),m?.chrome&&e==="weather"&&(m.chrome.showWeather=!0),m?.chrome&&e==="clock"&&(m.chrome.showClock=m.chrome.showDate=!0),m&&!this.singleDashboard&&m.presentation!=="overview"&&(m.presentation="free")}),this._selected=s,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,s=E(),n=(f,m,b,_)=>({x:f,y:m,width:b,height:_}),p=(f,m,b,_,F={})=>({id:E(),kind:f,title:m,bounds:b,responsive:{phone:_},...F}),g=[p("building","Haus",n(28,0,72,100),n(0,15,100,67),{id:s,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),p("clock","Uhr",n(0,0,28,30),n(0,0,50,15)),p("weather","Wetter",n(0,30,28,35),n(50,0,50,15)),p("settings","Haussteuerung",n(0,65,28,35),n(0,82,100,18),{targetWidgetId:s})];this.edit(f=>{let m=f.pages.find(b=>b.id===e);m.presentation="free",m.widgets=g}),this._selected=s,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=E();this.edit(s=>s.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(s=>{s.pages=s.pages.filter(n=>n.id!==e),s.startPageId===e&&(s.startPageId=s.pages[0].id);for(let n of s.pages)for(let p of n.widgets)p.targetPageId===e&&(p.targetPageId=s.startPageId),p.action?.kind==="page"&&p.action.pageId===e&&(p.action={kind:"page",pageId:s.startPageId});s.navigation&&(s.navigation.items=s.navigation.items.filter(n=>n.action.kind!=="page"||n.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,s,n){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let p=this.renderRoot.querySelector(".canvas");p&&(this._selected=s.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:s.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:p.getBoundingClientRect(),bounds:{...he(s,this.device)},resize:n},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let s=this.drag;if(!s||s.pointer!==e.pointerId||!s.rect.width||!s.rect.height)return;let n=(e.clientX-s.x)/s.rect.width*100,p=(e.clientY-s.y)/s.rect.height*100,g=this._snap?2:0;this.position(s.id,s.resize?ze(s.bounds,n,p,g):_e(s.bounds,n,p,g))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return ce(this._layout?.background)||"#101827"}hsSetColor(e){let s=ce(e);this.canEdit&&this.localName===i+"-dashboard-editor"&&s&&s!==this.hsColor&&this.edit(n=>n.background=s)}hsChooseColor(){if(!this.canEdit||this.localName!==i+"-dashboard-editor")return u;let e=this.hsColor;return a`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${le.map(([s,n,p])=>a`<button class="hs-sample" aria-pressed=${e===n} @click=${()=>this.hsSetColor(n)}><span class="hs-paint" style=${"background:"+n+";color:"+p}><i></i></span>${s}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${s=>this.hsSetColor(s.target.value)}></label></section>`}hsFreeHeader(e){return a`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(s=>s.kind==="building").length===1?a`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${t("building")}<span>Hausansicht</span></button>`:u}
        ${this.setKiosk||this.editing?a`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${t(this.kioskActive?"shrink":"expand")}</button>`:u}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let s=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return a`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let n=this.page.widgets.find(_=>_.kind==="building"),p=this.effectiveWidget(n),g=(_,F,M,y)=>a`<button ?disabled=${this.canEdit} aria-label=${_} title=${_} aria-pressed=${M==null?u:String(M)} @click=${y}>${t(F)}<span>${_}</span></button>`,f=_=>this.updateView(n,_),m=p.view?.thermal_mode==="focus",b=s()?.autoCutaway?!1:p.showRoof!==!1;return a`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>s()?.home()}>${t("reset")}</button></div><div class="hs-tiles">
        ${g("Dach","roof",b,()=>{let _=s();_&&(_.roofAuto=!1),f({showRoof:!b})})}
        ${g("M\xF6bel","furniture",p.showFurniture!==!1,()=>f({showFurniture:p.showFurniture===!1}))}
        ${g("W\xE4rme","heat",m,()=>f({view:{thermal_mode:m?"normal":"focus"}}))}
        ${g("Ansicht","settings",null,()=>s()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?a`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>s()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(s=>["building","clock","weather","settings"].includes(s.kind)&&!s.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(s=>s.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let s=this.hsModes?.[e.id];if(!s&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{s=localStorage.getItem(this.hsOverviewKey(e))}catch{}return Me(e,{embedded:this.localName===i+"-dashboard-card",session:s==="free"||s==="overview"?s:void 0})==="overview"}hsToggleOverview(e,s){if(this.canEdit||this.singleDashboard)return;let n=s?"overview":"free";if((this.hsModes??={})[e.id]=n,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),n)}catch{}this.requestUpdate()}setPresentation(e,s){this.hsModes&&delete this.hsModes[e],this.edit(n=>{n.pages.find(p=>p.id===e).presentation=s})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!ge(e,new Set(this._layout.pages.map(s=>s.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let s=this.hass?.states[e.entityId];if(!s||s.state==="unavailable"||e.kind==="toggle"&&s.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let n=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(n,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(p=>this._error=D(p))}catch(p){this._error=D(p)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,s){let n=Object.keys(this.hass?.states??{}).filter(b=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(b)).sort(),p=n.filter(b=>/^(?:light|switch|fan|input_boolean)\./.test(b)),g=n.filter(b=>b.startsWith("scene.")),f=b=>b==="toggle"?p:b==="scene"?g:n,m=b=>{ge(b,new Set(this._layout.pages.map(_=>_.id)))?(this._error="",s(b)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return a`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${b=>{let _=b.target.value;_==="page"&&m({kind:_,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(_)&&f(_).length&&m({kind:_,entityId:f(_)[0]}),_==="navigate"&&m({kind:_,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!n.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!p.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!g.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?u:a`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${b=>m({kind:"page",pageId:b.target.value})}>${this._layout.pages.map(b=>a`<option value=${b.id} ?selected=${b.id===e.pageId}>${b.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?a`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${b=>m({kind:e.kind,entityId:b.target.value})}>${[...new Set([e.entityId,...f(e.kind)])].map(b=>a`<option value=${b} ?selected=${b===e.entityId}>${this.hass?.states[b]?.attributes.friendly_name??b} · ${b}</option>`)}</select></label>`:a`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${b=>m({kind:"navigate",path:b.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let s=e.currentTarget,n=s.parentElement,p=n.parentElement.getBoundingClientRect(),g=n.getBoundingClientRect(),f=e.clientX-g.x,m=e.clientY-g.y,b=(F,M)=>Math.round(1e4*Math.max(0,Math.min(1,F/Math.max(1,M))))/100,_;s.setPointerCapture(e.pointerId),s.onpointermove=F=>{let M=n.getBoundingClientRect();_={x:b(F.clientX-f-p.x,p.width-M.width),y:b(F.clientY-m-p.y,p.height-M.height)},n.style.cssText=this.navStyle(_)},s.onlostpointercapture=F=>{s.onpointermove=s.onlostpointercapture=null,_&&this.edit(M=>{let y=M.pages.find(r=>r.id===this.page.id);y.chrome??={},y.chrome.positions={...y.chrome.positions,navigation:_}})}}renderNavigation(e){return e.items.length?a`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?a`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:u}${e.items.map(s=>{let n=s.action.kind==="page"&&s.action.pageId===this.page?.id;return a`<button class=${n||this.actionPressed(s.action)?"active":""} aria-current=${n?"page":u} aria-pressed=${s.action.kind==="toggle"?String(this.actionPressed(s.action)):u} aria-label=${s.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(s.action)}>${s.icon?a`<ha-icon icon=${s.icon}></ha-icon>`:u}<span>${s.title}</span></button>`})}</nav>`:u}navigationSettings(){let e=this._layout.navigation,s=g=>this.edit(f=>g(f.navigation)),n=(g,f)=>s(m=>{m.items=m.items.map(b=>b.id===g?{...b,...f}:b)}),p=(g,f)=>s(m=>{let b=g+f;b>=0&&b<m.items.length&&([m.items[g],m.items[b]]=[m.items[b],m.items[g]])});return a`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${g=>this.edit(f=>{g.target.value==="auto"?delete f.navigation:f.navigation={position:"bottom",items:this.singleDashboard?[]:f.pages.slice(0,12).map(m=>({id:m.id,title:m.title,action:{kind:"page",pageId:m.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?a`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${g=>s(f=>f.position=g.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([g,f])=>a`<option value=${g} ?selected=${g===e.position}>${f}</option>`)}</select></label>
      ${e.items.map((g,f)=>a`<details class="nav-item"><summary>${g.title}</summary><label>Titel<input maxlength="120" .value=${g.title} @change=${m=>n(g.id,{title:m.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${g.icon??""} @change=${m=>n(g.id,{icon:m.target.value.trim()})}></label>${this.actionFields(g.action,m=>n(g.id,{action:m}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${f===0} @click=${()=>p(f,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${f===e.items.length-1} @click=${()=>p(f,1)}>↓</button><button class="danger" @click=${()=>s(m=>m.items=m.items.filter(b=>b.id!==g.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>s(g=>g.items.push({id:E(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:u}</section>`}effectiveWidget(e){let s=this._overrides[e.id];return s?{...e,...s,view:{...e.view,...s.view}}:e}updateView(e,s){let n=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...n,...s,view:{...n?.view,...s.view}}}}themeOptions(e){let s=!e.planId||e.planId==="site"?"main":e.planId,n=this._catalog[s]?.settings.styles_custom??[],p=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...j.map(g=>[g.id,g.name??x(this.hass,`style_${g.id}`)]),...n.map(g=>[g.id,g.name])]);for(let g of[e.view?.theme,e.view?.zoom_style])g&&!p.has(g)&&p.set(g,g);return[...p.entries()]}settingsWidget(e){let s=this.page?.widgets.find(m=>m.id===e.targetWidgetId&&m.kind==="building")??this.page?.widgets.find(m=>m.kind==="building");if(!s)return a`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let n=this.effectiveWidget(s),p=n.view??{},g=m=>this.updateView(s,{view:m}),f=(m,b,_)=>a`<button class=${b?"active":""} ?disabled=${this.canEdit} @click=${_}>${m}</button>`;return a`<div class="control-card"><b>${e.title}</b>
      <div class="add">${f("Dach",n.showRoof!==!1,()=>this.updateView(s,{showRoof:n.showRoof===!1}))}${f("M\xF6bel",n.showFurniture!==!1,()=>this.updateView(s,{showFurniture:n.showFurniture===!1}))}
      ${f("Wetter",p.weather!==!1,()=>g({weather:p.weather===!1}))}
      ${f("W\xE4rme-Fokus",p.thermal_mode==="focus",()=>g({thermal_mode:p.thermal_mode==="focus"?"normal":"focus"}))}
      ${f("W\xE4rme sichtbar",p.thermal_mode!=="off",()=>g({thermal_mode:p.thermal_mode==="off"?"normal":"off"}))}
      ${f("Namen",p.room_names!==!1,()=>g({room_names:p.room_names===!1}))}
      ${f("Umgebung",p.surroundings!==!1,()=>g({surroundings:p.surroundings===!1}))}
      ${f("Etagen",p.explode===!0,()=>g({explode:!p.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let m={...this._overrides};delete m[s.id],this._overrides=m}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let s=(e.entities??[]).filter(Boolean);return s.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:s,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:s,show_header_toggle:!1}:null}showWidget(e){let s=e.entityId?this.hass?.states[e.entityId]:void 0,n=s?.state??"\u2013",p=String(s?.attributes.unit_of_measurement??""),g=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?a`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(f=>f.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:a`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return a`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):u} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:u}<span>${g||"Weiter"}</span></button>`;if(e.kind==="clock"){let f=new Date(this._time);return a`<div class="studio-clock"><div class="clock-digits">${f.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${f.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return a`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let f=Number(n),m=e.min??0,b=e.max??100,_=$(f,m,b);return a`<div class="widget-content">${e.showTitle!==!1?a`<small>${g}</small>`:u}<div class="gauge" style=${"--gauge:"+_+"%"}><div class="widget-value">${n} ${p}</div></div><div class="gauge-range">${m} · ${b}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let f=this.cardConfig(e);return this.canEdit?a`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${g}</b><small>${f?String(f.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:f?a`<homestudio-studio-native .hass=${this.hass} .config=${f}></homestudio-studio-native>`:a`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?a`<div class="widget-content">${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:u}${e.showTitle!==!1?a`<small>${g}</small>`:u}<div class="widget-value">${n} ${p}</div></div>`:a`<div class="widget-content">${e.showTitle!==!1?a`<small>${g}</small>`:u}<span class="widget-text">${e.text??""}</span></div>`}dashboardSettings(e,s,n){let p=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & W\xE4rme","cube-outline"],["controls","Bedienung","gesture-tap-button"]],g=this.singleDashboard?p:p.slice(0,2),f=g.some(([m])=>m===this._settingsCategory)?this._settingsCategory:"general";return a`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${g.map(([m,b,_])=>a`<button data-settings-category=${m} aria-pressed=${f===m} @click=${()=>{this._settingsCategory=m,this.requestUpdate()}}><ha-icon icon=${"mdi:"+_}></ha-icon><span>${b}</span></button>`)}
    </div>
    ${f==="general"?a`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${e.title} maxlength="120" @change=${m=>this.edit(b=>{b.pages.find(_=>_.id===e.id).title=m.target.value||"Seite"})}></label>
      <label>Ansicht in Home Assistant<select .value=${s.displayLayout??"tablet"} @change=${m=>this.edit(b=>b.displayLayout=m.target.value)}>${["tablet","desktop","phone","auto"].map(m=>a`<option value=${m} ?selected=${m===(s.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[m]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${s.kiosk===!0} @change=${m=>this.edit(b=>b.kiosk=m.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:this.singleDashboard?a`${l(this,e,f)}${f==="model"&&n?a`
        <button class="model-link" @click=${()=>{this._selected=n.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${o(this,n,this._catalog[n.planId==="site"?"main":n.planId]?.settings)}`:u}`:this.navigationSettings()}`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(n=>n.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let s=this.cameraElement(e),n=s?.currentView?.();if(!n||![n.theta,n.phi,n.radius,n.target?.x,n.target?.y,n.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let p=s.floorId??null;if(s.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===s.roomId)||e.floorId&&p!==e.floorId||!e.floorId&&p&&s.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:n,start_floor:p}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return a`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let s=(r,v,S)=>a`<label>${r}<input .value=${v} @change=${B=>S(B.target.value)}></label>`,n=(r,v,S,B)=>a`<label>${r}<select .value=${v} @change=${O=>B(O.target.value)}>${S.map(([O,V])=>a`<option value=${O} ?selected=${O===v}>${V}</option>`)}</select></label>`,p=r=>this.editWidget(e.id,r),g=he(e,this.device),f=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],m=e.view??{},b=e.appearance??{},_=r=>p({view:{...m,...r}}),F=r=>p({appearance:{...b,...r}}),M=(r,v,S)=>a`<label class="check"><input type="checkbox" .checked=${v} @change=${B=>S(B.target.checked)}>${r}</label>`,y=(r,v,S,B,O,V)=>a`<label>${r} · ${v}<input type="range" min=${S} max=${B} step=${O} .value=${String(v)} @change=${T=>V(Number(T.target.value))}></label>`;return a`<h3>${A(e.kind)}</h3>
      ${s("Titel",e.title,r=>p({title:r.slice(0,120)}))}
      ${e.kind==="text"?s("Text",e.text??"",r=>p({text:r.slice(0,2e3)})):u}
      ${M("Titel anzeigen",e.showTitle!==!1,r=>p({showTitle:r}))}
      ${e.kind==="sensor"?s("Icon (mdi:...)",e.icon??"",r=>p({icon:r.slice(0,100)})):u}
      ${e.kind==="gauge"?a`<div class="numbers">${s("Minimum",String(e.min??0),r=>{let v=Number(r);Number.isFinite(v)&&p({min:v})})}${s("Maximum",String(e.max??100),r=>{let v=Number(r);Number.isFinite(v)&&p({max:v})})}</div>`:u}
      ${e.kind==="entities"||e.kind==="chart"?a`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${r=>p({entities:r.target.value.split(/[\n,]+/).map(v=>v.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${r=>{let v=r.target.value;v&&p({entities:[...new Set([...e.entities??[],v])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(r=>a`<option value=${r}>${this.hass.states[r]?.attributes.friendly_name??r} · ${r}</option>`)}</select></label>`:u}
      ${e.kind==="ha-card"?a`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${r=>{try{p({cardConfig:R(r.target.value)}),this._error=""}catch(v){this._error=D(v)}}}></textarea></label><div class="add"><button @click=${()=>p({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(r=>r.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>p({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>p({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>p({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:u}
      ${e.kind==="settings"?a`${n("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(r=>r.kind==="building").map(r=>[r.id,r.title])],r=>p({targetWidgetId:r||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:u}
      ${e.kind==="navigation"?a`${s("Icon (mdi:...)",e.icon??"",r=>p({icon:r.slice(0,100)}))}${this.actionFields(this.widgetAction(e),r=>p({action:r,targetPageId:void 0}))}`:u}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?a`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${r=>p({entityId:r.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(r=>e.kind!=="weather"||r.startsWith("weather.")).sort().map(r=>a`<option value=${r}>${this.hass.states[r]?.attributes.friendly_name??r}</option>`)}</datalist>`:u}
      ${e.kind==="building"?a`${n("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(r=>r.id!=="main").map(r=>[r.id,r.name??r.id]),["site","Gesamtes Grundst\xFCck"]],r=>p({planId:r,floorId:void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
        ${f&&e.planId!=="site"?a`${n("Etage",e.floorId??"",[["","Alle Etagen"],...f.floors.map(r=>[r.id,r.name])],r=>p({floorId:r||void 0,roomIds:[],view:{...m,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${r=>p({roomIds:Array.from(r.target.selectedOptions,v=>v.value),view:{...m,start_view:null,start_floor:null}})}>${f.floors.filter(r=>!e.floorId||r.id===e.floorId).flatMap(r=>r.rooms.map(v=>a`<option value=${v.id} ?selected=${e.roomIds?.includes(v.id)}>${v.name} · ${r.name}</option>`))}</select></label>`:u}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${r=>p({showFurniture:r.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${M("Haus freistellen (Himmel und Raster ausblenden)",m.studio_transparent===!0,r=>{p({transparent:r?!0:e.transparent,view:{...m,studio_transparent:r}})})}
<label>Automatisch zur Startansicht zurück</label>
${n("Nach Inaktivit\xE4t",String(m.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],r=>_({idle_return:Number(r)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${m.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?a`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:a`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!m.start_view} @click=${()=>{_({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${n("Stil",m.theme??"neon",this.themeOptions(e),r=>_({theme:r}))}
      ${n("Stil beim Zoomen",m.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([r])=>r!=="auto"&&r!=="house")],r=>_({zoom_style:r}))}
      ${n("W\xE4rmedarstellung",m.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],r=>_({thermal_mode:r}))}
      ${n("Qualit\xE4t",m.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],r=>_({quality:r}))}
      ${n("W\xE4nde",m.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],r=>_({walls:r}))}
      ${n("Etagenansicht",m.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],r=>_({floor_stack:r}))}
      ${n("Ger\xE4tesymbole",m.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],r=>_({markers:r}))}
      ${n("Raumwerte",m.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],r=>_({heatmap:r}))}
      ${n("Wetterentit\xE4t",m.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(r=>r.startsWith("weather.")).map(r=>[r,r])],r=>_({weather_entity:r}))}
      <label>Akzentfarbe<input type="color" .value=${m.accent??"#37e0ff"} @change=${r=>_({accent:r.target.value})}></label>
      ${K.filter(([r])=>r!=="roof_fade").map(([r,v,S])=>M(v,typeof m[r]=="boolean"?!!m[r]:S,B=>_({[r]:B})))}
      </details>${o(this,e,f?.settings)}
      `:u}
      ${this.singleDashboard?u:a`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${r=>p({transparent:r.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${b.background??"#182535"} @change=${r=>F({background:r.target.value})}></label><label>Schriftfarbe<input type="color" .value=${b.color??"#e4eefb"} @change=${r=>F({color:r.target.value})}></label></div>
      ${y("Ecken",b.radius??20,0,40,1,r=>F({radius:r}))}
      ${y("Schriftfaktor",b.fontScale??1,.5,2.5,.1,r=>F({fontScale:r}))}
      ${y("Hintergrund-Deckkraft",b.opacity??.85,0,1,.05,r=>F({opacity:r}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(r=>a`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[r]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(g[r]*10)/10)} @change=${v=>{let S=v.target.valueAsNumber;Number.isFinite(S)&&this.position(e.id,{...g,[r]:S})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?a`<button @click=${()=>{let r={...e.responsive};delete r[this.device],p({responsive:r})}}>Desktop-Position übernehmen</button>`:u}
      <div class="add"><button @click=${()=>this.position(e.id,{...g,x:(100-g.width)/2,y:(100-g.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let r=E(),v=this.page.id,S=JSON.parse(JSON.stringify(e));if(S.id=r,S.bounds=ie({...S.bounds,x:S.bounds.x+2,y:S.bounds.y+2}),S.responsive)for(let B of Object.keys(S.responsive)){let O=S.responsive[B];O&&(S.responsive[B]=ie({...O,x:O.x+2,y:O.y+2}))}this.edit(B=>B.pages.find(O=>O.id===v)?.widgets.push(S)),this._selected=r}}>Duplizieren</button><button @click=${()=>{let r=this.page.id;this.edit(v=>{let S=v.pages.find(O=>O.id===r).widgets,B=S.findIndex(O=>O.id===e.id);S.push(...S.splice(B,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let r=this.page.id;this.edit(v=>{let S=v.pages.find(B=>B.id===r);S.widgets=S.widgets.filter(B=>B.id!==e.id),S.chrome&&e.kind==="weather"&&(S.chrome.showWeather=!1),S.chrome&&e.kind==="clock"&&(S.chrome.showClock=S.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,s=this.page;if(!e||!s)return a`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let n=this.canEdit,p=this.singleDashboard||!n&&this.hsUseOverview(s),g=!p,f=s.widgets.find(y=>y.kind==="building"),m=Se(e),b=this.singleDashboard?{...m,items:(e.navigation?.items??[]).filter(y=>y.action.kind!=="page"||y.action.pageId===s.id)}:m,_=this.frameSize,F=this._frameScale,M=this.editing?`width:${_.width*F}px;height:${_.height*F}px;--frame-width:${_.width}px;--frame-height:${_.height}px;--frame-scale:${F}`:"";return a`<div class="root ${n?"editing":""}" style=${$e(this.hsColor)}>
      ${this.editing?a`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?a`<select aria-label="Vorschauformat" .value=${this._device} @change=${y=>this._device=y.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:u}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:u}
      ${this._error?a`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:u}
      ${n?a`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(y=>a`<button class=${y===this._device?"active":""} @click=${()=>this._device=y}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[y]}</button>`)}</div>`:u}
      <main>
        <div class="workspace ${this.editing?n?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${M}>
          <div class="display-frame ${this.editing?this.device:""} ${g?"free-view":""}">
            ${g?this.hsFreeHeader(s):u}
            <div class="display-body nav-${b.position}">
          <div class="canvas ${g&&this.hsAutoStack(s)&&!n?"stacked":""} ${g&&n&&this._grid?"grid-on":""}" @pointerdown=${()=>{g&&n&&(this._selected="",this._inspectorTab="cards")}}>
            ${p?a`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${s} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:I(s.widgets,y=>y.id,y=>{let r=he(y,this.device);return a`<article class=${"widget widget-"+y.kind+" "+(y.transparent?"transparent ":"")+(n&&y.id===this._selected?"selected":"")} style=${`left:calc(${r.x}% + var(--hs-gap,0px));top:calc(${r.y}% + var(--hs-gap,0px));width:calc(${r.width}% - 2 * var(--hs-gap,0px));height:calc(${r.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${y.appearance?.background??"var(--hs-panel)"} ${Math.round((y.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${y.appearance?.color??"var(--hs-fg)"};--studio-radius:${y.appearance?.radius??20}px;--studio-font:${y.appearance?.fontScale??1}`} @pointerdown=${v=>{n&&(v.stopPropagation(),this._selected=y.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(y)}
              ${n?a`<button class="drag" aria-label="Element verschieben" @pointerdown=${v=>this.begin(v,y,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${y.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${v=>this.begin(v,y,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:u}
            </article>`})}
            ${n&&!s.widgets.length?a`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:u}
          </div>
          ${this.renderNavigation(b)}
          </div>
          </div>
          </div>
        </div>
        ${n?a`<div class="side-grip" @pointerdown=${y=>this.resizeSide(y)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([y,r])=>a`<button class=${this._inspectorTab===y?"active":""} @click=${()=>this._inspectorTab=y}>${r}</button>`)}</div>${this._inspectorTab==="page"?this.dashboardSettings(s,e,f):this._inspectorTab==="cards"?a`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${W.filter(([y])=>!this.singleDashboard||["clock","weather"].includes(y)&&!s.widgets.some(r=>r.kind===y)).map(([y,r])=>a`<button @click=${()=>this.add(y)}><ha-icon icon=${"mdi:"+H[y]}></ha-icon><span>${r}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${s.widgets.map(y=>a`<button class="layer-row" @click=${()=>{this._selected=y.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+H[y.kind]}></ha-icon>${y.title}</button>`)} `:this.inspector()}</aside>`:u}
      </main>
    </div>`}static styles=P`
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

  `}customElements.get(i+"-dashboard-editor")||customElements.define(i+"-dashboard-editor",d);class h extends d{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(i+"-dashboard-panel")||customElements.define(i+"-dashboard-panel",h);class w extends d{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(i+"-dashboard-card")||customElements.define(i+"-dashboard-card",w)}function De(c,a){let P=(a.angle+(c.rotation??0))*Math.PI/180,u=c.diameter/2+.1;return{x:c.x+Math.sin(P)*u,z:c.z+Math.cos(P)*u,y:c.y+c.height*a.height/100+(c.kind==="solar_thermal"?Math.cos(a.angle*Math.PI/180)*u*Math.tan((c.pitch??0)*Math.PI/180):0),port:c.id+":"+a.id}}function Ee(c,a){if(!c.length)return null;let P=c.slice(1).map((I,N)=>Math.hypot(I.x-c[N].x,I.y-c[N].y,I.z-c[N].z)),u=Math.min(1,Math.max(0,Number.isFinite(a)?a:0))*P.reduce((I,N)=>I+N,0);for(let I=0;I<P.length;I++){let N=P[I];if(N>1e-9&&u<=N+1e-9){let C=c[I],z=c[I+1],D=Math.min(1,u/N);return{x:C.x+(z.x-C.x)*D,y:C.y+(z.y-C.y)*D,z:C.z+(z.z-C.z)*D,dx:(z.x-C.x)/N,dy:(z.y-C.y)/N,dz:(z.z-C.z)/N}}u-=N}return{...c[c.length-1],dx:0,dy:1,dz:0}}var Fe=c=>JSON.stringify([c.plan,c.floor,c.tank,c.port]);function Ce(c,a){let P={ports:[],tanks:[],rooms:[],local:[]},u=[{id:"main",building:c,site:{on:!0,x:0,y:0,rot:0}},...a.filter(I=>I.site?.on&&I.building)];for(let I of u){if(!I.building||!I.site)continue;let N=I.site,C=N.rot*Math.PI/180,z=Math.cos(C),D=Math.sin(C),q=($,R)=>({x:$*z-R*D+N.x,z:$*D+R*z+N.y});for(let $ of I.building.floors){for(let E of $.rooms??[])P.rooms.push({plan:I.id,floor:$.id,name:E.name,points:E.points.map(([A,W])=>q(A,W))});let R=new Map;for(let E of $.thermal?.tanks??[]){let A={...q(E.x,E.z),plan:I.id,floor:$.id,floorName:$.name,tank:E.id,name:E.name,kind:E.kind??"storage",diameter:E.diameter,elevation:$.elevation,y:$.elevation+E.y,ports:[]};for(let W of E.ports??[]){let H={plan:I.id,floor:$.id,tank:E.id,port:W.id},K=De(E,W),j=K.y,x={...q(K.x,K.z),y:$.elevation+j},t={ref:H,key:Fe(H),point:x,role:W.role,name:W.name,tankName:E.name,floorName:$.name,height:W.height,angle:((W.angle+(E.rotation??0)-N.rot)%360+360)%360,localHeight:j};P.ports.push(t),A.ports.push(t),R.set(E.id+":"+W.id,x)}P.tanks.push(A)}for(let E of $.thermal?.pipes??[])P.local.push({role:E.role,points:E.points.map(A=>(A.port?R.get(A.port):void 0)??{...q(A.x,A.z),y:$.elevation+A.y})})}}return P}function dt(c){let a,P=me({...c,icon:u=>a(u)});a=ye({...c,weatherNames:P.weatherNames,hsHeatCatalog:Ce,hsPipeAt:Ee}),Pe({...c,...P,icon:a,prefix:"hs3d"})}export{dt as registerDashboard};
