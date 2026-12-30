function ie({LitElement:c,html:i,css:_,nothing:g,weatherEntity:y,icon:E}){var S={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function T(p){let f=p.flatMap(s=>[s.temperature,s.templow]).filter(Number.isFinite),e=f.length?Math.min(...f):0,t=f.length?Math.max(...f):1;return{min:e,span:Math.max(1,t-e)}}function F(p){return S[p]?.[0]??"weather-cloudy-alert"}function W(p){return/sunny|partlycloudy/.test(p??"")?"sun":/rain|lightning|hail/.test(p??"")?"rain":/snow/.test(p??"")?"snow":"cloud"}class k extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let f of this._unsubs)Promise.resolve().then(()=>f()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let f=this.widget?.entityId||this.hass&&y(this.hass),e=this.hass?.connection,t=f&&this.hass?.states?.[f];if(!f||!e||!t){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let s=Number(t.attributes?.supported_features??0),r=f+":"+s;if(r===this._key&&e===this._conn)return;this.stopForecasts(),this._conn=e,this._key=r,this._forecasts={};let l=this._generation;for(let[o,h]of[["daily",1],["hourly",2]])s&&!(s&h)||Promise.resolve().then(()=>e.subscribeMessage(u=>{if(l===this._generation&&this.isConnected){let v=u?.forecast??u?.event?.forecast;Array.isArray(v)&&(this._forecasts={...this._forecasts,[o]:v})}},{type:"weather/subscribe_forecast",entity_id:f,forecast_type:o})).then(u=>{if(l!==this._generation||!this.isConnected)return u();this._unsubs.push(u)}).catch(()=>{})}render(){let f=this.widget??{},e=f.entityId||this.hass&&y(this.hass),t=e&&this.hass?.states?.[e],s=t?.attributes??{},r=t?.state??"",l=this.hass?.language||"de",o=s.temperature_unit??"\xB0C",h=(m,$="\xB0")=>Number.isFinite(m)?Math.round(m)+$:"\u2013",u=m=>customElements.get("ha-icon")?i`<ha-icon class=${"wx-icon "+W(m)} icon=${"mdi:"+F(m)}></ha-icon>`:i`<span class="wx-icon symbol">${E(/rain|pour|hail|lightning/.test(m)?"rain":m==="sunny"?"sun":"cloud")}</span>`,v=(m,$)=>{let M=new Date(m);return Number.isFinite(M.getTime())?M.toLocaleString(l,$):"\u2013"},b=(this._forecasts.daily??[]).slice(0,5),P=(this._forecasts.hourly??[]).slice(0,6),A=T(b),a=Number.isFinite(s.temperature);return i`<section class="wx-card">${f.showTitle!==!1?i`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:g}<div class="current">${u(r)}<div class="reading"><strong>${a?h(s.temperature):"\u2013"}</strong><span>${S[r]?.[1]??"Keine Wetterdaten"} ${a&&o!=="\xB0C"?o:""}</span></div></div><div class="meta">${Number.isFinite(s.humidity)?i`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(s.humidity)} %</span>`:g}${Number.isFinite(s.wind_speed)?i`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${s.wind_speed} ${s.wind_speed_unit??""}</span>`:g}</div>
 ${P.length?i`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${P.map(m=>i`<div><span>${v(m.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${u(m.condition)}<b>${h(m.temperature)}</b></div>`)}</div></div>`:g}
 ${b.length?i`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${b.map(m=>{let $=m.temperature,M=m.templow,R=Number.isFinite($)&&Number.isFinite(M),D=Math.min(M,$),U=Math.max(M,$),te=R?Math.max(0,Math.min(100,(D-A.min)/A.span*100)):0,ge=R?Math.max(0,Math.min(100-te,(U-D)/A.span*100)):0;return i`<div class="day"><span>${v(m.datetime,{weekday:"short"})}</span>${u(m.condition)}<b class="low">${h(M)}</b><div class="track">${R?i`<i style=${"left:"+te+"%;width:"+ge+"%"}></i>`:g}</div><b>${h($)}</b></div>`})}</div>`:g}</section>`}static styles=_`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",k);var C=class extends c{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return i`<div class="native-host"></div>${this._error?i`<p>${this._error}</p>`:g}`}updated(){this.card&&(this.card.hass=this.hass);let p=JSON.stringify(this.config);p!==this.key&&(this.key=p,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let p=++this.generation;this._error="";let f=this.renderRoot.querySelector(".native-host");if(f){f.replaceChildren(),this.card=void 0;try{let e=window.loadCardHelpers;if(!e)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let t=await(await e()).createCardElement(this.config);if(p!==this.generation||!this.isConnected)return;this.card=t,t.hass=this.hass,f.append(t)}catch(e){p===this.generation&&(this._error=String(e.message??e))}}}static styles=_`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",C);function I(p,f,e){return e==="desktop"||e==="tablet"||e==="phone"?e:p==="auto"?f:p??"tablet"}function N(p,f,e){return Number.isFinite(p)&&e>f?Math.max(0,Math.min(100,(p-f)/(e-f)*100)):0}function q(p){let f=JSON.parse(p);if(!f||typeof f!="object"||Array.isArray(f)||typeof f.type!="string"||!f.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(f.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return f}var L=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],H=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],j={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},z=p=>L.find(([f])=>f===p)?.[1]??p,d=()=>"w_"+Math.random().toString(36).slice(2,12),n=p=>String(p?.message??p),x=p=>p.callWS({type:"homestudio/dashboard/get"}),w=class extends c{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let p=Math.floor(this.clientHeight);p>100&&(this._height=p)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return i`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let p=this.widget,f=this.renderRoot.querySelector("homestudio-card");if(!p||!f?.setConfig)return;let e={type:"custom:homestudio-card",plan:p.planId||"main",floor:p.floorId||void 0,rooms:p.roomIds?.length?p.roomIds:void 0,roof:p.showRoof!==!1,plain:p.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...p.view,idle_return:p.view?.idle_return??300,studio_start_floor:p.view?.start_floor??null,weather:p.view?.weather!==!1,studio_weather:!0},t=JSON.stringify(e);t!==this.key&&(f.setConfig(e),this.key=t)}static styles=_`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",w),{forecastRange:T,weatherNames:S,loadLayout:x,errorText:n,resolveProfile:I,gaugePercent:N,parseCardConfig:q,widgetId:d,widgetTitle:z,widgetKinds:L,widgetIcons:j,viewFlags:H}}function ae({LitElement:c,html:i,css:_,nothing:g,indexBuilding:y,weatherEntity:E,weatherNames:S,hsHeatCatalog:T,hsPipeAt:F}){if(customElements.get("homestudio-overview"))return;let W={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},k=z=>i`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${W[z]}></path>
    </svg>`,C=z=>String(z??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),I=(z,d)=>{let n=d&&z?.states?.[d];if(!n)return"";try{if(z.formatEntityState)return z.formatEntityState(n)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[n.state]??[n.state,n.attributes?.unit_of_measurement].filter(Boolean).join(" ")},N=(z,d)=>{let n=1/0,x=-1/0,w=1/0,p=-1/0;for(let s of z.rooms)for(let[r,l]of s.points)n=Math.min(n,r),x=Math.max(x,r),w=Math.min(w,l),p=Math.max(p,l);if(!Number.isFinite(n))return null;let f=(n+x)/2,e=(w+p)/2,t=(d?.rot??0)*Math.PI/180;return{x:f*Math.cos(t)-e*Math.sin(t)+(d?.x??0),z:f*Math.sin(t)+e*Math.cos(t)+(d?.y??0),y:z.elevation+z.height+1}};function q(z,d,n){let x=d.filter(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.z));if(!x.length)return[];let w=f=>F(x,f),p=z.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[z.role]||"Leitung";return[{...n,...w(.5),name:p,entity:z.entity},...(z.attachments??[]).map(f=>({...n,...w(Number.isFinite(f.position)?f.position:.5),entity:f.entity,name:f.name||f.kind||"Sensor",where:[p,n.where].join(" \xB7 ")}))]}function L(z,d){if(!z?.data.building)return[];let{data:n,watch:x}=z,w=x.all(n),p=[],f=z.roomsLocked||!!z._config.floor,e=z.isSite&&!f,t=e?n.plans.filter(s=>s.id==="main"||s.site?.on):[n.plans.find(s=>s.id===n.planId)??{id:n.planId}];for(let s of t){let r=e?w.get(s.id):z.hsShownPlan();if(!r)continue;let l=r.floors.filter(a=>(!z._config.floor||a.id===z._config.floor)&&a.rooms.some(m=>z.allowed(m.id)&&m.points.length>=3));if(!l.length)continue;let o=e?s.id:null,h=z.isSite&&f?"Grundst\xFCck":s.name||"Mein Zuhause",u={planId:o,planName:h},v=y(d,{...r,floors:l}).filter(a=>!z.roomsLocked||a.roomId&&z.allowed(a.roomId)),b=v.filter(a=>a.kind==="room"),P=a=>a===1?"1 Raum":a+" R\xE4ume",A=l.find(a=>a.elevation>=0)??l[0];p.push({...u,kind:"building",name:h,where:(l.length===1?"1 Etage":l.length+" Etagen")+" \xB7 "+P(b.length),anchor:N(A,s.id==="main"?null:s.site)});for(let a of l){let m=[h,a.name].filter(Boolean).join(" \xB7 "),$=a.id;if(p.push({...u,floorId:$,kind:"floor",name:a.name||"Etage",where:h+" \xB7 "+P(b.filter(D=>D.floorId===$).length)}),z.roomsLocked)continue;let M={...u,floorId:$,kind:"heat",where:m},R=new Map(T({floors:[a]},[]).ports.map(D=>[D.ref.tank+":"+D.ref.port,{...D.point,y:D.localHeight}]));for(let D of a.thermal?.tanks??[])p.push({...M,name:D.name||"Speicher",x:D.x,z:D.z,y:(D.y??0)+(D.height??1.6)/2,entity:D.top||D.middle||D.bottom,refs:[D.top,D.middle,D.bottom].filter(Boolean)});for(let D of a.thermal?.pipes??[])p.push(...q(D,(D.points??[]).map(U=>R.get(U.port)??U),M))}for(let a of v)p.push({...u,...a,where:[h,a.where].filter(Boolean).join(" \xB7 ")})}if(e)for(let s of x.site(n)?.siteThermalPipes??[])p.push(...q(s,s.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return p}let H={building:"Geb\xE4ude",room:"R\xE4ume",device:"Ger\xE4te",heat:"W\xE4rme"};class j extends c{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(d=>d.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=d=>{d.defaultPrevented||d.ctrlKey||d.altKey||d.metaKey||d.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||d.composedPath().some(n=>n.isContentEditable||["textarea","select","input"].includes(n.localName))||(d.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.modelKey=null}willUpdate(d){if(d.has("pageData")){let n=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==n&&(this.pageKey=n,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=d=>{let n=d.detail;if(n!==this.card||!n._config?.studio_overview)return;this.tapCard!==n&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=n,n.addEventListener("room-tap",this.tapRoom,!0));let x=[n,n.data.building,n.data.plans,n.watch.others,n._config.floor,n._config.rooms,this.hass?.entities];if((!this.modelKey||x.some((p,f)=>p!==this.modelKey[f]))&&(this.modelKey=x,this.targets=L(n,this.hass),this.selection&&(this.selection=this.targets.find(p=>p.planId===this.selection.planId&&p.kind===this.selection.kind&&p.floorId===this.selection.floorId&&p.name===this.selection.name&&p.entity===this.selection.entity)??null),n.hsPlan&&!this.targets.some(p=>p.planId===n.hsPlan))){n.returnHome();return}let w=[n.hsPlan,n.currentFloor(),n._roomId].join("|");w!==this.scope&&(this.scope=w,this.selection&&(n._roomId&&n._roomId!==this.selection.roomId||this.selection.floorId&&this.selection.floorId!==n.currentFloor()||this.selection.kind==="room"&&this.selection.roomId!==n._roomId)&&(this.selection=null),this.requestUpdate()),this.attach()};attach=(d=0)=>{if(!this.isConnected)return;let n=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!n){d<60&&(this.retry=setTimeout(()=>this.attach(d+1),120));return}if(this.viewer===n)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=n,n.studioProject=this.project,this.frameObserver?.disconnect();let x=0;this.frameObserver=new ResizeObserver(([w])=>{let{width:p,height:f}=w.contentRect;if(!p||!f)return;let e=p/f;x&&Math.abs(e/x-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===n&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&n.fit(0,!0)},160)),x=e}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&n.fit(0,!0),n.placeGround(),n.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world)}updated(){this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),this.project()}project=()=>{let d=this.viewer,n=this.renderRoot.querySelector(".pins");if(!d||!n||!this.anchors?.length)return;let x=n.clientWidth,w=n.clientHeight,p=[],f=d.controls.view.target.clone();for(let[e,t]of Array.from(n.children).entries()){let s=this.anchors[e]?.anchor;if(!s){t.hidden=!0;continue}let r=f.set(s.x,s.y,s.z).project(d.camera),l=(r.x+1)*x/2,o=(1-r.y)*w/2,h=t.offsetWidth||Number(t.dataset.width)||112,u=r.z>1||r.z<-1||l<h/2||l>x-h/2||o<(w<330?95:120)||o>w-75||p.some(v=>Math.abs(l-v.x)<(h+v.w)/2+8&&Math.abs(o-v.y)<48);if(!t.hidden&&t.dataset.width!==String(h)&&(t.dataset.width=String(h)),t.hidden!==u&&(t.hidden=u),!u){p.push({x:l,y:o,w:h});let v="translate("+Math.round(l)+"px,"+Math.round(o)+"px) translate(-50%,-100%)";t.style.transform!==v&&(t.style.transform=v)}}};reset=()=>{this.seq++,this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(d){this.hostPanel.updateView(this.widget,d)}tapRoom=d=>{let n=d.detail;if(!n?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===n.roomId)return;let x=this.targets.find(w=>w.kind==="room"&&(this.card.isSite&&!this.card.hsPlan?(w.planId==="main"?w.roomId:w.planId+":"+w.roomId)===n.roomId:w.planId===(this.card.hsPlan??null)&&w.roomId===n.roomId&&(!n.floorId||w.floorId===n.floorId)));x&&(d.stopPropagation(),this.go(x))};async go(d){if(!d||!this.card)return;let n=this.card,x=++this.seq;this.roofAuto=!0,this.selection=d,this.popup="",this.drawer=!1,this.query="",this.notice="",this.group=d.kind==="building"||d.kind==="floor"?"room":d.kind;let w=this.renderRoot.querySelector(".results");w&&(w.scrollTop=0),d.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),n.touch(),n.hsPlan=d.planId??null,n._floorId=d.floorId??n._config.floor??null,n._roomId=d.kind==="room"?d.roomId:null,n.roomApplied=!0,n.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await n.updateComplete;let p=n.view3d();await p?.updateComplete;for(let f=0;f<65&&this.isConnected&&this.seq===x;f++){let e=p?.viewer;if(e&&(!d.floorId||e.floorMap.has(d.floorId))){if(d.world){let t=e.controls.view.target.clone().set(d.x,d.y,d.z);e.controls.flyTo({target:t,radius:10,phi:.58},650),e.invalidate()}else if(d.kind==="device"||d.kind==="heat")e.focus(d.floorId,d.x,d.z,d.y??0,d.entity||null,{radius:d.kind==="heat"?5:4.4,phi:.68});else if(d.kind==="room"){let t=e.floorMap.get(d.floorId)?.floor.rooms.find(r=>r.id===d.roomId),s=t?Math.max(...t.points.map(([r,l])=>Math.hypot(r-d.x,l-d.z))):3;e.focus(d.floorId,d.x,d.z,.35,null,{radius:Math.max(4.6,s*2.1),phi:.4})}else e.fit(650,!0);return}await new Promise(t=>setTimeout(t,80))}this.seq===x&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(d){let n=this.viewer;if(!n)return;this.card.touch();let x=n.controls.view;if(d==="fit"){n.fit(550,!0);return}d==="top"?n.controls.flyTo({phi:x.phi<.2?.88:.06},450,!0):n.controls.flyTo({radius:Math.min(n.controls.maxRadius,Math.max(1,x.radius*(d==="plus"?.75:1.33)))},300,!0),n.invalidate()}button(d,n,x,w=null,p=!1){return i`<button
        class=${p?"named":"tool"}
        aria-label=${n}
        title=${n}
        aria-pressed=${w===null?g:String(w)}
        @click=${x}
      >
        ${k(d)}${p?i`<span>${n}</span>`:g}
      </button>`}weather(){let d=this.pageData.widgets.find(f=>f.kind==="weather");if(!d)return g;let n=this.hass?.states?.[d.entityId||E(this.hass)],x=n?.attributes?.temperature,w=n?.state,p=/rain|pour|hail|lightning/.test(w)?"rain":w==="sunny"?"sun":"cloud";return i`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${k(p)}<b
          >${Number.isFinite(x)?Math.round(x)+(n.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${S[w]?.[1]??"Wetter"}</span>
      </button>`}toggle(d){this.drawer=!1,this.popup=this.popup===d?"":d}filters(){let d=this.card?.hsPlan,n=this.targets.filter(p=>!d||p.planId===d),x=C(this.query).trim().split(/\s+/).filter(Boolean);if(x.length)return this.targets.filter(p=>{let f=p.refs??[p.entity],e=C([p.name,...f,...f.map(t=>this.hass?.states?.[t]?.attributes?.friendly_name),p.where,H[p.kind]].join(" "));return x.every(t=>e.includes(t))}).sort((p,f)=>Number(C(f.name).startsWith(x[0]))-Number(C(p.name).startsWith(x[0])));if(this.group==="building")return this.targets.filter(p=>p.kind==="building");let w=this.card?.currentFloor();return w&&this.floors.length>1&&this.group==="room"?n.filter(p=>p.kind===this.group&&p.floorId===w):n.filter(p=>p.kind===this.group)}row(d){let n=I(this.hass,d.entity),x=this.selection===d;return i`<button
        class="result"
        data-kind=${d.kind}
        aria-current=${x?"true":g}
        @click=${()=>this.go(d)}
      >
        <span class="glyph">${k(d.kind)}</span
        ><span class="info"><b>${d.name}</b><small>${d.where}</small></span>
        ${n?i`<span class="value">${n}</span>`:k("next")}
      </button>`}get activePlan(){return this.targets.find(d=>d.kind==="building"&&d.planId===(this.card?.hsPlan??null))}get floors(){return this.targets.filter(d=>d.kind==="floor"&&d.planId===(this.card?.hsPlan??null))}selectGroup(d){this.query="",this.group=d;let n=this.renderRoot.querySelector(".results");n&&(n.scrollTop=0)}sidebar(){let d=this.filters(),n=!!this.query.trim(),x=this.floors,w=this.targets.filter(o=>o.kind==="building"),p=x.find(o=>o.floorId===this.card?.currentFloor()),f=this.targets.filter(o=>o.kind==="room"),e=Object.keys(H).filter(o=>o==="building"||o==="room"||this.targets.some(h=>h.kind===o)),t=this.targets.filter(o=>o.kind==="heat"&&I(this.hass,o.entity)),s=this.targets.filter(o=>o.kind==="device"&&this.hass?.states?.[o.entity]?.state==="on"),r=t.length?t:s,l=n?"Treffer":this.group==="building"?"Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return i`<aside class=${this.drawer?"open":""} aria-label="Ziele">
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${k("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Raum, Gerät oder Speicher"
            .value=${this.query}
            @input=${o=>{this.query=o.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${o=>{o.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):i`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${e.map(o=>i`<button data-group=${o} aria-pressed=${!n&&this.group===o} @click=${()=>this.selectGroup(o)}>${k(o)}${H[o]}</button>`)}
        </div>
        <section class="results">
          ${!n&&this.group==="room"&&x.length>1?i`<div class="floors">${x.map(o=>i`<button aria-pressed=${p===o} @click=${()=>p===o?this.go(this.activePlan):this.go(o)}>${k("floor")}${o.name}</button>`)}</div>`:g}
          <h3 aria-live="polite">${l} <span>${d.length}</span></h3>
          ${d.length?d.map(o=>this.row(o)):i`<p>${this.card?.data?.error||(this.card?.data?.building?n?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}
          ${!n&&this.group==="building"&&w.length===1&&x.length>1?i`<h3>Etagen</h3>
                  ${x.map(o=>this.row(o))}`:g}
          ${!n&&this.group==="building"&&r.length?i`<h3>
                    ${t.length?"W\xE4rme":"Gerade aktiv"}
                    <button @click=${()=>this.selectGroup(t.length?"heat":"device")}>Alle anzeigen</button>
                  </h3>
                  ${r.slice(0,3).map(o=>this.row(o))}`:g}
          ${!n&&this.group==="building"&&!r.length&&f.length?i`<h3>Räume <button @click=${()=>this.selectGroup("room")}>Alle anzeigen</button></h3>
                  ${f.slice(0,3).map(o=>this.row(o))}`:g}
        </section>
        <button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>
          ${k("grid")}Freies Layout${k("next")}
        </button>
      </aside>`}inspector(){let d=this.popup==="settings",n=this.effective,x=n.view??{},w=this.card?._config?.room_names??!0,p=[["room_names","Raumnamen",w],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],f=()=>this.popup="";return i`<div class="shade" @click=${f}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-label=${d?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${d?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",f)}
          </div>
          ${d?i`<div class="prefs">
                    ${p.map(([e,t,s])=>i`<button role="switch" aria-checked=${e==="room_names"?w:x[e]??s} @click=${()=>this.change({view:{[e]:!(e==="room_names"?w:x[e]??s)}})}>${t}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${x.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:x.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let e={...this.hostPanel._overrides};delete e[this.widget.id],this.hostPanel._overrides=e,this.home()}}
                  >
                    ${k("reset")}Standard wiederherstellen
                  </button>`:i`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(e=>e.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!matchMedia("(pointer:coarse)").matches&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(d){d.key==="Escape"&&(this.drawer||this.popup||this.query)&&(d.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}render(){let d=this.effective,n=d.view??{},x=this.selection,w=this.card?._roomId&&n.room_panel!==!1,p=this.autoCutaway,f=d.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(m=>m.kind==="building").length>1,e={...d,showRoof:p?!1:d.showRoof,view:{studio_transparent:!0,surroundings:!1,...n,studio_overview:!0,room_names:f?this.overrides?.[d.id]?.view?.room_names===!0:n.room_names!==!1,markers:f&&n.markers==null?"none":n.markers??"important"}},t=new Date(this.tick),s=this.pageData.widgets.some(m=>m.kind==="clock"),r=d.planId==="site",l=this.activePlan,o=this.floors.find(m=>m.floorId===this.card?.currentFloor()),h=r?"Grundst\xFCck":l?.name||"Mein Zuhause",u=r&&l?.planId?l:null,v=x&&(x.kind==="device"||x.kind==="heat"),b=n.thermal_mode==="focus",P=this.targets.filter(m=>m.kind==="building"&&m.planId&&m.anchor);this.anchors=r&&!u&&!this.card?._roomId&&!this.card?._floorId&&!v&&P.length>1?P:[];let A=v&&!x.world&&this.viewer?.floorMap.get(x.floorId);A&&(this.anchors=[{...x,anchor:{x:x.x,y:x.y+A.floor.elevation+A.ty+.35,z:x.z},focus:!0}]);let a=this.query.trim()||"Raum oder Ger\xE4t suchen";return i`<div class="shell ${w?"room-open":""}" tabindex="-1" @keydown=${this.key}>
        <header>
          <div class="identity">
            <span class="logo">${k("home")}</span>
            <div><small>HomeStudio</small><strong>${this.pageData.title||"\xDCbersicht"}</strong></div>
          </div>
          <div class="context">
            ${this.weather()}
            ${s?i`<div class="clock"><b>${t.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b><span>${t.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span></div>`:g}
            ${this.hostPanel.setKiosk?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk(!this.kiosk)):g}
          </div>
        </header>
        <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
          ${k("search")}<span>${a}</span>${k("menu")}
        </button>
        ${this.drawer?i`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:g}
        ${this.sidebar()}
        <main>
          <div class="stage">
            <div class="crumbs" ?hidden=${!!w}>
              <button @click=${this.home} title="Zur Gesamtansicht">${k("home")}${h}</button>
              ${u?i`${k("next")}<button @click=${()=>this.go(u)}>${u.name}</button>`:g}
              ${o&&this.floors.length>1?i`${k("next")}<button @click=${()=>this.go(o)}>${o.name}</button>`:g}
            </div>
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${e}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(m=>i`<button class=${m.focus?"pin selected":"pin"} @click=${()=>this.go(m)}>${k(m.focus?"mark":"building")}<span>${m.name}</span></button>`)}
            </div>
            <div class="camera" ?hidden=${!!w}>
              ${this.button("plus","Vergr\xF6\xDFern",()=>this.camera("plus"))}${this.button("minus","Verkleinern",()=>this.camera("minus"))}
              ${this.button("top","Draufsicht wechseln",()=>this.camera("top"))}${this.button("fit","Ansicht einpassen",()=>this.camera("fit"))}
            </div>
            ${this.notice?i`<span class="notice" role="status">${this.notice}</span>`:g}
            ${v?i`<div class="focusDetail" role="status">
                    ${k(x.kind)}
                    <div class="info"><b>${x.name}</b><small>${x.where}</small></div>
                    <span class="reading"
                      >${(x.refs?.length?x.refs:[x.entity]).map(m=>I(this.hass,m)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>o?this.go(o):this.home())}
                  </div>`:g}
          </div>
          <footer>
            ${this.button("reset","\xDCbersicht",this.home,null,!0)}
            <div class="dock">
              ${this.button("roof","Dach",()=>{this.roofAuto=!1,this.change({showRoof:e.showRoof===!1})},e.showRoof!==!1,!0)}
              ${this.button("furniture","M\xF6bel",()=>this.change({showFurniture:d.showFurniture===!1}),d.showFurniture!==!1,!0)}
              ${this.button("heat","W\xE4rme",()=>this.change({view:{thermal_mode:b?"normal":"focus"}}),b,!0)}
            </div>
            ${this.button("settings","Ansicht",()=>this.toggle("settings"),this.popup==="settings",!0)}
          </footer>
        </main>
        ${this.popup?this.inspector():g}
      </div>`}static styles=_`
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
        grid-template-columns: clamp(290px, 23cqw, 354px) minmax(0, 1fr);
        grid-template-rows: 74px minmax(0, 1fr);
        gap: 14px 20px;
        padding: 0 24px 22px;
        background: linear-gradient(125deg, var(--hs-base,#121f2b), var(--hs-canvas,#0d1722) 64%);
        isolation: isolate;
        overflow: hidden;
      }
      header,
      .identity,
      .context,
      .clock,
      .weather,
      footer,
      .groups,
      .floors,
      .dock,
      .style,
      .panelHead,
      .search,
      .crumbs,
      .focusDetail {
        display: flex;
        align-items: center;
      }
      header {
        grid-column: 1/-1;
        justify-content: space-between;
        gap: 10px;
        border-bottom: 1px solid var(--line);
      }
      .identity {
        gap: 12px;
        min-width: 0;
      }
      .identity div {
        min-width: 0;
      }
      .identity strong {
        font-size: 20px;
        font-weight: 600;
        line-height: 1.3;
        letter-spacing: -0.6px;
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .identity small {
        font-size: 10px;
        text-transform: uppercase;
        color: var(--accent);
        font-weight: 650;
        letter-spacing: 1.8px;
      }
      .logo {
        display: grid;
        place-items: center;
        color: var(--accent);
        background: var(--hs-selected,#1c3938);
        border: 1px solid var(--hs-line,#8ff3cc23);
        border-radius: 15px;
        width: 44px;
        height: 44px;
        flex: none;
      }
      .logo svg {
        width: 24px;
        height: 24px;
      }
      .context {
        gap: 18px;
        flex: none;
      }
      .context span,
      .free,
      .tool,
      .named {
        color: var(--soft);
      }
      .context span {
        font-size: 13px;
      }
      .weather svg {
        color: var(--hs-accent,#a8d5fd);
        width: 24px;
        height: 24px;
      }
      .weather b {
        font-size: 17px;
        font-weight: 550;
      }
      .clock {
        gap: 11px;
        padding: 0 12px 0 22px;
        border-left: 1px solid var(--line);
      }
      .clock b {
        font-size: 26px;
        letter-spacing: -0.9px;
        font-weight: 500;
      }
      .clock span {
        white-space: nowrap;
        line-height: 1.25;
      }
      .tool {
        padding: 0;
        min-width: 44px;
        width: 44px;
        flex: none;
      }
      .context .tool {
        border: 1px solid var(--line);
      }
      aside,
      main,
      .panel {
        border-radius: 24px;
        border: 1px solid var(--line);
        background: var(--hs-panel,#16232f);
      }
      aside {
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        padding: 16px 14px 8px;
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
      .floors {
        gap: 6px;
        flex-wrap: wrap;
        margin-top: 12px;
      }
      .floors button {
        font-size: 12px;
        background: var(--hs-raised);
        max-width: 100%;
        overflow-wrap: anywhere;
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
      h3 button {
        font-size: 12px;
        color: var(--accent);
        min-height: 34px;
        padding: 0 6px;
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
      main {
        position: relative;
        display: flex;
        flex-direction: column;
        min-height: 0;
        min-width: 0;
        background: radial-gradient(ellipse at 49% 47%, var(--hs-glow,#304655) 0%, var(--hs-raised,#1d303e) 46%, var(--hs-panel,#15232f) 80%);
        overflow: hidden;
      }
      .stage {
        position: relative;
        min-height: 0;
        flex: 1;
        isolation: isolate;
      }
      homestudio-studio-building {
        position: absolute;
        inset: 0;
        z-index: 0;
      }
      .crumbs {
        position: absolute;
        left: 16px;
        top: 14px;
        gap: 2px;
        max-width: calc(100% - 32px);
        color: var(--soft);
        z-index: 3;
        background: var(--hs-chrome,#12212cbf);
        border: 1px solid var(--line);
        border-radius: 14px;
        backdrop-filter: blur(10px);
        overflow: auto;
        scrollbar-width: none;
      }
      .crumbs button {
        font-size: 13px;
        white-space: nowrap;
        min-width: max-content;
      }
      .crumbs button:last-child {
        color: var(--hs-fg,#eff8fb);
      }
      .crumbs button svg {
        width: 17px;
        color: var(--accent);
      }
      .crumbs > svg {
        width: 13px;
      }
      .camera {
        position: absolute;
        bottom: 16px;
        right: 16px;
        display: flex;
        flex-direction: column;
        border-radius: 15px;
        border: 1px solid var(--line);
        background: var(--hs-chrome,#11202dd9);
        backdrop-filter: blur(14px);
        z-index: 2;
        color: var(--soft);
      }
      .camera .tool:nth-child(3) {
        border-top: 1px solid var(--line);
        border-radius: 0;
      }
      .camera .tool {
        color: var(--hs-label,#d9e6f2);
      }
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
        min-height: 38px;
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
      footer {
        justify-content: center;
        gap: 16px;
        min-height: 76px;
        border-top: 1px solid var(--line);
        background: var(--hs-chrome,#111f2bc9);
        padding: 8px 12px;
      }
      .dock {
        gap: 6px;
        border-inline: 1px solid var(--line);
        padding: 0 16px;
      }
      .named {
        font-size: 14px;
        gap: 8px;
        min-width: 54px;
      }
      .focusDetail,
      .notice {
        position: absolute;
        bottom: 16px;
        left: 16px;
        max-width: calc(100% - 94px);
        min-width: min(330px, 70%);
        gap: 12px;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: var(--hs-chrome,#101f2ef5);
        padding: 10px 10px 10px 16px;
        z-index: 3;
        box-shadow: 0 8px 18px #0002;
      }
      .focusDetail > svg {
        color: var(--accent);
      }
      .reading {
        font-size: 15px;
      }
      .shade,
      .scrim {
        position: absolute;
        inset: 0;
        z-index: 5;
        background: #030d1755;
      }
      .panel {
        position: absolute;
        right: 24px;
        width: min(364px, calc(100% - 48px));
        bottom: 98px;
        padding: 16px 18px;
        z-index: 6;
        box-shadow: 0 16px 50px #0004;
        max-height: calc(100% - 110px);
        overflow: auto;
        scrollbar-width: thin;
      }
      .panel.weather {
        top: 72px;
        bottom: auto;
        display: block;
        max-height: calc(100% - 84px);
      }
      .panelHead,
      .style,
      .prefs button {
        justify-content: space-between;
        gap: 10px;
      }
      .panelHead strong {
        font-size: 18px;
        font-weight: 550;
      }
      .style {
        padding: 12px 0;
        border-bottom: 1px solid var(--line);
      }
      select {
        border: 1px solid var(--line);
        background: var(--hs-raised,#213240);
        border-radius: 12px;
        max-width: 68%;
        padding: 10px;
      }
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
      @container studio (max-width:1100px) {
        .clock span {
          display: none;
        }
        .shell {
          grid-template-columns: 270px minmax(0, 1fr);
          padding: 0 12px 12px;
          gap: 12px;
          grid-template-rows: 66px 1fr;
        }
        .named {
          flex-direction: column;
          font-size: 12px;
          gap: 4px;
          min-height: 54px;
          padding: 0 9px;
        }
        footer {
          gap: 6px;
          min-height: 70px;
        }
        .dock {
          padding: 0 6px;
        }
        aside {
          padding: 12px 10px 6px;
        }
        .result {
          gap: 8px;
          padding: 11px 8px;
        }
        .groups button {
          font-size: 11px;
        }
        kbd {
          display: none;
        }
      }
      @container studio (max-width:790px) or (max-height:480px) {
        .shell {
          grid-template-columns: 1fr;
          grid-template-rows: 60px 46px minmax(0, 1fr);
          gap: 10px;
          padding: 0 10px 10px;
        }
        .mobileSearch,
        .mobileHead,
        .scrim {
          display: flex !important;
        }
        .mobileSearch {
          background: var(--hs-raised,#1d2d3a);
          border: 1px solid var(--line);
          color: var(--soft);
          gap: 12px;
          justify-content: flex-start;
        }
        .mobileSearch svg:last-child {
          margin-left: auto;
        }
        .mobileHead {
          align-items: center;
          justify-content: space-between;
          margin: 0 0 6px 6px;
        }
        aside {
          position: absolute;
          z-index: 6;
          inset: 8px;
          max-width: 400px;
          box-shadow: 0 10px 36px #09111755;
        }
        aside:not(.open) {
          display: none;
        }
        .search input {
          font-size: 16px;
        }
        .context {
          gap: 8px;
        }
        .clock {
          padding: 0 5px 0 10px;
        }
        .clock b {
          font-size: 20px;
        }
        .identity strong {
          font-size: 16px;
        }
        .identity small {
          font-size: 9px;
        }
        .logo {
          width: 36px;
          height: 36px;
          border-radius: 12px;
        }
        .logo svg {
          width: 20px;
        }
        .context span {
          display: none;
        }
        .weather {
          padding: 0 4px;
          gap: 5px;
        }
        .weather b {
          font-size: 15px;
        }
        .panel {
          right: 10px;
          bottom: 78px;
          max-height: calc(100% - 90px);
          width: min(370px, calc(100% - 20px));
        }
        .camera {
          right: 9px;
          bottom: 12px;
        }
        .crumbs {
          top: 9px;
          left: 9px;
          max-width: calc(100% - 18px);
        }
        .focusDetail {
          bottom: 10px;
          left: 8px;
          max-width: calc(100% - 72px);
          gap: 6px;
          padding: 6px 8px;
        }
        .focusDetail > svg {
          display: none;
        }
        .focusDetail .reading {
          font-size: 13px;
        }
        .groups button {
          font-size: 12px;
        }
      }
      @container studio (max-width:520px) {
        .identity {
          gap: 7px;
        }
        .context {
          gap: 4px;
        }
        .clock b {
          font-size: 18px;
        }
        .named {
          font-size: 11px;
          padding: 2px 3px;
          min-width: 0;
          flex: 1;
        }
        .dock {
          flex: 3;
          gap: 2px;
          padding: 0;
          border: none;
        }
        footer {
          gap: 2px;
          padding-inline: 4px;
        }
        .crumbs button,
        .pin {
          padding: 0 9px;
          font-size: 12px;
        }
        .pin {
          gap: 5px;
          max-width: 48%;
        }
        .pin svg {
          display: none;
        }
      }
      @container studio (max-height:550px) {
        .named {
          flex-direction: row;
          min-height: 44px;
        }
        footer {
          min-height: 52px;
          padding: 4px;
        }
        .camera {
          flex-direction: row;
        }
        .camera .tool:nth-child(3) {
          border-top: 0;
        }
        .focusDetail {
          bottom: 5px;
          left: 5px;
          max-width: calc(100% - 206px);
          min-width: 0;
        }
      }
      @container studio (max-height:480px) {
        .shell {
          grid-template-rows: 48px minmax(0, 1fr);
          grid-template-columns: minmax(0, 1fr) minmax(180px, 36%);
          gap: 6px;
        }
        header {
          grid-column: 1;
        }
        .identity,
        .mobileHead,
        .context span,
        .logo,
        .clock span {
          display: none !important;
        }
        main {
          grid-column: 1/-1;
        }
        .mobileSearch {
          margin-top: 4px;
          font-size: 12px;
        }
        .mobileSearch svg:last-child {
          display: none;
        }
        .groups {
          padding: 4px 0;
        }
        .groups button {
          min-height: 42px;
          gap: 1px;
        }
        aside {
          padding-top: 8px;
        }
        .panel {
          bottom: 12px;
          max-height: calc(100% - 24px);
        }
      }
      @container studio (max-width:480px) and (max-height:550px) {
        .named {
          flex-direction: column;
        }
        .focusDetail {
          bottom: 60px;
          max-width: calc(100% - 10px);
        }
        .context .weather,
        .identity {
          display: none;
        }
      }

      /* Embedded mode retains the saved free-canvas geometry and uses the same 3D navigation. */
      :host([embedded]) .shell{display:block;padding:0;position:relative}
      :host([embedded]) main{width:100%;height:100%;border-radius:var(--studio-radius,20px);border-color:var(--hs-line)}
      :host([embedded]) header,:host([embedded]) aside:not(.open),:host([embedded]) aside>.free,:host([embedded][separate]) footer{display:none!important}
      :host([embedded]) .mobileSearch{display:flex!important;position:absolute;right:14px;top:14px;min-height:44px;background:var(--hs-chrome);border-color:var(--hs-line);font-size:13px;color:var(--hs-label);z-index:3}
      :host([embedded]) .mobileSearch svg:last-child{display:none}
      :host([embedded]) .crumbs{max-width:calc(100% - 270px)}
      :host([embedded]) .scrim{display:block!important}
      :host([embedded]) .mobileHead{display:flex!important;justify-content:space-between;align-items:center}
      :host([embedded]) aside.open{display:flex;position:absolute;inset:8px;max-width:360px;z-index:6;background:var(--hs-panel);box-shadow:0 12px 50px #0003}
      :host([embedded]) .panel{bottom:14px;max-height:calc(100% - 28px);right:14px}
      :host([embedded]) .panel.weather{top:12px;bottom:auto}
      :host([embedded]) .shell.room-open .mobileSearch{display:none!important}
      .shell :is(.pin,.crumbs,.camera,.focusDetail,.notice){background:color-mix(in srgb,var(--hs-chrome) 94%,transparent)}
      .shell .pin.selected,.shell .pin:hover{background:var(--hs-selected)}
      .shell .prefs i:before{background:var(--hs-mark)}
      .shell .reading{white-space:normal;text-wrap:balance}
      .shell .focusDetail{width:max-content}
      :host([embedded]) .mobileSearch{justify-content:center}
      .shell .prefs button[aria-checked=false] i:before{background:white}
      .shell button:hover{color:var(--hs-fg);background-color:var(--hs-raised)}
      .shell button[aria-pressed=true]:hover{color:var(--hs-accent);background-color:var(--hs-selected)}
      .panelHead{margin-bottom:6px}
      @container studio (max-width:740px){
        :host([embedded]) .mobileSearch span{display:none}
        :host([embedded]) .mobileSearch{font-size:0;gap:0;right:10px;top:10px;margin:0;padding:0;width:44px}
        :host([embedded]) .crumbs{max-width:calc(100% - 74px)}
      }
      @container studio (max-width:420px) or (max-height:390px){
        :host([embedded]) .camera{display:none}
        :host([embedded]) .focusDetail{max-width:calc(100% - 18px);bottom:8px}
      }

      @media (prefers-reduced-motion: reduce) {
        button {
          transition: none;
        }
      }
    `}return customElements.define("homestudio-overview",j),customElements.define("homestudio-map",class extends j{updated(){super.updated(),this.toggleAttribute("separate",this.pageData.widgets.some(z=>z.kind==="settings"))}}),k}var J=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function X(c){return typeof c=="string"&&/^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():null}function Y(c){return[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))}function O(c,i,_){let g=Y(i);return"#"+Y(c).map((y,E)=>Math.round(y+(g[E]-y)*_).toString(16).padStart(2,"0")).join("")}function se(c){let i=X(c)??J[0][1],_=J.find(N=>N[1]===i),[g,y,E]=Y(i).map(N=>Math.pow((N/255+.055)/1.055,2.4)),S=.2126*g+.7152*y+.0722*E>.28,T=S?"#ffffff":"#06070a",F=S?"#1e2024":"#f6f8fa",W=_?i:O(i,T,S?.58:.56),k=_?.[2]??O(i,S?"#08080a":"#ffffff",S?.62:.65),C=N=>O(W,F,N),I={base:W,canvas:O(W,T,S?.18:.12),panel:S?O(W,T,.61):C(.046),raised:S?O(W,T,.88):C(.083),field:S?C(.036):O(W,T,.28),fg:F,soft:C(.7),label:C(.81),accent:k,selected:O(W,k,S?.13:.16),line:C(.135),edge:C(.22),glow:O(C(S?.06:.122),k,S?.035:.105),chrome:S?O(W,T,.7):C(.028),hint:C(.6),mark:S?"#ffffff":"#13211e",scheme:S?"light":"dark",gold:S?"#774407":"#f4d492",heat:S?"#954426":"#ffc4a1"};return Object.entries(I).map(([N,q])=>"--hs-"+N+":"+q).join(";")}var K=(c,i)=>Number.isFinite(c)?c:i,B=(c,i,_)=>Math.max(i,Math.min(_,c)),G=c=>Math.round(c*1e4)/1e4;function Q(c,i){return{...c.responsive?.[i]??c.bounds}}function V(c,i){return Number.isFinite(i)&&i>0?Math.round(c/i)*i:c}function Z(c,i=0){let _=G(B(V(K(c.width,10),i),1,100)),g=G(B(V(K(c.height,10),i),1,100));return{x:G(B(V(K(c.x,0),i),0,100-_)),y:G(B(V(K(c.y,0),i),0,100-g)),width:_,height:g}}function oe(c,i,_,g=0){let y=Z(c);return{...y,x:G(B(V(y.x+K(i,0),g),0,100-y.width)),y:G(B(V(y.y+K(_,0),g),0,100-y.height))}}function ne(c,i,_,g=0){let y=Z(c);return{...y,width:G(B(V(y.width+K(i,0),g),1,100-y.x)),height:G(B(V(y.height+K(_,0),g),1,100-y.y))}}function re(c,i,_){let g=Z(_);return i==="base"?{...c,bounds:g}:{...c,responsive:{...c.responsive,[i]:g}}}function ee(c,i){return!c||typeof c!="object"||!("kind"in c)?!1:c.kind==="page"?"pageId"in c&&typeof c.pageId=="string"&&i.has(c.pageId):c.kind==="more-info"||c.kind==="toggle"||c.kind==="scene"?!("entityId"in c)||typeof c.entityId!="string"||c.entityId.length>255||/\s/.test(c.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(c.entityId)?!1:c.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(c.entityId):c.kind==="scene"?c.entityId.startsWith("scene."):!0:c.kind==="navigate"?"path"in c&&typeof c.path=="string"&&c.path.length<=512&&c.path.startsWith("/")&&!c.path.startsWith("//")&&!/[\\\x00-\x20]/.test(c.path):!1}function de(c,i={}){return c.widgets.filter(g=>g.kind==="building").length!==1?"free":i.session?i.session:c.presentation==="free"||c.presentation==="overview"?c.presentation:c.widgets.every(g=>["building","clock","weather","settings"].includes(g.kind))&&new Set(c.widgets.map(g=>g.kind)).size===c.widgets.length&&!i.embedded?"overview":"free"}function le(c){return c.navigation?c.navigation:{position:"bottom",items:c.pages.length>1?c.pages.map(i=>({id:i.id,title:i.title,action:{kind:"page",pageId:i.id}})):[]}}function he({LitElement:c,html:i,css:_,nothing:g,repeat:y,loadLayout:E,loadPlans:S,loadBuilding:T,errorText:F,resolveProfile:W,gaugePercent:k,parseCardConfig:C,widgetId:I,widgetTitle:N,widgetKinds:q,widgetIcons:L,viewFlags:H,looks:j,translate:z,icon:d,prefix:n="homestudio"}){class x extends c{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:t,height:s}=this.frameSize,r=Math.max(1,e.clientWidth-28),l=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,r/t,l/s)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let t of this.page?.widgets??[])t.kind==="building"&&this.catalog(!t.planId||t.planId==="site"?"main":t.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let t=await E(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(t.layout.displayLayout)&&(this._device=t.layout.displayLayout),(this._layout===null||t.revision!==this.revision||e)&&(this._layout=t.layout,this.revision=t.revision,this.hsModes={},this._overrides={},t.layout.pages.some(s=>s.id===this._page)||(this._page=t.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await S(this.hass)).plans)}catch(t){this._error=F(t)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let t=this.pending;if(!t.has(e)){t.add(e);try{let s=await T(this.hass,e);this._catalog={...this._catalog,[e]:s.building}}catch(s){this._error=F(s)}finally{t.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=F(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get page(){return this._layout?.pages.find(e=>e.id===this._page)??this._layout?.pages[0]}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return W(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let t=JSON.parse(JSON.stringify(this._layout));e(t),this._layout=t,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let t=e?this.past:this.future,s=e?this.future:this.past,r=t.pop();r&&(s.push(this._layout),this._layout=r,this._dirty=!0,this._historyVersion++,r.pages.some(l=>l.id===this._page)||(this._page=r.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let t=e.currentTarget,s=e.clientX,r=this._sideWidth;t.setPointerCapture(e.pointerId);let l=h=>this._sideWidth=Math.max(280,Math.min(560,r+s-h.clientX)),o=()=>{t.removeEventListener("pointermove",l),t.removeEventListener("pointerup",o),t.removeEventListener("pointercancel",o)};t.addEventListener("pointermove",l),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o)}editWidget(e,t){let s=this.page?.id;this.edit(r=>{let l=r.pages.find(o=>o.id===s);l&&(l.widgets=l.widgets.map(o=>o.id===e?{...o,...t}:o))})}position(e,t){let s=this.page?.id;this.edit(r=>{let l=r.pages.find(u=>u.id===s),o=l?.widgets.find(u=>u.id===e);if(!o)return;let h=this.device==="desktop"&&!o.responsive?.desktop?"base":this.device;l.widgets=l.widgets.map(u=>u.id===e?re(u,h,t):u),l.presentation="free",this.hsModes&&delete this.hsModes[s]})}add(e){if(!this.page||this.page.widgets.length>=80)return;let t=I(),s=this.page.id,r=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},l={id:t,kind:e,title:N(e),bounds:r,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(o=>{let h=o.pages.find(u=>u.id===s);h?.widgets.push(l),h&&h.presentation!=="overview"&&(h.presentation="free")}),this._selected=t,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,t=I(),s=(o,h,u,v)=>({x:o,y:h,width:u,height:v}),r=(o,h,u,v,b={})=>({id:I(),kind:o,title:h,bounds:u,responsive:{phone:v},...b}),l=[r("building","Haus",s(28,0,72,100),s(0,15,100,67),{id:t,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),r("clock","Uhr",s(0,0,28,30),s(0,0,50,15)),r("weather","Wetter",s(0,30,28,35),s(50,0,50,15)),r("settings","Haussteuerung",s(0,65,28,35),s(0,82,100,18),{targetWidgetId:t})];this.edit(o=>{let h=o.pages.find(u=>u.id===e);h.presentation="free",h.widgets=l}),this._selected=t,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=I();this.edit(t=>t.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(t=>{t.pages=t.pages.filter(s=>s.id!==e),t.startPageId===e&&(t.startPageId=t.pages[0].id);for(let s of t.pages)for(let r of s.widgets)r.targetPageId===e&&(r.targetPageId=t.startPageId),r.action?.kind==="page"&&r.action.pageId===e&&(r.action={kind:"page",pageId:t.startPageId});t.navigation&&(t.navigation.items=t.navigation.items.filter(s=>s.action.kind!=="page"||s.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,t,s){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let r=this.renderRoot.querySelector(".canvas");r&&(this._selected=t.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:t.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:r.getBoundingClientRect(),bounds:{...Q(t,this.device)},resize:s},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let t=this.drag;if(!t||t.pointer!==e.pointerId||!t.rect.width||!t.rect.height)return;let s=(e.clientX-t.x)/t.rect.width*100,r=(e.clientY-t.y)/t.rect.height*100,l=this._snap?2:0;this.position(t.id,t.resize?ne(t.bounds,s,r,l):oe(t.bounds,s,r,l))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return X(this._layout?.background)||"#101827"}hsSetColor(e){let t=X(e);this.canEdit&&this.localName===n+"-dashboard-editor"&&t&&t!==this.hsColor&&this.edit(s=>s.background=t)}hsChooseColor(){if(!this.canEdit||this.localName!==n+"-dashboard-editor")return g;let e=this.hsColor;return i`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${J.map(([t,s,r])=>i`<button class="hs-sample" aria-pressed=${e===s} @click=${()=>this.hsSetColor(s)}><span class="hs-paint" style=${"background:"+s+";color:"+r}><i></i></span>${t}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${t=>this.hsSetColor(t.target.value)}></label></section>`}hsFreeHeader(e){return i`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(t=>t.kind==="building").length===1?i`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${d("building")}<span>Hausansicht</span></button>`:g}
        ${this.setKiosk||this.editing?i`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${d(this.kioskActive?"shrink":"expand")}</button>`:g}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let t=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return i`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let s=this.page.widgets.find(v=>v.kind==="building"),r=this.effectiveWidget(s),l=(v,b,P,A)=>i`<button ?disabled=${this.canEdit} aria-label=${v} title=${v} aria-pressed=${P==null?g:String(P)} @click=${A}>${d(b)}<span>${v}</span></button>`,o=v=>this.updateView(s,v),h=r.view?.thermal_mode==="focus",u=t()?.autoCutaway?!1:r.showRoof!==!1;return i`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>t()?.home()}>${d("reset")}</button></div><div class="hs-tiles">
        ${l("Dach","roof",u,()=>{let v=t();v&&(v.roofAuto=!1),o({showRoof:!u})})}
        ${l("M\xF6bel","furniture",r.showFurniture!==!1,()=>o({showFurniture:r.showFurniture===!1}))}
        ${l("W\xE4rme","heat",h,()=>o({view:{thermal_mode:h?"normal":"focus"}}))}
        ${l("Ansicht","settings",null,()=>t()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?i`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>t()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(t=>["building","clock","weather","settings"].includes(t.kind)&&!t.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(t=>t.kind)).size}hsUseOverview(e){if(!e)return!1;let t=this.hsModes?.[e.id];if(!t&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{t=localStorage.getItem(this.hsOverviewKey(e))}catch{}return de(e,{embedded:this.localName===n+"-dashboard-card",session:t==="free"||t==="overview"?t:void 0})==="overview"}hsToggleOverview(e,t){if(this.canEdit)return;let s=t?"overview":"free";if((this.hsModes??={})[e.id]=s,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),s)}catch{}this.requestUpdate()}setPresentation(e,t){this.hsModes&&delete this.hsModes[e],this.edit(s=>{s.pages.find(r=>r.id===e).presentation=t})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!ee(e,new Set(this._layout.pages.map(t=>t.id))))){if(e.kind==="page")this._page=e.pageId,this._selected="";else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let t=this.hass?.states[e.entityId];if(!t||t.state==="unavailable"||e.kind==="toggle"&&t.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let s=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(s,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(r=>this._error=F(r))}catch(r){this._error=F(r)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,t){let s=Object.keys(this.hass?.states??{}).filter(u=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(u)).sort(),r=s.filter(u=>/^(?:light|switch|fan|input_boolean)\./.test(u)),l=s.filter(u=>u.startsWith("scene.")),o=u=>u==="toggle"?r:u==="scene"?l:s,h=u=>{ee(u,new Set(this._layout.pages.map(v=>v.id)))?(this._error="",t(u)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return i`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${u=>{let v=u.target.value;v==="page"&&h({kind:v,pageId:this._layout.startPageId}),["more-info","toggle","scene"].includes(v)&&o(v).length&&h({kind:v,entityId:o(v)[0]}),v==="navigate"&&h({kind:v,path:"/lovelace"})}}><option value="page">Dashboard-Seite öffnen</option><option value="more-info" ?disabled=${!s.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!r.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!l.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?i`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${u=>h({kind:"page",pageId:u.target.value})}>${this._layout.pages.map(u=>i`<option value=${u.id} ?selected=${u.id===e.pageId}>${u.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?i`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${u=>h({kind:e.kind,entityId:u.target.value})}>${[...new Set([e.entityId,...o(e.kind)])].map(u=>i`<option value=${u} ?selected=${u===e.entityId}>${this.hass?.states[u]?.attributes.friendly_name??u} · ${u}</option>`)}</select></label>`:i`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${u=>h({kind:"navigate",path:u.target.value.trim()})}></label>`}`}renderNavigation(e){return e.items.length?i`<nav class="dashboard-nav" aria-label="Dashboard-Navigation">${e.items.map(t=>{let s=t.action.kind==="page"&&t.action.pageId===this.page?.id;return i`<button class=${s||this.actionPressed(t.action)?"active":""} aria-current=${s?"page":g} aria-pressed=${t.action.kind==="toggle"?String(this.actionPressed(t.action)):g} aria-label=${t.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(t.action)}>${t.icon?i`<ha-icon icon=${t.icon}></ha-icon>`:g}<span>${t.title}</span></button>`})}</nav>`:g}navigationSettings(){let e=this._layout.navigation,t=l=>this.edit(o=>l(o.navigation)),s=(l,o)=>t(h=>{h.items=h.items.map(u=>u.id===l?{...u,...o}:u)}),r=(l,o)=>t(h=>{let u=l+o;u>=0&&u<h.items.length&&([h.items[l],h.items[u]]=[h.items[u],h.items[l]])});return i`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${l=>this.edit(o=>{l.target.value==="auto"?delete o.navigation:o.navigation={position:"bottom",items:o.pages.slice(0,12).map(h=>({id:h.id,title:h.title,action:{kind:"page",pageId:h.id}}))}})}><option value="auto">Automatisch · alle Seiten unten</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?i`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${l=>t(o=>o.position=l.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([l,o])=>i`<option value=${l} ?selected=${l===e.position}>${o}</option>`)}</select></label>
      ${e.items.map((l,o)=>i`<details class="nav-item"><summary>${l.title}</summary><label>Titel<input maxlength="120" .value=${l.title} @change=${h=>s(l.id,{title:h.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${l.icon??""} @change=${h=>s(l.id,{icon:h.target.value.trim()})}></label>${this.actionFields(l.action,h=>s(l.id,{action:h}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${o===0} @click=${()=>r(o,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${o===e.items.length-1} @click=${()=>r(o,1)}>↓</button><button class="danger" @click=${()=>t(h=>h.items=h.items.filter(u=>u.id!==l.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>t(l=>l.items.push({id:I(),title:"Neuer Button",action:{kind:"page",pageId:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Seiten und Geräte.</small>`:g}</section>`}effectiveWidget(e){let t=this._overrides[e.id];return t?{...e,...t,view:{...e.view,...t.view}}:e}updateView(e,t){let s=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...s,...t,view:{...s?.view,...t.view}}}}themeOptions(e){let t=!e.planId||e.planId==="site"?"main":e.planId,s=this._catalog[t]?.settings.styles_custom??[],r=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...j.map(l=>[l.id,l.name??z(this.hass,`style_${l.id}`)]),...s.map(l=>[l.id,l.name])]);for(let l of[e.view?.theme,e.view?.zoom_style])l&&!r.has(l)&&r.set(l,l);return[...r.entries()]}settingsWidget(e){let t=this.page?.widgets.find(h=>h.id===e.targetWidgetId&&h.kind==="building")??this.page?.widgets.find(h=>h.kind==="building");if(!t)return i`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let s=this.effectiveWidget(t),r=s.view??{},l=h=>this.updateView(t,{view:h}),o=(h,u,v)=>i`<button class=${u?"active":""} ?disabled=${this.canEdit} @click=${v}>${h}</button>`;return i`<div class="control-card"><b>${e.title}</b>
      <div class="add">${o("Dach",s.showRoof!==!1,()=>this.updateView(t,{showRoof:s.showRoof===!1}))}${o("M\xF6bel",s.showFurniture!==!1,()=>this.updateView(t,{showFurniture:s.showFurniture===!1}))}
      ${o("Wetter",r.weather!==!1,()=>l({weather:r.weather===!1}))}
      ${o("W\xE4rme-Fokus",r.thermal_mode==="focus",()=>l({thermal_mode:r.thermal_mode==="focus"?"normal":"focus"}))}
      ${o("W\xE4rme sichtbar",r.thermal_mode!=="off",()=>l({thermal_mode:r.thermal_mode==="off"?"normal":"off"}))}
      ${o("Namen",r.room_names!==!1,()=>l({room_names:r.room_names===!1}))}
      ${o("Umgebung",r.surroundings!==!1,()=>l({surroundings:r.surroundings===!1}))}
      ${o("Etagen",r.explode===!0,()=>l({explode:!r.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let h={...this._overrides};delete h[t.id],this._overrides=h}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let t=(e.entities??[]).filter(Boolean);return t.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:t,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:t,show_header_toggle:!1}:null}showWidget(e){let t=e.entityId?this.hass?.states[e.entityId]:void 0,s=t?.state??"\u2013",r=String(t?.attributes.unit_of_measurement??""),l=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?i`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(o=>o.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:i`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return i`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):g} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:g}<span>${l||"Weiter"}</span></button>`;if(e.kind==="clock"){let o=new Date(this._time);return i`<div class="studio-clock"><div class="clock-digits">${o.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${o.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return i`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let o=Number(s),h=e.min??0,u=e.max??100,v=k(o,h,u);return i`<div class="widget-content">${e.showTitle!==!1?i`<small>${l}</small>`:g}<div class="gauge" style=${"--gauge:"+v+"%"}><div class="widget-value">${s} ${r}</div></div><div class="gauge-range">${h} · ${u}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let o=this.cardConfig(e);return this.canEdit?i`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${l}</b><small>${o?String(o.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:o?i`<homestudio-studio-native .hass=${this.hass} .config=${o}></homestudio-studio-native>`:i`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?i`<div class="widget-content">${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:g}${e.showTitle!==!1?i`<small>${l}</small>`:g}<div class="widget-value">${s} ${r}</div></div>`:i`<div class="widget-content">${e.showTitle!==!1?i`<small>${l}</small>`:g}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){return Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(s=>s.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let t=this.cameraElement(e),s=t?.currentView?.();if(!s||![s.theta,s.phi,s.radius,s.target?.x,s.target?.y,s.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let r=t.floorId??null;if(t.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===t.roomId)||e.floorId&&r!==e.floorId||!e.floorId&&r&&t.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:s,start_floor:r}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return i`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let t=(a,m,$)=>i`<label>${a}<input .value=${m} @change=${M=>$(M.target.value)}></label>`,s=(a,m,$,M)=>i`<label>${a}<select .value=${m} @change=${R=>M(R.target.value)}>${$.map(([R,D])=>i`<option value=${R} ?selected=${R===m}>${D}</option>`)}</select></label>`,r=a=>this.editWidget(e.id,a),l=Q(e,this.device),o=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],h=e.view??{},u=e.appearance??{},v=a=>r({view:{...h,...a}}),b=a=>r({appearance:{...u,...a}}),P=(a,m,$)=>i`<label class="check"><input type="checkbox" .checked=${m} @change=${M=>$(M.target.checked)}>${a}</label>`,A=(a,m,$,M,R,D)=>i`<label>${a} · ${m}<input type="range" min=${$} max=${M} step=${R} .value=${String(m)} @change=${U=>D(Number(U.target.value))}></label>`;return i`<h3>${N(e.kind)}</h3>
      ${t("Titel",e.title,a=>r({title:a.slice(0,120)}))}
      ${e.kind==="text"?t("Text",e.text??"",a=>r({text:a.slice(0,2e3)})):g}
      ${P("Titel anzeigen",e.showTitle!==!1,a=>r({showTitle:a}))}
      ${e.kind==="sensor"?t("Icon (mdi:...)",e.icon??"",a=>r({icon:a.slice(0,100)})):g}
      ${e.kind==="gauge"?i`<div class="numbers">${t("Minimum",String(e.min??0),a=>{let m=Number(a);Number.isFinite(m)&&r({min:m})})}${t("Maximum",String(e.max??100),a=>{let m=Number(a);Number.isFinite(m)&&r({max:m})})}</div>`:g}
      ${e.kind==="entities"||e.kind==="chart"?i`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${a=>r({entities:a.target.value.split(/[\n,]+/).map(m=>m.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${a=>{let m=a.target.value;m&&r({entities:[...new Set([...e.entities??[],m])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(a=>i`<option value=${a}>${this.hass.states[a]?.attributes.friendly_name??a} · ${a}</option>`)}</select></label>`:g}
      ${e.kind==="ha-card"?i`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${a=>{try{r({cardConfig:C(a.target.value)}),this._error=""}catch(m){this._error=F(m)}}}></textarea></label><div class="add"><button @click=${()=>r({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(a=>a.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>r({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>r({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>r({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:g}
      ${e.kind==="settings"?i`${s("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(a=>a.kind==="building").map(a=>[a.id,a.title])],a=>r({targetWidgetId:a||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:g}
      ${e.kind==="navigation"?i`${t("Icon (mdi:...)",e.icon??"",a=>r({icon:a.slice(0,100)}))}${this.actionFields(this.widgetAction(e),a=>r({action:a,targetPageId:void 0}))}`:g}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?i`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${a=>r({entityId:a.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(a=>e.kind!=="weather"||a.startsWith("weather.")).sort().map(a=>i`<option value=${a}>${this.hass.states[a]?.attributes.friendly_name??a}</option>`)}</datalist>`:g}
      ${e.kind==="building"?i`${s("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(a=>a.id!=="main").map(a=>[a.id,a.name??a.id]),["site","Gesamtes Grundst\xFCck"]],a=>r({planId:a,floorId:void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
        ${o&&e.planId!=="site"?i`${s("Etage",e.floorId??"",[["","Alle Etagen"],...o.floors.map(a=>[a.id,a.name])],a=>r({floorId:a||void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${a=>r({roomIds:Array.from(a.target.selectedOptions,m=>m.value),view:{...h,start_view:null,start_floor:null}})}>${o.floors.filter(a=>!e.floorId||a.id===e.floorId).flatMap(a=>a.rooms.map(m=>i`<option value=${m.id} ?selected=${e.roomIds?.includes(m.id)}>${m.name} · ${a.name}</option>`))}</select></label>`:g}
        <label class="check"><input type="checkbox" .checked=${e.showRoof!==!1} @change=${a=>r({showRoof:a.target.checked})}>Dach anzeigen</label>
        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${a=>r({showFurniture:a.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${P("Haus freistellen (Himmel und Raster ausblenden)",h.studio_transparent===!0,a=>{r({transparent:a?!0:e.transparent,view:{...h,studio_transparent:a}})})}
<label>Automatisch zur Startansicht zurück</label>
${s("Nach Inaktivit\xE4t",String(h.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],a=>v({idle_return:Number(a)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${h.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?i`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:i`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!h.start_view} @click=${()=>{v({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${s("Stil",h.theme??"neon",this.themeOptions(e),a=>v({theme:a}))}
      ${s("Stil beim Zoomen",h.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([a])=>a!=="auto"&&a!=="house")],a=>v({zoom_style:a}))}
      ${s("W\xE4rmedarstellung",h.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],a=>v({thermal_mode:a}))}
      ${s("Qualit\xE4t",h.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],a=>v({quality:a}))}
      ${s("W\xE4nde",h.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],a=>v({walls:a}))}
      ${s("Etagenansicht",h.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],a=>v({floor_stack:a}))}
      ${s("Ger\xE4tesymbole",h.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],a=>v({markers:a}))}
      ${s("Raumwerte",h.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],a=>v({heatmap:a}))}
      ${s("Wetterentit\xE4t",h.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(a=>a.startsWith("weather.")).map(a=>[a,a])],a=>v({weather_entity:a}))}
      <label>Akzentfarbe<input type="color" .value=${h.accent??"#37e0ff"} @change=${a=>v({accent:a.target.value})}></label>
      ${H.map(([a,m,$])=>P(m,typeof h[a]=="boolean"?!!h[a]:$,M=>v({[a]:M})))}
      </details>${i`<details class="studio-section"><summary>Dachanimation</summary>${A("Ausblendung beginnt bei Zoom (%)",h.roof_fade_start??o?.settings.roof_fade_start??8,0,90,1,a=>v({roof_fade_start:a,roof_fade:!0}))}${A("\xDCbergangsbereich (%)",h.roof_fade_range??o?.settings.roof_fade_range??30,5,50,1,a=>v({roof_fade_range:a,roof_fade:!0}))}<small class="muted">0 % = Startansicht, 100 % = nächster Zoom. Höhere Werte lassen das Dach länger stehen. Beim Verstellen der Regler wird die Animation eingeschaltet. Dach anzeigen und Wände Automatisch müssen aktiv sein.</small><button @click=${()=>{let a={...h};delete a.roof_fade_start,delete a.roof_fade_range,r({view:a})}}>Hauseinstellung übernehmen</button></details>`}
      `:g}
      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${a=>r({transparent:a.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${u.background??"#182535"} @change=${a=>b({background:a.target.value})}></label><label>Schriftfarbe<input type="color" .value=${u.color??"#e4eefb"} @change=${a=>b({color:a.target.value})}></label></div>
      ${A("Ecken",u.radius??20,0,40,1,a=>b({radius:a}))}
      ${A("Schriftfaktor",u.fontScale??1,.5,2.5,.1,a=>b({fontScale:a}))}
      ${A("Hintergrund-Deckkraft",u.opacity??.85,0,1,.05,a=>b({opacity:a}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(a=>i`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[a]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(l[a]*10)/10)} @change=${m=>{let $=m.target.valueAsNumber;Number.isFinite($)&&this.position(e.id,{...l,[a]:$})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?i`<button @click=${()=>{let a={...e.responsive};delete a[this.device],r({responsive:a})}}>Desktop-Position übernehmen</button>`:g}
      <div class="add"><button @click=${()=>this.position(e.id,{...l,x:(100-l.width)/2,y:(100-l.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let a=I(),m=this.page.id,$=JSON.parse(JSON.stringify(e));if($.id=a,$.bounds=Z({...$.bounds,x:$.bounds.x+2,y:$.bounds.y+2}),$.responsive)for(let M of Object.keys($.responsive)){let R=$.responsive[M];R&&($.responsive[M]=Z({...R,x:R.x+2,y:R.y+2}))}this.edit(M=>M.pages.find(R=>R.id===m)?.widgets.push($)),this._selected=a}}>Duplizieren</button><button @click=${()=>{let a=this.page.id;this.edit(m=>{let $=m.pages.find(R=>R.id===a).widgets,M=$.findIndex(R=>R.id===e.id);$.push(...$.splice(M,1))})}}>Nach vorne</button></div>
      <button class="danger" @click=${()=>{let a=this.page.id;this.edit(m=>{let $=m.pages.find(M=>M.id===a);$.widgets=$.widgets.filter(M=>M.id!==e.id)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,t=this.page;if(!e||!t)return i`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let s=this.canEdit,r=!s&&this.hsUseOverview(t),l=!r,o=le(e),h=this.frameSize,u=this._frameScale,v=this.editing?`width:${h.width*u}px;height:${h.height*u}px;--frame-width:${h.width}px;--frame-height:${h.height}px;--frame-scale:${u}`:"";return i`<div class="root ${s?"editing":""}" style=${se(this.hsColor)}>
      ${this.editing?i`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?i`<select aria-label="Vorschauformat" .value=${this._device} @change=${b=>this._device=b.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:g}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:g}
      ${this._error?i`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:g}
      ${s?i`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><button class=${this._snap?"active":""} @click=${()=>this._snap=!this._snap}>Einrasten</button><button class=${this._grid?"active":""} @click=${()=>this._grid=!this._grid}>Raster</button><select .value=${t.id} @change=${b=>{this._page=b.target.value,this._selected=""}}>${e.pages.map(b=>i`<option value=${b.id} ?selected=${b.id===t.id}>${b.title}</option>`)}</select><button @click=${()=>this.pageAdd()}>＋ Seite</button><button ?disabled=${e.pages.length<2} @click=${()=>{confirm("Seite entfernen?")&&this.pageDelete()}}>Seite löschen</button><span class="spacer"></span>${["desktop","tablet","phone"].map(b=>i`<button class=${b===this._device?"active":""} @click=${()=>this._device=b}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[b]}</button>`)}</div>`:g}
      <main>
        <div class="workspace ${this.editing?s?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${v}>
          <div class="display-frame ${this.editing?this.device:""} ${l?"free-view":""}">
            ${l?this.hsFreeHeader(t):g}
            <div class="display-body nav-${o.position}">
          <div class="canvas ${l&&this.hsAutoStack(t)&&!s?"stacked":""} ${s&&this._grid?"grid-on":""}" @pointerdown=${()=>{s&&(this._selected="",this._inspectorTab="cards")}}>
            ${r?i`<homestudio-overview .hostPanel=${this} .pageData=${t} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:y(t.widgets,b=>b.id,b=>{let P=Q(b,this.device);return i`<article class=${"widget widget-"+b.kind+" "+(b.transparent?"transparent ":"")+(s&&b.id===this._selected?"selected":"")} style=${`left:calc(${P.x}% + var(--hs-gap,0px));top:calc(${P.y}% + var(--hs-gap,0px));width:calc(${P.width}% - 2 * var(--hs-gap,0px));height:calc(${P.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${b.appearance?.background??"var(--hs-panel)"} ${Math.round((b.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${b.appearance?.color??"var(--hs-fg)"};--studio-radius:${b.appearance?.radius??20}px;--studio-font:${b.appearance?.fontScale??1}`} @pointerdown=${A=>{s&&(A.stopPropagation(),this._selected=b.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(b)}
              ${s?i`<button class="drag" aria-label="Element verschieben" @pointerdown=${A=>this.begin(A,b,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${b.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${A=>this.begin(A,b,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:g}
            </article>`})}
            ${s&&!t.widgets.length?i`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:g}
          </div>
          ${this.renderNavigation(o)}
          </div>
          </div>
          </div>
        </div>
        ${s?i`<div class="side-grip" @pointerdown=${b=>this.resizeSide(b)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Seite"]].map(([b,P])=>i`<button class=${this._inspectorTab===b?"active":""} @click=${()=>this._inspectorTab=b}>${P}</button>`)}</div>${this._inspectorTab==="page"?i`<h3>Seiteneinstellungen</h3><label>Name<input .value=${t.title} maxlength="120" @change=${b=>this.edit(P=>{P.pages.find(A=>A.id===t.id).title=b.target.value||"Seite"})}></label><label>Darstellung<select aria-label="Seitendarstellung" .value=${t.presentation??"auto"} @change=${b=>this.setPresentation(t.id,b.target.value)}><option value="auto">Automatisch (bisheriges Verhalten)</option><option value="free">Freies Layout · eigene Positionen</option><option value="overview">Interaktive Hausübersicht</option></select></label><small class="muted">${(t.presentation??"auto")==="free"?"Editor und Anzeige nutzen dieselben Positionen.":"Die Haus\xFCbersicht zeigt Haus, Uhr, Wetter und 3D-Steuerung automatisch. F\xFCr eigene Karten und Positionen das freie Layout w\xE4hlen."}</small>${this.navigationSettings()}${this.hsChooseColor()}<button ?disabled=${e.startPageId===t.id} @click=${()=>this.edit(b=>b.startPageId=t.id)}>${e.startPageId===t.id?"\u2713 Startseite":"Als Startseite"}</button>
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${b=>this.edit(P=>P.displayLayout=b.target.value)}>${["tablet","desktop","phone","auto"].map(b=>i`<option value=${b} ?selected=${b===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[b]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===!0} @change=${b=>this.edit(P=>P.kiosk=b.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?i`<h3>Kartenbibliothek</h3><p class="muted">Wähle ein Element für deine Seite.</p><div class="card-library">${q.map(([b,P])=>i`<button @click=${()=>this.add(b)}><ha-icon icon=${"mdi:"+L[b]}></ha-icon><span>${P}</span><small>＋</small></button>`)}</div><h3>Auf dieser Seite</h3>${t.widgets.map(b=>i`<button class="layer-row" @click=${()=>{this._selected=b.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+L[b.kind]}></ha-icon>${b.title}</button>`)} `:this.inspector()}</aside>`:g}
      </main>
    </div>`}static styles=_`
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

  `}customElements.get(n+"-dashboard-editor")||customElements.define(n+"-dashboard-editor",x);class w extends x{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(n+"-dashboard-panel")||customElements.define(n+"-dashboard-panel",w);class p extends x{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(n+"-dashboard-card")||customElements.define(n+"-dashboard-card",p)}function ce(c,i){let _=(i.angle+(c.rotation??0))*Math.PI/180,g=c.diameter/2+.1;return{x:c.x+Math.sin(_)*g,z:c.z+Math.cos(_)*g,y:c.y+c.height*i.height/100+(c.kind==="solar_thermal"?Math.cos(i.angle*Math.PI/180)*g*Math.tan((c.pitch??0)*Math.PI/180):0),port:c.id+":"+i.id}}function pe(c,i){if(!c.length)return null;let _=c.slice(1).map((y,E)=>Math.hypot(y.x-c[E].x,y.y-c[E].y,y.z-c[E].z)),g=Math.min(1,Math.max(0,Number.isFinite(i)?i:0))*_.reduce((y,E)=>y+E,0);for(let y=0;y<_.length;y++){let E=_[y];if(E>1e-9&&g<=E+1e-9){let S=c[y],T=c[y+1],F=Math.min(1,g/E);return{x:S.x+(T.x-S.x)*F,y:S.y+(T.y-S.y)*F,z:S.z+(T.z-S.z)*F,dx:(T.x-S.x)/E,dy:(T.y-S.y)/E,dz:(T.z-S.z)/E}}g-=E}return{...c[c.length-1],dx:0,dy:1,dz:0}}var fe=c=>JSON.stringify([c.plan,c.floor,c.tank,c.port]);function ue(c,i){let _={ports:[],tanks:[],rooms:[],local:[]},g=[{id:"main",building:c,site:{on:!0,x:0,y:0,rot:0}},...i.filter(y=>y.site?.on&&y.building)];for(let y of g){if(!y.building||!y.site)continue;let E=y.site,S=E.rot*Math.PI/180,T=Math.cos(S),F=Math.sin(S),W=(k,C)=>({x:k*T-C*F+E.x,z:k*F+C*T+E.y});for(let k of y.building.floors){for(let I of k.rooms??[])_.rooms.push({plan:y.id,floor:k.id,name:I.name,points:I.points.map(([N,q])=>W(N,q))});let C=new Map;for(let I of k.thermal?.tanks??[]){let N={...W(I.x,I.z),plan:y.id,floor:k.id,floorName:k.name,tank:I.id,name:I.name,kind:I.kind??"storage",diameter:I.diameter,elevation:k.elevation,y:k.elevation+I.y,ports:[]};for(let q of I.ports??[]){let L={plan:y.id,floor:k.id,tank:I.id,port:q.id},H=ce(I,q),j=H.y,z={...W(H.x,H.z),y:k.elevation+j},d={ref:L,key:fe(L),point:z,role:q.role,name:q.name,tankName:I.name,floorName:k.name,height:q.height,angle:((q.angle+(I.rotation??0)-E.rot)%360+360)%360,localHeight:j};_.ports.push(d),N.ports.push(d),C.set(I.id+":"+q.id,z)}_.tanks.push(N)}for(let I of k.thermal?.pipes??[])_.local.push({role:I.role,points:I.points.map(N=>(N.port?C.get(N.port):void 0)??{...W(N.x,N.z),y:k.elevation+N.y})})}}return _}function Ne(c){let i,_=ie({...c,icon:g=>i(g)});i=ae({...c,weatherNames:_.weatherNames,hsHeatCatalog:ue,hsPipeAt:pe}),he({...c,..._,icon:i,prefix:"hs3d"})}export{Ne as registerDashboard};
