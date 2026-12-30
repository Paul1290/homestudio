function ie({LitElement:p,html:s,css:_,nothing:g,weatherEntity:y,icon:P}){var I={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function A(c){let f=c.flatMap(a=>[a.temperature,a.templow]).filter(Number.isFinite),e=f.length?Math.min(...f):0,t=f.length?Math.max(...f):1;return{min:e,span:Math.max(1,t-e)}}function R(c){return I[c]?.[0]??"weather-cloudy-alert"}function W(c){return/sunny|partlycloudy/.test(c??"")?"sun":/rain|lightning|hail/.test(c??"")?"rain":/snow/.test(c??"")?"snow":"cloud"}class k extends p{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let f of this._unsubs)Promise.resolve().then(()=>f()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let f=this.widget?.entityId||this.hass&&y(this.hass),e=this.hass?.connection,t=f&&this.hass?.states?.[f];if(!f||!e||!t){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let a=Number(t.attributes?.supported_features??0),r=f+":"+a;if(r===this._key&&e===this._conn)return;this.stopForecasts(),this._conn=e,this._key=r,this._forecasts={};let d=this._generation;for(let[n,h]of[["daily",1],["hourly",2]])a&&!(a&h)||Promise.resolve().then(()=>e.subscribeMessage(u=>{if(d===this._generation&&this.isConnected){let x=u?.forecast??u?.event?.forecast;Array.isArray(x)&&(this._forecasts={...this._forecasts,[n]:x})}},{type:"weather/subscribe_forecast",entity_id:f,forecast_type:n})).then(u=>{if(d!==this._generation||!this.isConnected)return u();this._unsubs.push(u)}).catch(()=>{})}render(){let f=this.widget??{},e=f.entityId||this.hass&&y(this.hass),t=e&&this.hass?.states?.[e],a=t?.attributes??{},r=t?.state??"",d=this.hass?.language||"de",n=a.temperature_unit??"\xB0C",h=(b,$="\xB0")=>Number.isFinite(b)?Math.round(b)+$:"\u2013",u=b=>customElements.get("ha-icon")?s`<ha-icon class=${"wx-icon "+W(b)} icon=${"mdi:"+R(b)}></ha-icon>`:s`<span class="wx-icon symbol">${P(/rain|pour|hail|lightning/.test(b)?"rain":b==="sunny"?"sun":"cloud")}</span>`,x=(b,$)=>{let D=new Date(b);return Number.isFinite(D.getTime())?D.toLocaleString(d,$):"\u2013"},T=(this._forecasts.daily??[]).slice(0,5),v=(this._forecasts.hourly??[]).slice(0,6),M=A(T),i=Number.isFinite(a.temperature);return s`<section class="wx-card">${f.showTitle!==!1?s`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:g}<div class="current">${u(r)}<div class="reading"><strong>${i?h(a.temperature):"\u2013"}</strong><span>${I[r]?.[1]??"Keine Wetterdaten"} ${i&&n!=="\xB0C"?n:""}</span></div></div><div class="meta">${Number.isFinite(a.humidity)?s`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(a.humidity)} %</span>`:g}${Number.isFinite(a.wind_speed)?s`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${a.wind_speed} ${a.wind_speed_unit??""}</span>`:g}</div>
 ${v.length?s`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${v.map(b=>s`<div><span>${x(b.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${u(b.condition)}<b>${h(b.temperature)}</b></div>`)}</div></div>`:g}
 ${T.length?s`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${T.map(b=>{let $=b.temperature,D=b.templow,F=Number.isFinite($)&&Number.isFinite(D),E=Math.min(D,$),U=Math.max(D,$),te=F?Math.max(0,Math.min(100,(E-M.min)/M.span*100)):0,ge=F?Math.max(0,Math.min(100-te,(U-E)/M.span*100)):0;return s`<div class="day"><span>${x(b.datetime,{weekday:"short"})}</span>${u(b.condition)}<b class="low">${h(D)}</b><div class="track">${F?s`<i style=${"left:"+te+"%;width:"+ge+"%"}></i>`:g}</div><b>${h($)}</b></div>`})}</div>`:g}</section>`}static styles=_`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",k);var C=class extends p{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return s`<div class="native-host"></div>${this._error?s`<p>${this._error}</p>`:g}`}updated(){this.card&&(this.card.hass=this.hass);let c=JSON.stringify(this.config);c!==this.key&&(this.key=c,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let c=++this.generation;this._error="";let f=this.renderRoot.querySelector(".native-host");if(f){f.replaceChildren(),this.card=void 0;try{let e=window.loadCardHelpers;if(!e)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let t=await(await e()).createCardElement(this.config);if(c!==this.generation||!this.isConnected)return;this.card=t,t.hass=this.hass,f.append(t)}catch(e){c===this.generation&&(this._error=String(e.message??e))}}}static styles=_`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",C);function S(c,f,e){return e==="desktop"||e==="tablet"||e==="phone"?e:c==="auto"?f:c??"tablet"}function N(c,f,e){return Number.isFinite(c)&&e>f?Math.max(0,Math.min(100,(c-f)/(e-f)*100)):0}function q(c){let f=JSON.parse(c);if(!f||typeof f!="object"||Array.isArray(f)||typeof f.type!="string"||!f.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(f.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return f}var L=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],H=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],j={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},z=c=>L.find(([f])=>f===c)?.[1]??c,o=()=>"w_"+Math.random().toString(36).slice(2,12),l=c=>String(c?.message??c),m=c=>c.callWS({type:"homestudio/dashboard/get"}),w=class extends p{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let c=Math.floor(this.clientHeight);c>100&&(this._height=c)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return s`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let c=this.widget,f=this.renderRoot.querySelector("homestudio-card");if(!c||!f?.setConfig)return;let e={type:"custom:homestudio-card",plan:c.planId||"main",floor:c.floorId||void 0,rooms:c.roomIds?.length?c.roomIds:void 0,roof:c.showRoof!==!1,plain:c.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...c.view,idle_return:c.view?.idle_return??300,studio_start_floor:c.view?.start_floor??null,weather:c.view?.weather!==!1,studio_weather:!0},t=JSON.stringify(e);t!==this.key&&(f.setConfig(e),this.key=t)}static styles=_`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",w),{forecastRange:A,weatherNames:I,loadLayout:m,errorText:l,resolveProfile:S,gaugePercent:N,parseCardConfig:q,widgetId:o,widgetTitle:z,widgetKinds:L,widgetIcons:j,viewFlags:H}}function se({LitElement:p,html:s,css:_,nothing:g,indexBuilding:y,weatherEntity:P,weatherNames:I,hsHeatCatalog:A,hsPipeAt:R}){if(customElements.get("homestudio-overview"))return;let W={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},k=z=>s`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${W[z]}></path>
    </svg>`,C=z=>String(z??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),S=(z,o)=>{let l=o&&z?.states?.[o];if(!l)return"";try{if(z.formatEntityState)return z.formatEntityState(l)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[l.state]??[l.state,l.attributes?.unit_of_measurement].filter(Boolean).join(" ")},N=(z,o)=>{let l=1/0,m=-1/0,w=1/0,c=-1/0;for(let a of z.rooms)for(let[r,d]of a.points)l=Math.min(l,r),m=Math.max(m,r),w=Math.min(w,d),c=Math.max(c,d);if(!Number.isFinite(l))return null;let f=(l+m)/2,e=(w+c)/2,t=(o?.rot??0)*Math.PI/180;return{x:f*Math.cos(t)-e*Math.sin(t)+(o?.x??0),z:f*Math.sin(t)+e*Math.cos(t)+(o?.y??0),y:z.elevation+z.height+1}};function q(z,o,l){let m=o.filter(f=>f&&Number.isFinite(f.x)&&Number.isFinite(f.z));if(!m.length)return[];let w=f=>R(m,f),c=z.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[z.role]||"Leitung";return[{...l,...w(.5),name:c,entity:z.entity},...(z.attachments??[]).map(f=>({...l,...w(Number.isFinite(f.position)?f.position:.5),entity:f.entity,name:f.name||f.kind||"Sensor",where:[c,l.where].join(" \xB7 ")}))]}function L(z,o){if(!z?.data.building)return[];let{data:l,watch:m}=z,w=m.all(l),c=[],f=z.roomsLocked||!!z._config.floor,e=z.isSite&&!f,t=e?l.plans.filter(a=>a.id==="main"||a.site?.on):[l.plans.find(a=>a.id===l.planId)??{id:l.planId}];for(let a of t){let r=e?w.get(a.id):z.hsShownPlan();if(!r)continue;let d=r.floors.filter(i=>(!z._config.floor||i.id===z._config.floor)&&i.rooms.some(b=>z.allowed(b.id)&&b.points.length>=3));if(!d.length)continue;let n=e?a.id:null,h=z.isSite&&f?"Grundst\xFCck":a.name||"Mein Zuhause",u={planId:n,planName:h},x=y(o,{...r,floors:d}).filter(i=>!z.roomsLocked||i.roomId&&z.allowed(i.roomId)),T=x.filter(i=>i.kind==="room"),v=i=>i===1?"1 Raum":i+" R\xE4ume",M=d.find(i=>i.elevation>=0)??d[0];c.push({...u,kind:"building",name:h,where:(d.length===1?"1 Etage":d.length+" Etagen")+" \xB7 "+v(T.length),anchor:N(M,a.id==="main"?null:a.site)});for(let i of d){let b=[h,i.name].filter(Boolean).join(" \xB7 "),$=i.id;if(c.push({...u,floorId:$,kind:"floor",name:i.name||"Etage",where:h+" \xB7 "+v(T.filter(E=>E.floorId===$).length)}),z.roomsLocked)continue;let D={...u,floorId:$,kind:"heat",where:b},F=new Map(A({floors:[i]},[]).ports.map(E=>[E.ref.tank+":"+E.ref.port,{...E.point,y:E.localHeight}]));for(let E of i.thermal?.tanks??[])c.push({...D,name:E.name||"Speicher",x:E.x,z:E.z,y:(E.y??0)+(E.height??1.6)/2,entity:E.top||E.middle||E.bottom,refs:[E.top,E.middle,E.bottom].filter(Boolean)});for(let E of i.thermal?.pipes??[])c.push(...q(E,(E.points??[]).map(U=>F.get(U.port)??U),D))}for(let i of x)c.push({...u,...i,where:[h,i.where].filter(Boolean).join(" \xB7 ")})}if(e)for(let a of m.site(l)?.siteThermalPipes??[])c.push(...q(a,a.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return c}let H={building:"Geb\xE4ude",room:"R\xE4ume",device:"Ger\xE4te",heat:"W\xE4rme"};class j extends p{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(o=>o.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=o=>{o.defaultPrevented||o.ctrlKey||o.altKey||o.metaKey||o.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||o.composedPath().some(l=>l.isContentEditable||["textarea","select","input"].includes(l.localName))||(o.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.modelKey=null}willUpdate(o){if(o.has("pageData")){let l=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==l&&(this.pageKey=l,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=o=>{let l=o.detail;if(l!==this.card||!l._config?.studio_overview)return;this.tapCard!==l&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=l,l.addEventListener("room-tap",this.tapRoom,!0));let m=[l,l.data.building,l.data.plans,l.watch.others,l._config.floor,l._config.rooms,this.hass?.entities];if((!this.modelKey||m.some((c,f)=>c!==this.modelKey[f]))&&(this.modelKey=m,this.targets=L(l,this.hass),this.selection&&(this.selection=this.targets.find(c=>c.planId===this.selection.planId&&c.kind===this.selection.kind&&c.floorId===this.selection.floorId&&c.name===this.selection.name&&c.entity===this.selection.entity)??null),l.hsPlan&&!this.targets.some(c=>c.planId===l.hsPlan))){l.returnHome();return}let w=[l.hsPlan,l.currentFloor(),l._roomId].join("|");w!==this.scope&&(this.scope=w,this.selection&&(l._roomId&&l._roomId!==this.sceneRoom(this.selection)||this.selection.floorId&&this.sceneFloor(this.selection)!==l.currentFloor()||this.selection.kind==="room"&&this.sceneRoom(this.selection)!==l._roomId)&&(this.selection=null),this.requestUpdate()),this.attach()};attach=(o=0)=>{if(!this.isConnected)return;let l=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!l){o<60&&(this.retry=setTimeout(()=>this.attach(o+1),120));return}if(this.viewer===l)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=l,l.studioProject=this.project,this.frameObserver?.disconnect();let m=0;this.frameObserver=new ResizeObserver(([w])=>{let{width:c,height:f}=w.contentRect;if(!c||!f)return;let e=c/f;m&&Math.abs(e/m-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===l&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&l.fit(0,!0)},160)),m=e}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&l.fit(0,!0),l.placeGround(),l.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world)}updated(){this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),this.project()}project=()=>{let o=this.viewer,l=this.renderRoot.querySelector(".pins");if(!o||!l||!this.anchors?.length)return;let m=l.clientWidth,w=l.clientHeight,c=[],f=o.controls.view.target.clone();for(let[e,t]of Array.from(l.children).entries()){let a=this.anchors[e]?.anchor;if(!a){t.hidden=!0;continue}let r=f.set(a.x,a.y,a.z).project(o.camera),d=(r.x+1)*m/2,n=(1-r.y)*w/2,h=t.offsetWidth||Number(t.dataset.width)||112,u=r.z>1||r.z<-1||d<h/2||d>m-h/2||n<(w<330?95:120)||n>w-75||c.some(x=>Math.abs(d-x.x)<(h+x.w)/2+8&&Math.abs(n-x.y)<48);if(!t.hidden&&t.dataset.width!==String(h)&&(t.dataset.width=String(h)),t.hidden!==u&&(t.hidden=u),!u){c.push({x:d,y:n,w:h});let x="translate("+Math.round(d)+"px,"+Math.round(n)+"px) translate(-50%,-100%)";t.style.transform!==x&&(t.style.transform=x)}}};reset=()=>{this.seq++,this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(o){this.hostPanel.updateView(this.widget,o)}tapRoom=o=>{let l=o.detail;if(!l?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===l.roomId)return;let m=this.targets.find(w=>w.kind==="room"&&this.sceneRoom(w)===l.roomId&&(!l.floorId||this.sceneFloor(w)===l.floorId));m&&(o.stopPropagation(),this.go(m))};sceneRoom(o){return o.roomId&&this.card?.isSite&&o.planId&&o.planId!=="main"?o.planId+":"+o.roomId:o.roomId}sceneFloor(o){if(!o.floorId||!this.card?.isSite||!o.planId||o.planId==="main")return o.floorId;let m=this.card.watch.all(this.card.data).get(o.planId)?.floors.find(f=>f.id===o.floorId)?.rooms[0],w=o.planId+":"+o.floorId;return(this.card.hsShownPlan()?.floors??[]).find(f=>f.id===w||m&&f.rooms.some(e=>e.id===o.planId+":"+m.id))?.id??w}scenePoint(o){if(!this.card?.isSite||!o.planId||o.planId==="main"||o.world)return o;let l=this.card.data.plans.find(w=>w.id===o.planId)?.site,m=(l?.rot??0)*Math.PI/180;return{...o,x:o.x*Math.cos(m)-o.z*Math.sin(m)+(l?.x??0),z:o.x*Math.sin(m)+o.z*Math.cos(m)+(l?.y??0)}}focusBuilding(o,l){let m=l.planId==="main"?"":l.planId+":",w=h=>m?h.startsWith(m):!h.includes(":"),c=o.controls.view.target.clone(),f=c.clone(),e=1/0,t=1/0,a=1/0,r=-1/0,d=-1/0,n=-1/0;for(let h of o.floors)for(let u of h.floor.rooms)if(w(u.id))for(let[x,T]of u.points)e=Math.min(e,x),t=Math.min(t,T),r=Math.max(r,x),d=Math.max(d,T),a=Math.min(a,h.floor.elevation+h.ty),n=Math.max(n,h.floor.elevation+h.ty+h.floor.height);if(!Number.isFinite(e))return o.fit(650,!0);c.set((e+r)/2,a+(n-a)*.45,(t+d)/2),f.set(r-e,n-a,d-t),o.controls.flyTo({target:c,radius:Math.max(4,o.distanceFor(f)*1.12)},650,!0),o.invalidate()}async go(o){if(!o||!this.card)return;let l=this.card,m=++this.seq;this.roofAuto=!0,this.selection=o,this.popup="",this.drawer=!1,this.query="",this.notice="",this.group=o.kind==="building"||o.kind==="floor"?"room":o.kind;let w=this.renderRoot.querySelector(".results");w&&(w.scrollTop=0),o.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),l.touch(),l.hsPlan=o.planId??null;let c=this.sceneFloor(o),f=this.sceneRoom(o),e=this.scenePoint(o);l._floorId=c??l._config.floor??null,l._roomId=o.kind==="room"?f:null,l.roomApplied=!0,l.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await l.updateComplete;let t=l.view3d();await t?.updateComplete;for(let a=0;a<65&&this.isConnected&&this.seq===m;a++){let r=t?.viewer;if(r&&(!c||r.floorMap.has(c))){if(o.world){let d=r.controls.view.target.clone().set(o.x,o.y,o.z);r.controls.flyTo({target:d,radius:10,phi:.58},650),r.invalidate()}else if(o.kind==="device"||o.kind==="heat")r.focus(c,e.x,e.z,o.y??0,o.entity||null,{radius:o.kind==="heat"?5:4.4,phi:.68});else if(o.kind==="room"){let d=r.floorMap.get(c)?.floor.rooms.find(h=>h.id===f),n=d?Math.max(...d.points.map(([h,u])=>Math.hypot(h-e.x,u-e.z))):3;r.focus(c,e.x,e.z,.35,null,{radius:Math.max(4.6,n*2.1),phi:.4})}else l.isSite&&o.planId&&o.kind==="building"?this.focusBuilding(r,o):r.fit(650,!0);return}await new Promise(d=>setTimeout(d,80))}this.seq===m&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(o){let l=this.viewer;if(!l)return;this.card.touch();let m=l.controls.view;if(o==="fit"){l.fit(550,!0);return}o==="top"?l.controls.flyTo({phi:m.phi<.2?.88:.06},450,!0):l.controls.flyTo({radius:Math.min(l.controls.maxRadius,Math.max(1,m.radius*(o==="plus"?.75:1.33)))},300,!0),l.invalidate()}button(o,l,m,w=null,c=!1){return s`<button
        class=${c?"named":"tool"}
        aria-label=${l}
        title=${l}
        aria-pressed=${w===null?g:String(w)}
        @click=${m}
      >
        ${k(o)}${c?s`<span>${l}</span>`:g}
      </button>`}weather(){let o=this.pageData.widgets.find(f=>f.kind==="weather");if(!o)return g;let l=this.hass?.states?.[o.entityId||P(this.hass)],m=l?.attributes?.temperature,w=l?.state,c=/rain|pour|hail|lightning/.test(w)?"rain":w==="sunny"?"sun":"cloud";return s`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${k(c)}<b
          >${Number.isFinite(m)?Math.round(m)+(l.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${I[w]?.[1]??"Wetter"}</span>
      </button>`}toggle(o){this.drawer=!1,this.popup=this.popup===o?"":o}filters(){let o=this.card?.hsPlan,l=this.targets.filter(c=>!o||c.planId===o),m=C(this.query).trim().split(/\s+/).filter(Boolean);if(m.length)return this.targets.filter(c=>{let f=c.refs??[c.entity],e=C([c.name,...f,...f.map(t=>this.hass?.states?.[t]?.attributes?.friendly_name),c.where,H[c.kind]].join(" "));return m.every(t=>e.includes(t))}).sort((c,f)=>Number(C(f.name).startsWith(m[0]))-Number(C(c.name).startsWith(m[0])));if(this.group==="building")return this.targets.filter(c=>c.kind==="building");let w=this.card?.currentFloor();return w&&this.floors.length>1&&this.group==="room"?l.filter(c=>c.kind===this.group&&this.sceneFloor(c)===w):l.filter(c=>c.kind===this.group)}row(o){let l=S(this.hass,o.entity),m=this.selection===o;return s`<button
        class="result"
        data-kind=${o.kind}
        aria-current=${m?"true":g}
        @click=${()=>this.go(o)}
      >
        <span class="glyph">${k(o.kind)}</span
        ><span class="info"><b>${o.name}</b><small>${o.where}</small></span>
        ${l?s`<span class="value">${l}</span>`:k("next")}
      </button>`}get activePlan(){return this.targets.find(o=>o.kind==="building"&&o.planId===(this.card?.hsPlan??null))}get floors(){return this.targets.filter(o=>o.kind==="floor"&&o.planId===(this.card?.hsPlan??null))}selectGroup(o){this.query="",this.group=o;let l=this.renderRoot.querySelector(".results");l&&(l.scrollTop=0)}sidebar(){let o=this.filters(),l=!!this.query.trim(),m=this.floors,w=this.targets.filter(n=>n.kind==="building"),c=m.find(n=>this.sceneFloor(n)===this.card?.currentFloor()),f=this.targets.filter(n=>n.kind==="room"),e=Object.keys(H).filter(n=>n==="building"||n==="room"||this.targets.some(h=>h.kind===n)),t=this.targets.filter(n=>n.kind==="heat"&&S(this.hass,n.entity)),a=this.targets.filter(n=>n.kind==="device"&&this.hass?.states?.[n.entity]?.state==="on"),r=t.length?t:a,d=l?"Treffer":this.group==="building"?"Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return s`<aside class=${this.drawer?"open":""} aria-label="Ziele">
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${k("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Raum, Gerät oder Speicher"
            .value=${this.query}
            @input=${n=>{this.query=n.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${n=>{n.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):s`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${e.map(n=>s`<button data-group=${n} aria-pressed=${!l&&this.group===n} @click=${()=>this.selectGroup(n)}>${k(n)}${H[n]}</button>`)}
        </div>
        <section class="results">
          ${!l&&this.group==="room"&&m.length>1?s`<div class="floors">${m.map(n=>s`<button aria-pressed=${c===n} @click=${()=>c===n?this.go(this.activePlan):this.go(n)}>${k("floor")}${n.name}</button>`)}</div>`:g}
          <h3 aria-live="polite">${d} <span>${o.length}</span></h3>
          ${o.length?o.map(n=>this.row(n)):s`<p>${this.card?.data?.error||(this.card?.data?.building?l?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}
          ${!l&&this.group==="building"&&w.length===1&&m.length>1?s`<h3>Etagen</h3>
                  ${m.map(n=>this.row(n))}`:g}
          ${!l&&this.group==="building"&&r.length?s`<h3>
                    ${t.length?"W\xE4rme":"Gerade aktiv"}
                    <button @click=${()=>this.selectGroup(t.length?"heat":"device")}>Alle anzeigen</button>
                  </h3>
                  ${r.slice(0,3).map(n=>this.row(n))}`:g}
          ${!l&&this.group==="building"&&!r.length&&f.length?s`<h3>Räume <button @click=${()=>this.selectGroup("room")}>Alle anzeigen</button></h3>
                  ${f.slice(0,3).map(n=>this.row(n))}`:g}
        </section>
        ${this.hostPanel.singleDashboard?g:s`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${k("grid")}Freies Layout${k("next")}</button>`}
      </aside>`}inspector(){let o=this.popup==="settings",l=this.effective,m=l.view??{},w=this.card?._config?.room_names??!0,c=[["room_names","Raumnamen",w],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],f=()=>this.popup="";return s`<div class="shade" @click=${f}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-label=${o?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${o?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",f)}
          </div>
          ${o?s`<div class="prefs">
                    ${c.map(([e,t,a])=>s`<button role="switch" aria-checked=${e==="room_names"?w:m[e]??a} @click=${()=>this.change({view:{[e]:!(e==="room_names"?w:m[e]??a)}})}>${t}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${m.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:m.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let e={...this.hostPanel._overrides};delete e[this.widget.id],this.hostPanel._overrides=e,this.home()}}
                  >
                    ${k("reset")}Standard wiederherstellen
                  </button>`:s`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(e=>e.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!matchMedia("(pointer:coarse)").matches&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(o){o.key==="Escape"&&(this.drawer||this.popup||this.query)&&(o.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}render(){let o=this.effective,l=o.view??{},m=this.selection,w=this.card?._roomId&&l.room_panel!==!1,c=this.autoCutaway,f=o.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(b=>b.kind==="building").length>1,e={...o,showRoof:c?!1:o.showRoof,view:{studio_transparent:!0,surroundings:!1,...l,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,room_names:f?this.overrides?.[o.id]?.view?.room_names===!0:l.room_names!==!1,markers:f&&l.markers==null?"none":l.markers??"important"}},t=new Date(this.tick),a=this.pageData.widgets.some(b=>b.kind==="clock"),r=o.planId==="site",d=this.activePlan,n=this.floors.find(b=>this.sceneFloor(b)===this.card?.currentFloor()),h=r?"Grundst\xFCck":d?.name||"Mein Zuhause",u=r&&d?.planId?d:null,x=m&&(m.kind==="device"||m.kind==="heat"),T=l.thermal_mode==="focus",v=this.targets.filter(b=>b.kind==="building"&&b.planId&&b.anchor);this.anchors=r&&!this.card?._roomId&&!this.card?._floorId&&!x&&v.length>1?v:[];let M=x&&!m.world&&this.viewer?.floorMap.get(this.sceneFloor(m));if(M){let b=this.scenePoint(m);this.anchors=[{...m,anchor:{x:b.x,y:(m.y??0)+M.floor.elevation+M.ty+.35,z:b.z},focus:!0}]}let i=this.query.trim()||"Raum oder Ger\xE4t suchen";return s`<div class="shell ${w?"room-open":""}" tabindex="-1" @keydown=${this.key}>
        <header>
          <div class="identity">
            <span class="logo">${k("home")}</span>
            <div><small>HomeStudio</small><strong>${this.pageData.title||"\xDCbersicht"}</strong></div>
          </div>
          <div class="context">
            ${this.weather()}
            ${a?s`<div class="clock"><b>${t.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b><span>${t.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span></div>`:g}
            ${this.hostPanel.setKiosk?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk(!this.kiosk)):g}
          </div>
        </header>
        <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
          ${k("search")}<span>${i}</span>${k("menu")}
        </button>
        ${this.drawer?s`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:g}
        ${this.sidebar()}
        <main>
          <div class="stage">
            <div class="crumbs" ?hidden=${!!w}>
              <button @click=${this.home} title="Zur Gesamtansicht">${k("home")}${h}</button>
              ${u?s`${k("next")}<button @click=${()=>this.go(u)}>${u.name}</button>`:g}
              ${n&&this.floors.length>1?s`${k("next")}<button @click=${()=>this.go(n)}>${n.name}</button>`:g}
            </div>
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${e}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(b=>s`<button class=${b.focus||u?.planId===b.planId?"pin selected":"pin"} @click=${()=>this.go(b)}>${k(b.focus?"mark":"building")}<span>${b.name}</span></button>`)}
            </div>
            <div class="camera" ?hidden=${!!w}>
              ${this.button("plus","Vergr\xF6\xDFern",()=>this.camera("plus"))}${this.button("minus","Verkleinern",()=>this.camera("minus"))}
              ${this.button("top","Draufsicht wechseln",()=>this.camera("top"))}${this.button("fit","Ansicht einpassen",()=>this.camera("fit"))}
            </div>
            ${this.notice?s`<span class="notice" role="status">${this.notice}</span>`:g}
            ${x?s`<div class="focusDetail" role="status">
                    ${k(m.kind)}
                    <div class="info"><b>${m.name}</b><small>${m.where}</small></div>
                    <span class="reading"
                      >${(m.refs?.length?m.refs:[m.entity]).map(b=>S(this.hass,b)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>n?this.go(n):this.home())}
                  </div>`:g}
          </div>
          <footer>
            ${this.button("reset","\xDCbersicht",this.home,null,!0)}
            <div class="dock">
              ${this.button("roof","Dach",()=>{this.roofAuto=!1,this.change({showRoof:e.showRoof===!1})},e.showRoof!==!1,!0)}
              ${this.button("furniture","M\xF6bel",()=>this.change({showFurniture:o.showFurniture===!1}),o.showFurniture!==!1,!0)}
              ${this.button("heat","W\xE4rme",()=>this.change({view:{thermal_mode:T?"normal":"focus"}}),T,!0)}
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
    `}return customElements.define("homestudio-overview",j),customElements.define("homestudio-map",class extends j{updated(){super.updated(),this.toggleAttribute("separate",this.pageData.widgets.some(z=>z.kind==="settings"))}}),k}var J=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function X(p){return typeof p=="string"&&/^#[0-9a-f]{6}$/i.test(p)?p.toLowerCase():null}function Y(p){return[1,3,5].map(s=>parseInt(p.slice(s,s+2),16))}function O(p,s,_){let g=Y(s);return"#"+Y(p).map((y,P)=>Math.round(y+(g[P]-y)*_).toString(16).padStart(2,"0")).join("")}function ae(p){let s=X(p)??J[0][1],_=J.find(N=>N[1]===s),[g,y,P]=Y(s).map(N=>Math.pow((N/255+.055)/1.055,2.4)),I=.2126*g+.7152*y+.0722*P>.28,A=I?"#ffffff":"#06070a",R=I?"#1e2024":"#f6f8fa",W=_?s:O(s,A,I?.58:.56),k=_?.[2]??O(s,I?"#08080a":"#ffffff",I?.62:.65),C=N=>O(W,R,N),S={base:W,canvas:O(W,A,I?.18:.12),panel:I?O(W,A,.61):C(.046),raised:I?O(W,A,.88):C(.083),field:I?C(.036):O(W,A,.28),fg:R,soft:C(.7),label:C(.81),accent:k,selected:O(W,k,I?.13:.16),line:C(.135),edge:C(.22),glow:O(C(I?.06:.122),k,I?.035:.105),chrome:I?O(W,A,.7):C(.028),hint:C(.6),mark:I?"#ffffff":"#13211e",scheme:I?"light":"dark",gold:I?"#774407":"#f4d492",heat:I?"#954426":"#ffc4a1"};return Object.entries(S).map(([N,q])=>"--hs-"+N+":"+q).join(";")}var K=(p,s)=>Number.isFinite(p)?p:s,B=(p,s,_)=>Math.max(s,Math.min(_,p)),G=p=>Math.round(p*1e4)/1e4;function Q(p,s){return{...p.responsive?.[s]??p.bounds}}function V(p,s){return Number.isFinite(s)&&s>0?Math.round(p/s)*s:p}function Z(p,s=0){let _=G(B(V(K(p.width,10),s),1,100)),g=G(B(V(K(p.height,10),s),1,100));return{x:G(B(V(K(p.x,0),s),0,100-_)),y:G(B(V(K(p.y,0),s),0,100-g)),width:_,height:g}}function oe(p,s,_,g=0){let y=Z(p);return{...y,x:G(B(V(y.x+K(s,0),g),0,100-y.width)),y:G(B(V(y.y+K(_,0),g),0,100-y.height))}}function ne(p,s,_,g=0){let y=Z(p);return{...y,width:G(B(V(y.width+K(s,0),g),1,100-y.x)),height:G(B(V(y.height+K(_,0),g),1,100-y.y))}}function re(p,s,_){let g=Z(_);return s==="base"?{...p,bounds:g}:{...p,responsive:{...p.responsive,[s]:g}}}function ee(p,s){return!p||typeof p!="object"||!("kind"in p)?!1:p.kind==="page"?"pageId"in p&&typeof p.pageId=="string"&&s.has(p.pageId):p.kind==="more-info"||p.kind==="toggle"||p.kind==="scene"?!("entityId"in p)||typeof p.entityId!="string"||p.entityId.length>255||/\s/.test(p.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(p.entityId)?!1:p.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(p.entityId):p.kind==="scene"?p.entityId.startsWith("scene."):!0:p.kind==="navigate"?"path"in p&&typeof p.path=="string"&&p.path.length<=512&&p.path.startsWith("/")&&!p.path.startsWith("//")&&!/[\\\x00-\x20]/.test(p.path):!1}function de(p,s={}){return p.widgets.filter(g=>g.kind==="building").length!==1?"free":s.session?s.session:p.presentation==="free"||p.presentation==="overview"?p.presentation:p.widgets.every(g=>["building","clock","weather","settings"].includes(g.kind))&&new Set(p.widgets.map(g=>g.kind)).size===p.widgets.length&&!s.embedded?"overview":"free"}function le(p){return p.navigation?p.navigation:{position:"bottom",items:p.pages.length>1?p.pages.map(s=>({id:s.id,title:s.title,action:{kind:"page",pageId:s.id}})):[]}}function he({LitElement:p,html:s,css:_,nothing:g,repeat:y,loadLayout:P,loadPlans:I,loadBuilding:A,errorText:R,resolveProfile:W,gaugePercent:k,parseCardConfig:C,widgetId:S,widgetTitle:N,widgetKinds:q,widgetIcons:L,viewFlags:H,looks:j,translate:z,icon:o,prefix:l="homestudio"}){class m extends p{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:t,height:a}=this.frameSize,r=Math.max(1,e.clientWidth-28),d=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,r/t,d/a)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let t of this.page?.widgets??[])t.kind==="building"&&this.catalog(!t.planId||t.planId==="site"?"main":t.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let t=await P(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(t.layout.displayLayout)&&(this._device=t.layout.displayLayout),(this._layout===null||t.revision!==this.revision||e)&&(this._layout=t.layout,this.revision=t.revision,this.hsModes={},this._overrides={},t.layout.pages.some(a=>a.id===this._page)||(this._page=t.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await I(this.hass)).plans)}catch(t){this._error=R(t)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let t=this.pending;if(!t.has(e)){t.add(e);try{let a=await A(this.hass,e);this._catalog={...this._catalog,[e]:a.building}}catch(a){this._error=R(a)}finally{t.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=R(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==l+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(d=>d.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let t=e.find(d=>d.id===this._layout.startPageId)??e[0],a=t.widgets.some(d=>d.kind==="building")?t:e.find(d=>d.widgets.some(n=>n.kind==="building"))??t,r=a.widgets.find(d=>d.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...a,widgets:[r,...["clock","weather","settings"].map(d=>a.widgets.find(n=>n.kind===d)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return W(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let t=JSON.parse(JSON.stringify(this._layout));e(t),this._layout=t,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let t=e?this.past:this.future,a=e?this.future:this.past,r=t.pop();r&&(a.push(this._layout),this._layout=r,this._dirty=!0,this._historyVersion++,r.pages.some(d=>d.id===this._page)||(this._page=r.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let t=e.currentTarget,a=e.clientX,r=this._sideWidth;t.setPointerCapture(e.pointerId);let d=h=>this._sideWidth=Math.max(280,Math.min(560,r+a-h.clientX)),n=()=>{t.removeEventListener("pointermove",d),t.removeEventListener("pointerup",n),t.removeEventListener("pointercancel",n)};t.addEventListener("pointermove",d),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}editWidget(e,t){let a=this.page?.id;this.edit(r=>{let d=r.pages.find(n=>n.id===a);if(d)if(this.singleDashboard&&!d.widgets.some(n=>n.id===e)){let n=this.page.widgets.find(h=>h.id===e);n&&d.widgets.push({...n,...t})}else d.widgets=d.widgets.map(n=>n.id===e?{...n,...t}:n)})}position(e,t){let a=this.page?.id;this.edit(r=>{let d=r.pages.find(u=>u.id===a),n=d?.widgets.find(u=>u.id===e);if(!n)return;let h=this.device==="desktop"&&!n.responsive?.desktop?"base":this.device;d.widgets=d.widgets.map(u=>u.id===e?re(u,h,t):u),d.presentation="free",this.hsModes&&delete this.hsModes[a]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(n=>n.kind===e)))return;let t=S(),a=this.page.id,r=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},d={id:t,kind:e,title:N(e),bounds:r,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(n=>{let h=n.pages.find(u=>u.id===a);h?.widgets.push(d),h&&!this.singleDashboard&&h.presentation!=="overview"&&(h.presentation="free")}),this._selected=t,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,t=S(),a=(n,h,u,x)=>({x:n,y:h,width:u,height:x}),r=(n,h,u,x,T={})=>({id:S(),kind:n,title:h,bounds:u,responsive:{phone:x},...T}),d=[r("building","Haus",a(28,0,72,100),a(0,15,100,67),{id:t,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),r("clock","Uhr",a(0,0,28,30),a(0,0,50,15)),r("weather","Wetter",a(0,30,28,35),a(50,0,50,15)),r("settings","Haussteuerung",a(0,65,28,35),a(0,82,100,18),{targetWidgetId:t})];this.edit(n=>{let h=n.pages.find(u=>u.id===e);h.presentation="free",h.widgets=d}),this._selected=t,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=S();this.edit(t=>t.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(t=>{t.pages=t.pages.filter(a=>a.id!==e),t.startPageId===e&&(t.startPageId=t.pages[0].id);for(let a of t.pages)for(let r of a.widgets)r.targetPageId===e&&(r.targetPageId=t.startPageId),r.action?.kind==="page"&&r.action.pageId===e&&(r.action={kind:"page",pageId:t.startPageId});t.navigation&&(t.navigation.items=t.navigation.items.filter(a=>a.action.kind!=="page"||a.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,t,a){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let r=this.renderRoot.querySelector(".canvas");r&&(this._selected=t.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:t.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:r.getBoundingClientRect(),bounds:{...Q(t,this.device)},resize:a},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let t=this.drag;if(!t||t.pointer!==e.pointerId||!t.rect.width||!t.rect.height)return;let a=(e.clientX-t.x)/t.rect.width*100,r=(e.clientY-t.y)/t.rect.height*100,d=this._snap?2:0;this.position(t.id,t.resize?ne(t.bounds,a,r,d):oe(t.bounds,a,r,d))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return X(this._layout?.background)||"#101827"}hsSetColor(e){let t=X(e);this.canEdit&&this.localName===l+"-dashboard-editor"&&t&&t!==this.hsColor&&this.edit(a=>a.background=t)}hsChooseColor(){if(!this.canEdit||this.localName!==l+"-dashboard-editor")return g;let e=this.hsColor;return s`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${J.map(([t,a,r])=>s`<button class="hs-sample" aria-pressed=${e===a} @click=${()=>this.hsSetColor(a)}><span class="hs-paint" style=${"background:"+a+";color:"+r}><i></i></span>${t}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${t=>this.hsSetColor(t.target.value)}></label></section>`}hsFreeHeader(e){return s`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(t=>t.kind==="building").length===1?s`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${o("building")}<span>Hausansicht</span></button>`:g}
        ${this.setKiosk||this.editing?s`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${o(this.kioskActive?"shrink":"expand")}</button>`:g}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let t=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return s`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let a=this.page.widgets.find(x=>x.kind==="building"),r=this.effectiveWidget(a),d=(x,T,v,M)=>s`<button ?disabled=${this.canEdit} aria-label=${x} title=${x} aria-pressed=${v==null?g:String(v)} @click=${M}>${o(T)}<span>${x}</span></button>`,n=x=>this.updateView(a,x),h=r.view?.thermal_mode==="focus",u=t()?.autoCutaway?!1:r.showRoof!==!1;return s`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>t()?.home()}>${o("reset")}</button></div><div class="hs-tiles">
        ${d("Dach","roof",u,()=>{let x=t();x&&(x.roofAuto=!1),n({showRoof:!u})})}
        ${d("M\xF6bel","furniture",r.showFurniture!==!1,()=>n({showFurniture:r.showFurniture===!1}))}
        ${d("W\xE4rme","heat",h,()=>n({view:{thermal_mode:h?"normal":"focus"}}))}
        ${d("Ansicht","settings",null,()=>t()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?s`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>t()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(t=>["building","clock","weather","settings"].includes(t.kind)&&!t.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(t=>t.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let t=this.hsModes?.[e.id];if(!t&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{t=localStorage.getItem(this.hsOverviewKey(e))}catch{}return de(e,{embedded:this.localName===l+"-dashboard-card",session:t==="free"||t==="overview"?t:void 0})==="overview"}hsToggleOverview(e,t){if(this.canEdit||this.singleDashboard)return;let a=t?"overview":"free";if((this.hsModes??={})[e.id]=a,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),a)}catch{}this.requestUpdate()}setPresentation(e,t){this.hsModes&&delete this.hsModes[e],this.edit(a=>{a.pages.find(r=>r.id===e).presentation=t})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!ee(e,new Set(this._layout.pages.map(t=>t.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let t=this.hass?.states[e.entityId];if(!t||t.state==="unavailable"||e.kind==="toggle"&&t.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let a=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(a,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(r=>this._error=R(r))}catch(r){this._error=R(r)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,t){let a=Object.keys(this.hass?.states??{}).filter(u=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(u)).sort(),r=a.filter(u=>/^(?:light|switch|fan|input_boolean)\./.test(u)),d=a.filter(u=>u.startsWith("scene.")),n=u=>u==="toggle"?r:u==="scene"?d:a,h=u=>{ee(u,new Set(this._layout.pages.map(x=>x.id)))?(this._error="",t(u)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return s`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${u=>{let x=u.target.value;x==="page"&&h({kind:x,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(x)&&n(x).length&&h({kind:x,entityId:n(x)[0]}),x==="navigate"&&h({kind:x,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!a.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!r.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!d.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?g:s`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${u=>h({kind:"page",pageId:u.target.value})}>${this._layout.pages.map(u=>s`<option value=${u.id} ?selected=${u.id===e.pageId}>${u.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?s`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${u=>h({kind:e.kind,entityId:u.target.value})}>${[...new Set([e.entityId,...n(e.kind)])].map(u=>s`<option value=${u} ?selected=${u===e.entityId}>${this.hass?.states[u]?.attributes.friendly_name??u} · ${u}</option>`)}</select></label>`:s`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${u=>h({kind:"navigate",path:u.target.value.trim()})}></label>`}`}renderNavigation(e){return e.items.length?s`<nav class="dashboard-nav" aria-label="Dashboard-Navigation">${e.items.map(t=>{let a=t.action.kind==="page"&&t.action.pageId===this.page?.id;return s`<button class=${a||this.actionPressed(t.action)?"active":""} aria-current=${a?"page":g} aria-pressed=${t.action.kind==="toggle"?String(this.actionPressed(t.action)):g} aria-label=${t.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(t.action)}>${t.icon?s`<ha-icon icon=${t.icon}></ha-icon>`:g}<span>${t.title}</span></button>`})}</nav>`:g}navigationSettings(){let e=this._layout.navigation,t=d=>this.edit(n=>d(n.navigation)),a=(d,n)=>t(h=>{h.items=h.items.map(u=>u.id===d?{...u,...n}:u)}),r=(d,n)=>t(h=>{let u=d+n;u>=0&&u<h.items.length&&([h.items[d],h.items[u]]=[h.items[u],h.items[d]])});return s`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${d=>this.edit(n=>{d.target.value==="auto"?delete n.navigation:n.navigation={position:"bottom",items:this.singleDashboard?[]:n.pages.slice(0,12).map(h=>({id:h.id,title:h.title,action:{kind:"page",pageId:h.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?s`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${d=>t(n=>n.position=d.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([d,n])=>s`<option value=${d} ?selected=${d===e.position}>${n}</option>`)}</select></label>
      ${e.items.map((d,n)=>s`<details class="nav-item"><summary>${d.title}</summary><label>Titel<input maxlength="120" .value=${d.title} @change=${h=>a(d.id,{title:h.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${d.icon??""} @change=${h=>a(d.id,{icon:h.target.value.trim()})}></label>${this.actionFields(d.action,h=>a(d.id,{action:h}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${n===0} @click=${()=>r(n,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${n===e.items.length-1} @click=${()=>r(n,1)}>↓</button><button class="danger" @click=${()=>t(h=>h.items=h.items.filter(u=>u.id!==d.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>t(d=>d.items.push({id:S(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:g}</section>`}effectiveWidget(e){let t=this._overrides[e.id];return t?{...e,...t,view:{...e.view,...t.view}}:e}updateView(e,t){let a=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...a,...t,view:{...a?.view,...t.view}}}}themeOptions(e){let t=!e.planId||e.planId==="site"?"main":e.planId,a=this._catalog[t]?.settings.styles_custom??[],r=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...j.map(d=>[d.id,d.name??z(this.hass,`style_${d.id}`)]),...a.map(d=>[d.id,d.name])]);for(let d of[e.view?.theme,e.view?.zoom_style])d&&!r.has(d)&&r.set(d,d);return[...r.entries()]}settingsWidget(e){let t=this.page?.widgets.find(h=>h.id===e.targetWidgetId&&h.kind==="building")??this.page?.widgets.find(h=>h.kind==="building");if(!t)return s`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let a=this.effectiveWidget(t),r=a.view??{},d=h=>this.updateView(t,{view:h}),n=(h,u,x)=>s`<button class=${u?"active":""} ?disabled=${this.canEdit} @click=${x}>${h}</button>`;return s`<div class="control-card"><b>${e.title}</b>
      <div class="add">${n("Dach",a.showRoof!==!1,()=>this.updateView(t,{showRoof:a.showRoof===!1}))}${n("M\xF6bel",a.showFurniture!==!1,()=>this.updateView(t,{showFurniture:a.showFurniture===!1}))}
      ${n("Wetter",r.weather!==!1,()=>d({weather:r.weather===!1}))}
      ${n("W\xE4rme-Fokus",r.thermal_mode==="focus",()=>d({thermal_mode:r.thermal_mode==="focus"?"normal":"focus"}))}
      ${n("W\xE4rme sichtbar",r.thermal_mode!=="off",()=>d({thermal_mode:r.thermal_mode==="off"?"normal":"off"}))}
      ${n("Namen",r.room_names!==!1,()=>d({room_names:r.room_names===!1}))}
      ${n("Umgebung",r.surroundings!==!1,()=>d({surroundings:r.surroundings===!1}))}
      ${n("Etagen",r.explode===!0,()=>d({explode:!r.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let h={...this._overrides};delete h[t.id],this._overrides=h}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let t=(e.entities??[]).filter(Boolean);return t.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:t,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:t,show_header_toggle:!1}:null}showWidget(e){let t=e.entityId?this.hass?.states[e.entityId]:void 0,a=t?.state??"\u2013",r=String(t?.attributes.unit_of_measurement??""),d=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?s`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(n=>n.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:s`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return s`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):g} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?s`<ha-icon icon=${e.icon}></ha-icon>`:g}<span>${d||"Weiter"}</span></button>`;if(e.kind==="clock"){let n=new Date(this._time);return s`<div class="studio-clock"><div class="clock-digits">${n.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${n.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return s`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let n=Number(a),h=e.min??0,u=e.max??100,x=k(n,h,u);return s`<div class="widget-content">${e.showTitle!==!1?s`<small>${d}</small>`:g}<div class="gauge" style=${"--gauge:"+x+"%"}><div class="widget-value">${a} ${r}</div></div><div class="gauge-range">${h} · ${u}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let n=this.cardConfig(e);return this.canEdit?s`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${d}</b><small>${n?String(n.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:n?s`<homestudio-studio-native .hass=${this.hass} .config=${n}></homestudio-studio-native>`:s`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?s`<div class="widget-content">${e.icon?s`<ha-icon icon=${e.icon}></ha-icon>`:g}${e.showTitle!==!1?s`<small>${d}</small>`:g}<div class="widget-value">${a} ${r}</div></div>`:s`<div class="widget-content">${e.showTitle!==!1?s`<small>${d}</small>`:g}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(a=>a.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let t=this.cameraElement(e),a=t?.currentView?.();if(!a||![a.theta,a.phi,a.radius,a.target?.x,a.target?.y,a.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let r=t.floorId??null;if(t.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===t.roomId)||e.floorId&&r!==e.floorId||!e.floorId&&r&&t.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:a,start_floor:r}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return s`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let t=(i,b,$)=>s`<label>${i}<input .value=${b} @change=${D=>$(D.target.value)}></label>`,a=(i,b,$,D)=>s`<label>${i}<select .value=${b} @change=${F=>D(F.target.value)}>${$.map(([F,E])=>s`<option value=${F} ?selected=${F===b}>${E}</option>`)}</select></label>`,r=i=>this.editWidget(e.id,i),d=Q(e,this.device),n=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],h=e.view??{},u=e.appearance??{},x=i=>r({view:{...h,...i}}),T=i=>r({appearance:{...u,...i}}),v=(i,b,$)=>s`<label class="check"><input type="checkbox" .checked=${b} @change=${D=>$(D.target.checked)}>${i}</label>`,M=(i,b,$,D,F,E)=>s`<label>${i} · ${b}<input type="range" min=${$} max=${D} step=${F} .value=${String(b)} @change=${U=>E(Number(U.target.value))}></label>`;return s`<h3>${N(e.kind)}</h3>
      ${t("Titel",e.title,i=>r({title:i.slice(0,120)}))}
      ${e.kind==="text"?t("Text",e.text??"",i=>r({text:i.slice(0,2e3)})):g}
      ${v("Titel anzeigen",e.showTitle!==!1,i=>r({showTitle:i}))}
      ${e.kind==="sensor"?t("Icon (mdi:...)",e.icon??"",i=>r({icon:i.slice(0,100)})):g}
      ${e.kind==="gauge"?s`<div class="numbers">${t("Minimum",String(e.min??0),i=>{let b=Number(i);Number.isFinite(b)&&r({min:b})})}${t("Maximum",String(e.max??100),i=>{let b=Number(i);Number.isFinite(b)&&r({max:b})})}</div>`:g}
      ${e.kind==="entities"||e.kind==="chart"?s`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${i=>r({entities:i.target.value.split(/[\n,]+/).map(b=>b.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${i=>{let b=i.target.value;b&&r({entities:[...new Set([...e.entities??[],b])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(i=>s`<option value=${i}>${this.hass.states[i]?.attributes.friendly_name??i} · ${i}</option>`)}</select></label>`:g}
      ${e.kind==="ha-card"?s`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${i=>{try{r({cardConfig:C(i.target.value)}),this._error=""}catch(b){this._error=R(b)}}}></textarea></label><div class="add"><button @click=${()=>r({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(i=>i.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>r({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>r({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>r({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:g}
      ${e.kind==="settings"?s`${a("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(i=>i.kind==="building").map(i=>[i.id,i.title])],i=>r({targetWidgetId:i||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:g}
      ${e.kind==="navigation"?s`${t("Icon (mdi:...)",e.icon??"",i=>r({icon:i.slice(0,100)}))}${this.actionFields(this.widgetAction(e),i=>r({action:i,targetPageId:void 0}))}`:g}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?s`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${i=>r({entityId:i.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(i=>e.kind!=="weather"||i.startsWith("weather.")).sort().map(i=>s`<option value=${i}>${this.hass.states[i]?.attributes.friendly_name??i}</option>`)}</datalist>`:g}
      ${e.kind==="building"?s`${a("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(i=>i.id!=="main").map(i=>[i.id,i.name??i.id]),["site","Gesamtes Grundst\xFCck"]],i=>r({planId:i,floorId:void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
        ${n&&e.planId!=="site"?s`${a("Etage",e.floorId??"",[["","Alle Etagen"],...n.floors.map(i=>[i.id,i.name])],i=>r({floorId:i||void 0,roomIds:[],view:{...h,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${i=>r({roomIds:Array.from(i.target.selectedOptions,b=>b.value),view:{...h,start_view:null,start_floor:null}})}>${n.floors.filter(i=>!e.floorId||i.id===e.floorId).flatMap(i=>i.rooms.map(b=>s`<option value=${b.id} ?selected=${e.roomIds?.includes(b.id)}>${b.name} · ${i.name}</option>`))}</select></label>`:g}
        <label class="check"><input type="checkbox" .checked=${e.showRoof!==!1} @change=${i=>r({showRoof:i.target.checked})}>Dach anzeigen</label>
        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${i=>r({showFurniture:i.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${v("Haus freistellen (Himmel und Raster ausblenden)",h.studio_transparent===!0,i=>{r({transparent:i?!0:e.transparent,view:{...h,studio_transparent:i}})})}
<label>Automatisch zur Startansicht zurück</label>
${a("Nach Inaktivit\xE4t",String(h.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],i=>x({idle_return:Number(i)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${h.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?s`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:s`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!h.start_view} @click=${()=>{x({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${a("Stil",h.theme??"neon",this.themeOptions(e),i=>x({theme:i}))}
      ${a("Stil beim Zoomen",h.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([i])=>i!=="auto"&&i!=="house")],i=>x({zoom_style:i}))}
      ${a("W\xE4rmedarstellung",h.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],i=>x({thermal_mode:i}))}
      ${a("Qualit\xE4t",h.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],i=>x({quality:i}))}
      ${a("W\xE4nde",h.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],i=>x({walls:i}))}
      ${a("Etagenansicht",h.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],i=>x({floor_stack:i}))}
      ${a("Ger\xE4tesymbole",h.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],i=>x({markers:i}))}
      ${a("Raumwerte",h.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],i=>x({heatmap:i}))}
      ${a("Wetterentit\xE4t",h.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(i=>i.startsWith("weather.")).map(i=>[i,i])],i=>x({weather_entity:i}))}
      <label>Akzentfarbe<input type="color" .value=${h.accent??"#37e0ff"} @change=${i=>x({accent:i.target.value})}></label>
      ${H.map(([i,b,$])=>v(b,typeof h[i]=="boolean"?!!h[i]:$,D=>x({[i]:D})))}
      </details>${s`<details class="studio-section"><summary>Dachanimation</summary>${M("Ausblendung beginnt bei Zoom (%)",h.roof_fade_start??n?.settings.roof_fade_start??8,0,90,1,i=>x({roof_fade_start:i,roof_fade:!0}))}${M("\xDCbergangsbereich (%)",h.roof_fade_range??n?.settings.roof_fade_range??30,5,50,1,i=>x({roof_fade_range:i,roof_fade:!0}))}<small class="muted">0 % = Startansicht, 100 % = nächster Zoom. Höhere Werte lassen das Dach länger stehen. Beim Verstellen der Regler wird die Animation eingeschaltet. Dach anzeigen und Wände Automatisch müssen aktiv sein.</small><button @click=${()=>{let i={...h};delete i.roof_fade_start,delete i.roof_fade_range,r({view:i})}}>Hauseinstellung übernehmen</button></details>`}
      `:g}
      ${this.singleDashboard?g:s`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${i=>r({transparent:i.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${u.background??"#182535"} @change=${i=>T({background:i.target.value})}></label><label>Schriftfarbe<input type="color" .value=${u.color??"#e4eefb"} @change=${i=>T({color:i.target.value})}></label></div>
      ${M("Ecken",u.radius??20,0,40,1,i=>T({radius:i}))}
      ${M("Schriftfaktor",u.fontScale??1,.5,2.5,.1,i=>T({fontScale:i}))}
      ${M("Hintergrund-Deckkraft",u.opacity??.85,0,1,.05,i=>T({opacity:i}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(i=>s`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[i]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(d[i]*10)/10)} @change=${b=>{let $=b.target.valueAsNumber;Number.isFinite($)&&this.position(e.id,{...d,[i]:$})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?s`<button @click=${()=>{let i={...e.responsive};delete i[this.device],r({responsive:i})}}>Desktop-Position übernehmen</button>`:g}
      <div class="add"><button @click=${()=>this.position(e.id,{...d,x:(100-d.width)/2,y:(100-d.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let i=S(),b=this.page.id,$=JSON.parse(JSON.stringify(e));if($.id=i,$.bounds=Z({...$.bounds,x:$.bounds.x+2,y:$.bounds.y+2}),$.responsive)for(let D of Object.keys($.responsive)){let F=$.responsive[D];F&&($.responsive[D]=Z({...F,x:F.x+2,y:F.y+2}))}this.edit(D=>D.pages.find(F=>F.id===b)?.widgets.push($)),this._selected=i}}>Duplizieren</button><button @click=${()=>{let i=this.page.id;this.edit(b=>{let $=b.pages.find(F=>F.id===i).widgets,D=$.findIndex(F=>F.id===e.id);$.push(...$.splice(D,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let i=this.page.id;this.edit(b=>{let $=b.pages.find(D=>D.id===i);$.widgets=$.widgets.filter(D=>D.id!==e.id)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,t=this.page;if(!e||!t)return s`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let a=this.canEdit,r=this.singleDashboard||!a&&this.hsUseOverview(t),d=!r,n=le(e),h=this.singleDashboard?{...n,items:(e.navigation?.items??[]).filter(v=>v.action.kind!=="page"||v.action.pageId===t.id)}:n,u=this.frameSize,x=this._frameScale,T=this.editing?`width:${u.width*x}px;height:${u.height*x}px;--frame-width:${u.width}px;--frame-height:${u.height}px;--frame-scale:${x}`:"";return s`<div class="root ${a?"editing":""}" style=${ae(this.hsColor)}>
      ${this.editing?s`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?s`<select aria-label="Vorschauformat" .value=${this._device} @change=${v=>this._device=v.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:g}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:g}
      ${this._error?s`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:g}
      ${a?s`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(v=>s`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:g}
      <main>
        <div class="workspace ${this.editing?a?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${T}>
          <div class="display-frame ${this.editing?this.device:""} ${d?"free-view":""}">
            ${d?this.hsFreeHeader(t):g}
            <div class="display-body nav-${h.position}">
          <div class="canvas ${d&&this.hsAutoStack(t)&&!a?"stacked":""} ${d&&a&&this._grid?"grid-on":""}" @pointerdown=${()=>{d&&a&&(this._selected="",this._inspectorTab="cards")}}>
            ${r?s`<homestudio-overview .hostPanel=${this} .pageData=${t} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:y(t.widgets,v=>v.id,v=>{let M=Q(v,this.device);return s`<article class=${"widget widget-"+v.kind+" "+(v.transparent?"transparent ":"")+(a&&v.id===this._selected?"selected":"")} style=${`left:calc(${M.x}% + var(--hs-gap,0px));top:calc(${M.y}% + var(--hs-gap,0px));width:calc(${M.width}% - 2 * var(--hs-gap,0px));height:calc(${M.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${v.appearance?.background??"var(--hs-panel)"} ${Math.round((v.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${v.appearance?.color??"var(--hs-fg)"};--studio-radius:${v.appearance?.radius??20}px;--studio-font:${v.appearance?.fontScale??1}`} @pointerdown=${i=>{a&&(i.stopPropagation(),this._selected=v.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(v)}
              ${a?s`<button class="drag" aria-label="Element verschieben" @pointerdown=${i=>this.begin(i,v,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${v.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${i=>this.begin(i,v,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:g}
            </article>`})}
            ${a&&!t.widgets.length?s`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:g}
          </div>
          ${this.renderNavigation(h)}
          </div>
          </div>
          </div>
        </div>
        ${a?s`<div class="side-grip" @pointerdown=${v=>this.resizeSide(v)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([v,M])=>s`<button class=${this._inspectorTab===v?"active":""} @click=${()=>this._inspectorTab=v}>${M}</button>`)}</div>${this._inspectorTab==="page"?s`<h3>Dashboard-Einstellungen</h3><label>Name<input .value=${t.title} maxlength="120" @change=${v=>this.edit(M=>{M.pages.find(i=>i.id===t.id).title=v.target.value||"Seite"})}></label>${this.navigationSettings()}${this.hsChooseColor()}
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${v=>this.edit(M=>M.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>s`<option value=${v} ?selected=${v===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===!0} @change=${v=>this.edit(M=>M.kiosk=v.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?s`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${q.filter(([v])=>!this.singleDashboard||["clock","weather"].includes(v)&&!t.widgets.some(M=>M.kind===v)).map(([v,M])=>s`<button @click=${()=>this.add(v)}><ha-icon icon=${"mdi:"+L[v]}></ha-icon><span>${M}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${t.widgets.map(v=>s`<button class="layer-row" @click=${()=>{this._selected=v.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+L[v.kind]}></ha-icon>${v.title}</button>`)} `:this.inspector()}</aside>`:g}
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

  `}customElements.get(l+"-dashboard-editor")||customElements.define(l+"-dashboard-editor",m);class w extends m{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(l+"-dashboard-panel")||customElements.define(l+"-dashboard-panel",w);class c extends m{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(l+"-dashboard-card")||customElements.define(l+"-dashboard-card",c)}function ce(p,s){let _=(s.angle+(p.rotation??0))*Math.PI/180,g=p.diameter/2+.1;return{x:p.x+Math.sin(_)*g,z:p.z+Math.cos(_)*g,y:p.y+p.height*s.height/100+(p.kind==="solar_thermal"?Math.cos(s.angle*Math.PI/180)*g*Math.tan((p.pitch??0)*Math.PI/180):0),port:p.id+":"+s.id}}function pe(p,s){if(!p.length)return null;let _=p.slice(1).map((y,P)=>Math.hypot(y.x-p[P].x,y.y-p[P].y,y.z-p[P].z)),g=Math.min(1,Math.max(0,Number.isFinite(s)?s:0))*_.reduce((y,P)=>y+P,0);for(let y=0;y<_.length;y++){let P=_[y];if(P>1e-9&&g<=P+1e-9){let I=p[y],A=p[y+1],R=Math.min(1,g/P);return{x:I.x+(A.x-I.x)*R,y:I.y+(A.y-I.y)*R,z:I.z+(A.z-I.z)*R,dx:(A.x-I.x)/P,dy:(A.y-I.y)/P,dz:(A.z-I.z)/P}}g-=P}return{...p[p.length-1],dx:0,dy:1,dz:0}}var fe=p=>JSON.stringify([p.plan,p.floor,p.tank,p.port]);function ue(p,s){let _={ports:[],tanks:[],rooms:[],local:[]},g=[{id:"main",building:p,site:{on:!0,x:0,y:0,rot:0}},...s.filter(y=>y.site?.on&&y.building)];for(let y of g){if(!y.building||!y.site)continue;let P=y.site,I=P.rot*Math.PI/180,A=Math.cos(I),R=Math.sin(I),W=(k,C)=>({x:k*A-C*R+P.x,z:k*R+C*A+P.y});for(let k of y.building.floors){for(let S of k.rooms??[])_.rooms.push({plan:y.id,floor:k.id,name:S.name,points:S.points.map(([N,q])=>W(N,q))});let C=new Map;for(let S of k.thermal?.tanks??[]){let N={...W(S.x,S.z),plan:y.id,floor:k.id,floorName:k.name,tank:S.id,name:S.name,kind:S.kind??"storage",diameter:S.diameter,elevation:k.elevation,y:k.elevation+S.y,ports:[]};for(let q of S.ports??[]){let L={plan:y.id,floor:k.id,tank:S.id,port:q.id},H=ce(S,q),j=H.y,z={...W(H.x,H.z),y:k.elevation+j},o={ref:L,key:fe(L),point:z,role:q.role,name:q.name,tankName:S.name,floorName:k.name,height:q.height,angle:((q.angle+(S.rotation??0)-P.rot)%360+360)%360,localHeight:j};_.ports.push(o),N.ports.push(o),C.set(S.id+":"+q.id,z)}_.tanks.push(N)}for(let S of k.thermal?.pipes??[])_.local.push({role:S.role,points:S.points.map(N=>(N.port?C.get(N.port):void 0)??{...W(N.x,N.z),y:k.elevation+N.y})})}}return _}function Ne(p){let s,_=ie({...p,icon:g=>s(g)});s=se({...p,weatherNames:_.weatherNames,hsHeatCatalog:ue,hsPipeAt:pe}),he({...p,..._,icon:s,prefix:"hs3d"})}export{Ne as registerDashboard};
