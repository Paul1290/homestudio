function pe({LitElement:l,html:a,css:S,nothing:m,weatherEntity:I,icon:W}){var E={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function M(o){let g=o.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),p=g.length?Math.min(...g):0,w=g.length?Math.max(...g):1;return{min:p,span:Math.max(1,w-p)}}function B(o){return E[o]?.[0]??"weather-cloudy-alert"}function N(o){return/sunny|partlycloudy/.test(o??"")?"sun":/rain|lightning|hail/.test(o??"")?"rain":/snow/.test(o??"")?"snow":"cloud"}class k extends l{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let g of this._unsubs)Promise.resolve().then(()=>g()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let g=this.widget?.entityId||this.hass&&I(this.hass),p=this.hass?.connection,w=g&&this.hass?.states?.[g];if(!g||!p||!w){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(w.attributes?.supported_features??0),i=g+":"+e;if(i===this._key&&p===this._conn)return;this.stopForecasts(),this._conn=p,this._key=i,this._forecasts={};let r=this._generation;for(let[d,c]of[["daily",1],["hourly",2]])e&&!(e&c)||Promise.resolve().then(()=>p.subscribeMessage(f=>{if(r===this._generation&&this.isConnected){let u=f?.forecast??f?.event?.forecast;Array.isArray(u)&&(this._forecasts={...this._forecasts,[d]:u})}},{type:"weather/subscribe_forecast",entity_id:g,forecast_type:d})).then(f=>{if(r!==this._generation||!this.isConnected)return f();this._unsubs.push(f)}).catch(()=>{})}render(){let g=this.widget??{},p=g.entityId||this.hass&&I(this.hass),w=p&&this.hass?.states?.[p],e=w?.attributes??{},i=w?.state??"",r=this.hass?.language||"de",d=e.temperature_unit??"\xB0C",c=(v,n="\xB0")=>Number.isFinite(v)?Math.round(v)+n:"\u2013",f=v=>customElements.get("ha-icon")?a`<ha-icon class=${"wx-icon "+N(v)} icon=${"mdi:"+B(v)}></ha-icon>`:a`<span class="wx-icon symbol">${W(/rain|pour|hail|lightning/.test(v)?"rain":v==="sunny"?"sun":"cloud")}</span>`,u=(v,n)=>{let _=new Date(v);return Number.isFinite(_.getTime())?_.toLocaleString(r,n):"\u2013"},x=(this._forecasts.daily??[]).slice(0,5),y=(this._forecasts.hourly??[]).slice(0,6),F=M(x),D=Number.isFinite(e.temperature);return a`<section class="wx-card">${g.showTitle!==!1?a`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:m}<div class="current">${f(i)}<div class="reading"><strong>${D?c(e.temperature):"\u2013"}</strong><span>${E[i]?.[1]??"Keine Wetterdaten"} ${D&&d!=="\xB0C"?d:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?a`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:m}${Number.isFinite(e.wind_speed)?a`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:m}</div>
 ${y.length?a`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${y.map(v=>a`<div><span>${u(v.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${f(v.condition)}<b>${c(v.temperature)}</b></div>`)}</div></div>`:m}
 ${x.length?a`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${x.map(v=>{let n=v.temperature,_=v.templow,A=Number.isFinite(n)&&Number.isFinite(_),H=Math.min(_,n),z=Math.max(_,n),K=A?Math.max(0,Math.min(100,(H-F.min)/F.span*100)):0,Q=A?Math.max(0,Math.min(100-K,(z-H)/F.span*100)):0;return a`<div class="day"><span>${u(v.datetime,{weekday:"short"})}</span>${f(v.condition)}<b class="low">${c(_)}</b><div class="track">${A?a`<i style=${"left:"+K+"%;width:"+Q+"%"}></i>`:m}</div><b>${c(n)}</b></div>`})}</div>`:m}</section>`}static styles=S`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",k);var T=class extends l{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return a`<div class="native-host"></div>${this._error?a`<p>${this._error}</p>`:m}`}updated(){this.card&&(this.card.hass=this.hass);let o=JSON.stringify(this.config);o!==this.key&&(this.key=o,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let o=++this.generation;this._error="";let g=this.renderRoot.querySelector(".native-host");if(g){g.replaceChildren(),this.card=void 0;try{let p=window.loadCardHelpers;if(!p)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let w=await(await p()).createCardElement(this.config);if(o!==this.generation||!this.isConnected)return;this.card=w,w.hass=this.hass,g.append(w)}catch(p){o===this.generation&&(this._error=String(p.message??p))}}}static styles=S`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",T);function P(o,g,p){return p==="desktop"||p==="tablet"||p==="phone"?p:o==="auto"?g:o??"tablet"}function R(o,g,p){return Number.isFinite(o)&&p>g?Math.max(0,Math.min(100,(o-g)/(p-g)*100)):0}function L(o){let g=JSON.parse(o);if(!g||typeof g!="object"||Array.isArray(g)||typeof g.type!="string"||!g.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(g.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return g}var $=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],q=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],O={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},C=o=>$.find(([g])=>g===o)?.[1]??o,b=()=>"w_"+Math.random().toString(36).slice(2,12),t=o=>String(o?.message??o),s=o=>o.callWS({type:"homestudio/dashboard/get"}),h=class extends l{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let o=Math.floor(this.clientHeight);o>100&&(this._height=o)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return a`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let o=this.widget,g=this.renderRoot.querySelector("homestudio-card");if(!o||!g?.setConfig)return;let p={type:"custom:homestudio-card",plan:o.planId||"main",floor:o.floorId||void 0,rooms:o.roomIds?.length?o.roomIds:void 0,roof:o.showRoof!==!1,plain:o.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...o.view,idle_return:o.view?.idle_return??300,studio_start_floor:o.view?.start_floor??null,weather:o.view?.weather!==!1,studio_weather:!0},w=JSON.stringify(p);w!==this.key&&(g.setConfig(p),this.key=w)}static styles=S`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",h),{forecastRange:M,weatherNames:E,loadLayout:s,errorText:t,resolveProfile:P,gaugePercent:R,parseCardConfig:L,widgetId:b,widgetTitle:C,widgetKinds:$,widgetIcons:O,viewFlags:q}}var V={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},re={...V,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},te=l=>({action:l,icon:l,label:V[l],visible:!0,showLabel:!1}),ie={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function ae(l={},a=[]){let S=W=>a.some(E=>E.kind===W),m={showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:S("clock"),showDate:S("clock"),showWeather:S("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...l};for(let[W,[E,M,B]]of Object.entries(ie))m[W]=Number.isFinite(l[W])?Math.min(M,Math.max(E,l[W])):B;let I=(W,E)=>Array.isArray(W)?W.filter(M=>M&&Object.prototype.hasOwnProperty.call(V,M.action)).slice(0,12).map(M=>({...te(M.action),...M,icon:Object.prototype.hasOwnProperty.call(re,M.icon)?M.icon:M.action})):E.map(te);return m.buttons=I(l.buttons,["reset","roof","furniture","heat","settings"]),m.cameraButtons=I(l.cameraButtons,["plus","minus","top","fit"]),m}function ue({LitElement:l,html:a,css:S,nothing:m,indexBuilding:I,weatherEntity:W,weatherNames:E,hsHeatCatalog:M,hsPipeAt:B}){if(customElements.get("homestudio-overview"))return;let N={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},k=b=>a`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${N[b]}></path>
    </svg>`,T=b=>String(b??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),P=(b,t)=>{let s=t&&b?.states?.[t];if(!s)return"";try{if(b.formatEntityState)return b.formatEntityState(s)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[s.state]??[s.state,s.attributes?.unit_of_measurement].filter(Boolean).join(" ")},R=(b,t)=>{let s=1/0,h=-1/0,o=1/0,g=-1/0;for(let i of b.rooms)for(let[r,d]of i.points)s=Math.min(s,r),h=Math.max(h,r),o=Math.min(o,d),g=Math.max(g,d);if(!Number.isFinite(s))return null;let p=(s+h)/2,w=(o+g)/2,e=(t?.rot??0)*Math.PI/180;return{x:p*Math.cos(e)-w*Math.sin(e)+(t?.x??0),z:p*Math.sin(e)+w*Math.cos(e)+(t?.y??0),y:b.elevation+b.height+1}};function L(b,t,s){let h=t.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z));if(!h.length)return[];let o=p=>B(h,p),g=b.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[b.role]||"Leitung";return[{...s,...o(.5),name:g,entity:b.entity},...(b.attachments??[]).map(p=>({...s,...o(Number.isFinite(p.position)?p.position:.5),entity:p.entity,name:p.name||p.kind||"Sensor",where:[g,s.where].join(" \xB7 ")}))]}function $(b,t){if(!b?.data.building)return[];let{data:s,watch:h}=b,o=h.all(s),g=[],p=b.roomsLocked||!!b._config.floor,w=b.isSite&&!p,e=w?s.plans.filter(i=>i.id==="main"||i.site?.on):[s.plans.find(i=>i.id===s.planId)??{id:s.planId}];for(let i of e){let r=w?o.get(i.id):b.hsShownPlan();if(!r)continue;let d=r.floors.filter(v=>(!b._config.floor||v.id===b._config.floor)&&v.rooms.some(n=>b.allowed(n.id)&&n.points.length>=3));if(!d.length)continue;let c=w?i.id:null,f=b.isSite&&p?"Grundst\xFCck":i.name||"Mein Zuhause",u={planId:c,planName:f},x=I(t,{...r,floors:d}).filter(v=>!b.roomsLocked||v.roomId&&b.allowed(v.roomId)),y=x.filter(v=>v.kind==="room"),F=v=>v===1?"1 Raum":v+" R\xE4ume",D=d.find(v=>v.elevation>=0)??d[0];g.push({...u,kind:"building",name:f,where:(d.length===1?"1 Etage":d.length+" Etagen")+" \xB7 "+F(y.length),anchor:R(d.reduce((v,n)=>v.elevation+v.height>n.elevation+n.height?v:n,D),i.id==="main"?null:i.site)});for(let v of d){let n=[f,v.name].filter(Boolean).join(" \xB7 "),_=v.id;if(g.push({...u,floorId:_,kind:"floor",name:v.name||"Etage",where:f+" \xB7 "+F(y.filter(z=>z.floorId===_).length)}),b.roomsLocked)continue;let A={...u,floorId:_,kind:"heat",where:n};for(let z of v.rooms){let K=y.find(j=>j.floorId===_&&j.roomId===z.id);if(!K||z.heating?.mode==="off")continue;let Q=z.heating,ze=new Set([Q?.entity,...Q?.circuitEntities??[],r.settings?.homestudio_heating?.entities?.[z.id]]);for(let j of ze){if(!j||j==="none"||!t.states[j])continue;let ce=x.find(he=>he.entity===j&&he.floorId===_);if(ce){ce.heating=!0;continue}g.push({...A,x:K.x,z:K.z,y:.1,entity:j,name:t.states[j].attributes?.friendly_name||j,where:n+" \xB7 "+z.name})}}let H=new Map(M({floors:[v]},[]).ports.map(z=>[z.ref.tank+":"+z.ref.port,{...z.point,y:z.localHeight}]));for(let z of v.thermal?.tanks??[])g.push({...A,name:z.name||"Speicher",x:z.x,z:z.z,y:(z.y??0)+(z.height??1.6)/2,entity:z.top||z.middle||z.bottom,refs:[...new Set([z.top,z.middle,z.bottom,z.infoCard?.supply,z.infoCard?.return,z.infoCard?.status,z.infoCard?.rate,z.infoCard?.extra,...(z.heaters??[]).map(K=>K.entity)].filter(Boolean))]});for(let z of v.thermal?.pipes??[])g.push(...L(z,(z.points??[]).map(K=>H.get(K.port)??K),A))}for(let v of x)g.push({...u,...v,where:[f,v.where].filter(Boolean).join(" \xB7 ")})}if(w)for(let i of h.site(s)?.siteThermalPipes??[])g.push(...L(i,i.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return g}let q={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"},O=({planId:b,floorId:t})=>JSON.stringify([b,t]);class C extends l{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},expanded:{state:!0},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0,this.expanded=new Set}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(s=>s.isContentEditable||["textarea","select","input"].includes(s.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let s=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==s&&(this.pageKey=s,this.expanded=new Set,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let s=t.detail;if(s!==this.card||!s._config?.studio_overview)return;this.tapCard!==s&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=s,s.addEventListener("room-tap",this.tapRoom,!0));let h=[s,s.data.building,s.data.plans,s.watch.others,s._config.floor,s._config.rooms,this.hass?.entities];if((!this.modelKey||h.some((p,w)=>p!==this.modelKey[w]))&&(this.modelKey=h,this.targets=$(s,this.hass),this.selection&&(this.selection=this.targets.find(p=>p.planId===this.selection.planId&&p.kind===this.selection.kind&&p.floorId===this.selection.floorId&&p.roomId===this.selection.roomId&&p.name===this.selection.name&&p.entity===this.selection.entity)??null),s.hsPlan&&!this.targets.some(p=>p.planId===s.hsPlan))){s.returnHome();return}let o=s.currentFloor(),g=JSON.stringify([s.hsPlan,o,s._roomId]);if(g!==this.scope){this.scope=g;let p=this.selection;if(s._roomId){let w=this.targets.find(e=>e.kind==="room"&&this.sceneRoom(e)===s._roomId&&(!o||this.sceneFloor(e)===o));w&&w!==p&&this.selectTarget(w)}else if(p&&(p.planId??null)!==(s.hsPlan??null)||p?.kind==="room"||p?.floorId&&this.sceneFloor(p)!==o||s._floorId&&(!p||p.kind==="building")){let w=s._floorId&&this.targets.find(e=>e.kind==="floor"&&(!s.hsPlan||e.planId===s.hsPlan)&&this.sceneFloor(e)===o);this.selectTarget(w??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let s=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!s){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===s)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=s,s.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let h=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(h){let g=()=>this.toggleAttribute("has-alerts",h.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(g),this.alertObserver.observe(h,{attributeFilter:["class"]}),g()}let o=0;this.frameObserver=new ResizeObserver(([g])=>{if(this.positionBars(),this.layoutPins(),!g.target.classList.contains("stage"))return;let{width:p,height:w}=g.contentRect;if(!p||!w)return;let e=p/w;o&&Math.abs(e/o-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===s&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&s.fit(0,!0)},160)),o=e}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&s.fit(0,!0),s.placeGround(),s.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let s=this.renderRoot.querySelector(".result[aria-current]");s?.offsetWidth&&s.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let s=this.renderRoot.querySelector(".crumbs");s&&(s.scrollLeft=s.scrollWidth)}this.positionBars(),this.layoutPins()}grip(t){return this.moving?a`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:m}barArea(){let t=this.renderRoot.querySelector(".hud"),s=t.getBoundingClientRect(),h=s.width/t.offsetWidth||1,o=this.hasAttribute("has-alerts")?48:6;return{scale:h,x:s.left+6*h,y:s.top+o*h,w:s.width-12*h,h:s.height-(o+6)*h}}placeBar(t,s,h){let o=t.getBoundingClientRect(),g=+(t.dataset.dx||0),p=+(t.dataset.dy||0),w=h.x+Math.max(0,h.w-o.width)*s.x/100,e=h.y+Math.max(0,h.h-o.height)*s.y/100;t.dataset.dx=String(g+(w-o.left)/h.scale),t.dataset.dy=String(p+(e-o.top)/h.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let s=this.barArea();for(let h of["identity","context","camera","crumbs","dock"]){let o=this.renderRoot.querySelector("."+h);!o||this.drag?.el===o||(t?.[h]&&o.offsetWidth?this.placeBar(o,t[h],s):o.dataset.dx&&(o.style.translate="",delete o.dataset.dx,delete o.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let s=t.currentTarget,h=s.parentElement,o=h.getBoundingClientRect();s.setPointerCapture(t.pointerId),this.drag={el:h,key:s.dataset.grip,id:t.pointerId,x:t.clientX-o.left,y:t.clientY-o.top}}moveBar(t){let s=this.drag;if(!s||s.id!==t.pointerId)return;let h=this.barArea(),o=s.el.getBoundingClientRect(),g=(p,w)=>Math.round(Math.max(0,Math.min(100,100*p/Math.max(1,w)))*100)/100;s.pos={x:g(t.clientX-s.x-h.x,h.w-o.width),y:g(t.clientY-s.y-h.y,h.h-o.height)},this.placeBar(s.el,s.pos,h)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let s=this.drag;!s||t.pointerId!==s.id||(this.drag=null,!(!s.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(h=>{let o=h.pages.find(g=>g.id===this.pageData.id);o.chrome??={},o.chrome.positions={...o.chrome.positions,[s.key]:s.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t||!this.anchors?.length){this.pinBounds=null;return}let s=this.renderRoot.querySelector(".rack"),h=this.renderRoot.querySelector(".dock"),o=s.offsetTop,g=Array.from(t.children,p=>({button:p,width:p.offsetWidth}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:g,top:o,bottom:o+s.offsetHeight,dock:h?.offsetWidth?{left:h.offsetLeft,right:h.offsetLeft+h.offsetWidth,top:h.offsetTop,bottom:h.offsetTop+h.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds||!this.anchors?.length)return;let{width:s,height:h,buttons:o,top:g,bottom:p,dock:w}=this.pinBounds,e=[],i=t.controls.view.target.clone();for(let[r,{button:d,width:c}]of o.entries()){let f=this.anchors[r]?.anchor;if(!f){d.hidden=!0;continue}let u=i.set(f.x,f.y,f.z),x=!this.anchors[r].focus&&t.buildingBlocked(u),y=u.project(t.camera),F=(y.x+1)*s/2,D=(1-y.y)*h/2,v=x||y.z>1||y.z<-1||F<c/2||F>s-c/2||D<g+46||D>p-26||w&&F+c/2>w.left-4&&F-c/2<w.right+4&&D+26>w.top&&D-46<w.bottom||e.some(n=>Math.abs(F-n.x)<(c+n.w)/2+8&&Math.abs(D-n.y)<48);if(d.hidden!==v&&(d.hidden=v),!v){e.push({x:F,y:D,w:c});let n="translate("+Math.round(F)+"px,"+Math.round(D)+"px) translate(-50%,-100%)";d.style.transform!==n&&(d.style.transform=n)}}};restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.expanded=new Set,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let s=t.detail;if(!s?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===s.roomId)return;let h=this.targets.find(o=>o.kind==="room"&&this.sceneRoom(o)===s.roomId&&(!s.floorId||this.sceneFloor(o)===s.floorId));h&&(t.stopPropagation(),this.go(h))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let h=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(p=>p.id===t.floorId)?.rooms[0],o=t.planId+":"+t.floorId;return(this.card.hsShownPlan()?.floors??[]).find(p=>p.id===o||h&&p.rooms.some(w=>w.id===t.planId+":"+h.id))?.id??o}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let s=this.card.data.plans.find(o=>o.id===t.planId)?.site,h=(s?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(h)-t.z*Math.sin(h)+(s?.x??0),z:t.x*Math.sin(h)+t.z*Math.cos(h)+(s?.y??0)}}focusBuilding(t,s){let h=s.planId==="main"?"":s.planId+":",o=u=>h?u.startsWith(h):!u.includes(":"),g=t.controls.view.target.clone(),p=g.clone(),w=1/0,e=1/0,i=1/0,r=-1/0,d=-1/0,c=-1/0,f=this.sceneFloor(s);for(let u of t.floors)if(!f||u.floor.id===f){for(let x of u.floor.rooms)if(o(x.id))for(let[y,F]of x.points)w=Math.min(w,y),e=Math.min(e,F),r=Math.max(r,y),d=Math.max(d,F),i=Math.min(i,u.floor.elevation+u.ty),c=Math.max(c,u.floor.elevation+u.ty+u.floor.height)}if(!Number.isFinite(w))return t.fit(650,!0);g.set((w+r)/2,i+(c-i)*.45,(e+d)/2),p.set(r-w,c-i,d-e),t.controls.flyTo({target:g,radius:Math.max(4,t.distanceFor(p)*1.12)},650,!0),t.invalidate()}selectTarget(t){if(this.selection=t??null,!t)return;this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="";let s=new Set(this.expanded);s.add(O({planId:t.planId})),t.floorId&&s.add(O(t)),this.expanded=s}async go(t){if(!t||!this.card)return;this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let s=this.card,h=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),s.touch(),s.hsPlan=t.planId??null;let o=this.sceneFloor(t),g=this.sceneRoom(t),p=this.scenePoint(t);s._floorId=o??s._config.floor??null,s._roomId=t.kind==="room"?g:null,s.roomApplied=!0,s.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await s.updateComplete;let w=s.view3d();await w?.updateComplete;for(let e=0;e<65&&this.isConnected&&this.seq===h;e++){let i=w?.viewer;if(i&&(!o||i.floorMap.has(o))){if(t.world){let r=i.controls.view.target.clone().set(t.x,t.y,t.z);i.controls.flyTo({target:r,radius:10,phi:.58},650),i.invalidate()}else if(t.kind==="device"||t.kind==="heat")i.focus(o,p.x,p.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let r=i.floorMap.get(o)?.floor.rooms.find(c=>c.id===g),d=r?Math.max(...r.points.map(([c,f])=>Math.hypot(c-p.x,f-p.z))):3;i.focus(o,p.x,p.z,.35,null,{radius:Math.max(4.6,d*2.1),phi:.4})}else s.isSite&&t.planId&&(t.kind==="building"||t.kind==="floor")?this.focusBuilding(i,t):i.fit(650,!0);return}await new Promise(r=>setTimeout(r,80))}this.seq===h&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let s=this.viewer;if(!s)return;this.card.touch();let h=s.controls.view;if(t==="fit"){s.fit(550,!0);return}t==="top"?s.controls.flyTo({phi:h.phi<.2?.88:.06},450,!0):s.controls.flyTo({radius:Math.min(s.controls.maxRadius,Math.max(1,h.radius*(t==="plus"?.75:1.33)))},300,!0),s.invalidate()}button(t,s,h){return a`<button
        class="tool"
        aria-label=${s}
        title=${s}
        @click=${h}
      >
        ${k(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(p=>p.kind==="weather"),s=this.hass?.states?.[t?.entityId||W(this.hass)],h=s?.attributes?.temperature,o=s?.state,g=/rain|pour|hail|lightning/.test(o)?"rain":o==="sunny"?"sun":"cloud";return a`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${k(g)}<b
          >${Number.isFinite(h)?Math.round(h)+(s.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${E[o]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,s=this.targets.filter(o=>!t||o.planId===t),h=T(this.query).trim().split(/\s+/).filter(Boolean);return h.length?this.targets.filter(o=>{let g=o.refs??[o.entity],p=T([o.name,...g,...g.map(w=>this.hass?.states?.[w]?.attributes?.friendly_name),o.where,o.kind==="room"?"R\xE4ume":o.kind==="floor"?"Etage":q[o.kind]].join(" "));return h.every(w=>p.includes(w))}).sort((o,g)=>Number(T(g.name).startsWith(h[0]))-Number(T(o.name).startsWith(h[0]))):this.group==="building"?this.targets.filter(o=>o.kind==="building"):this.group==="heat"?this.targets.filter(o=>o.kind==="heat"||o.kind==="device"&&(o.heating||/^(climate|water_heater|valve)\./.test(o.entity)||this.hass?.states?.[o.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(o.entity+" "+o.name))):s.filter(o=>o.kind===this.group)}row(t,s=!1){let h=P(this.hass,t.entity);return a`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":m}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${k(t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!s||t.kind==="building"?a`<small>${t.where}</small>`:m}
        </span>
        ${h?a`<span class="value">${h}</span>`:s?m:k("next")}
      </button>`}branch(t){let s=O(t),h=this.expanded.has(s),o=h?this.targets.filter(p=>p.planId===t.planId&&(t.kind==="building"?p.kind==="floor":p.kind==="room"&&p.floorId===t.floorId)):[],g=()=>{let p=new Set(this.expanded);h?p.delete(s):p.add(s),this.expanded=p};return a`<li>
        <div class="branch">
          ${this.row(t,!0)}
          <button class="tool" data-expand=${t.kind} aria-expanded=${h}
            aria-label=${t.name+(h?" einklappen":" aufklappen")} @click=${g}>${k("next")}</button>
        </div>
        ${h?a`<ul>${o.map(p=>p.kind==="floor"?this.branch(p):a`<li>${this.row(p,!0)}</li>`)}</ul>`:m}
      </li>`}get activePlan(){return this.targets.find(t=>t.kind==="building"&&t.planId===(this.card?.hsPlan??null))}get floors(){return this.targets.filter(t=>t.kind==="floor"&&t.planId===(this.card?.hsPlan??null))}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let s=this.renderRoot.querySelector(".results");s&&(s.scrollTop=0)}sidebar(){let t=this.filters(),s=!!this.query.trim(),h=Object.keys(q).filter(g=>g==="building"||g==="heat"||g==="energy"||this.targets.some(p=>p.kind===g)),o=s?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return a`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${k("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${g=>{this.query=g.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${g=>{g.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):a`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${h.map(g=>a`<button data-group=${g} aria-pressed=${!s&&this.group===g} @click=${()=>this.selectGroup(g)}>${k(g)}${q[g]}</button>`)}
        </div>
        <section class="results">
          ${!s&&this.group==="energy"?a`<div class="energyEmpty" role="status">${k("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:a`<h3 aria-live="polite">${o} <span>${t.length}</span></h3>
              ${t.length?!s&&this.group==="building"?a`<ul class="tree">${t.map(g=>this.branch(g))}</ul>`:t.map(g=>this.row(g)):a`<p>${this.card?.data?.error||(this.card?.data?.building?s?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?m:a`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${k("grid")}Freies Layout${k("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",s=this.effective,h=s.view??{},o=this.card?._config?.room_names??!0,g=[["room_names","Raumnamen",o],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],p=()=>this.popup="";return a`<div class="shade" @click=${p}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",p)}
          </div>
          ${t?a`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?a`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:m}
                    ${g.map(([w,e,i])=>a`<button role="switch" aria-checked=${w==="room_names"?o:h[w]??i} @click=${()=>this.change({view:{[w]:!(w==="room_names"?o:h[w]??i)}})}>${e}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${h.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:h.thermal_mode==="off"?"normal":"off"}})}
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
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let s=new Date(this.tick??Date.now()),h=t.showTitle||t.showGreeting,o=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(p=>p.visible&&p.action==="expand"),g=t.showWeather||t.showDate||t.showClock||o;return!h&&!g?m:a`<header data-align=${t.headerAlign}>
        ${h?a`<div class="identity">${this.grip("identity")}
          <span class="logo">${k("home")}</span>
          <div>
            ${t.showGreeting?a`<span class="greeting">${t.greeting}</span>`:m}
            ${t.showTitle?a`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:m}
          </div>
        </div>`:m}
        ${g?a`<div class="context">${this.grip("context")}
          ${t.showWeather?this.weather():m}
          ${t.showClock||t.showDate?a`<div class="clock">
            ${t.showClock?a`<b>${s.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:m}
            ${t.showDate?a`<span class="date">${s.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:m}
          </div>`:m}
          ${o?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):m}
        </div>`:m}
      </header>`}toolbar(t,s,h=!1){let o=(h?t.cameraButtons:t.buttons).filter(i=>i.visible&&(i.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!o.length)return m;let g=s.view.thermal_mode==="focus",p={explode:!!s.view.explode,roof:!this.card?._floorId&&!g&&s.showRoof!==!1,heat:g,furniture:s.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},w={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!p.explode}})},roof:()=>{let i=!!(this.card?._floorId||this.card?._roomId),r=i||!(this.viewer?.roof?.group.visible??p.roof);r&&i&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:r,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!p.furniture}),heat:()=>this.change({view:{thermal_mode:g?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},e=o.map(({action:i,label:r,icon:d,showLabel:c})=>{let f=i==="expand"&&this.kiosk,u=f?"Kiosk beenden":r,x=i==="roof"&&g;return a`<button data-action=${i} aria-label=${u} ?disabled=${x}
          title=${x?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":u}
          aria-pressed=${i in p?String(p[i]):m}
          @click=${w[i]??(()=>this.camera(i))}>
          ${k(f&&d==="expand"?"shrink":d)}
          ${c?a`<span>${u}</span>`:m}
        </button>`});return h?a`<div class="camera" ?hidden=${!!this.card?._roomId&&s.view.room_panel!==!1}>${this.grip("camera")}${e}</div>`:a`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${e}</footer>`}chromeStyle(t){let s="0 6px 22px #030b1933, 0 2px 5px #02061222",h=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",o=[1,3,5].map(w=>parseInt(h.slice(w,w+2),16)),g=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${o[0]*.299+o[1]*.587+o[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${g};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?s:"none"};--dock-shadow:${t.dockShadow?s:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${h};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=ae(this.pageData.chrome,this.pageData.widgets),s=this.effective,h=s.view??{},o=this.selection,g=this.card?._roomId&&h.room_panel!==!1,p=this.autoCutaway,w=s.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(D=>D.kind==="building").length>1,e={...s,showRoof:h.roof_mode==="always"?!0:h.roof_mode==="hidden"||p?!1:s.showRoof,view:{studio_transparent:!0,surroundings:!1,...h,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,room_names:w?this.overrides?.[s.id]?.view?.room_names===!0:h.room_names!==!1,markers:w&&h.markers==null?"none":h.markers??"important"}},i=s.planId==="site",r=this.activePlan,d=this.floors.find(D=>D.floorId===o?.floorId)??(this.card?._floorId&&this.floors.find(D=>this.sceneFloor(D)===this.card.currentFloor())),c=i?"Grundst\xFCck":r?.name||"Mein Zuhause",f=i&&r?.planId?r:null,u=o&&(o.kind==="device"||o.kind==="heat"),x=this.targets.filter(D=>D.kind==="building"&&D.planId&&D.anchor);this.anchors=i&&!this.card?._roomId&&!this.card?._floorId&&!u&&x.length>1?x:[];let y=u&&!o.world&&this.viewer?.floorMap.get(this.sceneFloor(o));if(y){let D=this.scenePoint(o);this.anchors=[{...o,anchor:{x:D.x,y:(o.y??0)+y.floor.elevation+y.ty+.35,z:D.z},focus:!0}]}let F=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return a`<div class="shell ${g?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${F} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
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
              ${this.anchors.map(D=>a`<button class=${D.focus||f?.planId===D.planId?"pin selected":"pin"} @click=${()=>this.go(D)}>${k(D.focus?"mark":"building")}<span>${D.name}</span></button>`)}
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
                ${f?a`${k("next")}<button @click=${()=>this.go(f)}>${f.name}</button>`:m}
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
                      >${(o.refs?.length?o.refs:[o.entity]).map(D=>P(this.hass,D)).filter(Boolean).join(" \xB7 ")}</span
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
    `}return customElements.define("homestudio-overview",C),customElements.define("homestudio-map",class extends C{updated(b){super.updated(b),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),k}var ee={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function Ie(l,a={}){let S=Math.max(0,Math.min(95,l.roof_fade_start??a.roof_fade_start??25)),m=l.roof_fade_range??a.roof_fade_range??30;return[S,Math.max(S+1,Math.min(100,S+m))]}function ge(l,a,S){let m=(M,B)=>Object.entries(M).map(([N,k])=>l`<option value=${N} ?selected=${B===N}>${k}</option>`),I={left:"Links",center:"Mitte",right:"Rechts"};function W(M,B){let N=ae(B.chrome,B.widgets),k=$=>M.edit(q=>{let O=q.pages.find(C=>C.id===B.id);O.chrome={...O.chrome,...$}}),T=($,q)=>l`<label class="check"><input type="checkbox" data-chrome=${$}
      .checked=${N[$]} @change=${O=>k({[$]:O.target.checked})}>${q}</label>`,P=($,q,O)=>l`<label>${q}<select data-chrome=${$}
      @change=${C=>k({[$]:C.target.value})}>${m(O,N[$])}</select></label>`,R=($,q,O="px")=>l`<label>${q} · ${N[$]} ${O}
      <input type="range" data-chrome=${$} min=${ie[$][0]} max=${ie[$][1]}
        .value=${String(N[$])} @input=${C=>k({[$]:C.target.valueAsNumber})}></label>`;function L($){let q=(C,b)=>k({[$]:N[$].map((t,s)=>s===C?{...t,...b}:t)}),O=(C,b)=>{let t=N[$].slice();t.splice(C+b,0,...t.splice(C,1)),k({[$]:t})};return l`
        ${N[$].map((C,b)=>l`<details class="dock-item">
          <summary>${S(C.icon)} ${C.label}${C.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${t=>{let s=t.target.value;q(b,{action:s,...C.label===V[C.action]?{label:V[s]}:{},...C.icon===C.action?{icon:s}:{}})}}>${m(V,C.action)}</select></label>
          <label>Symbol<select @change=${t=>q(b,{icon:t.target.value})}>${m(re,C.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${C.label} @change=${t=>q(b,{label:t.target.value.trim()||V[C.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${C.visible} @change=${t=>q(b,{visible:t.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${C.showLabel} @change=${t=>q(b,{showLabel:t.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!b} @click=${()=>O(b,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${b===N[$].length-1} @click=${()=>O(b,1)}>↓</button>
            <button @click=${()=>k({[$]:N[$].filter((t,s)=>s!==b)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${$==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${N[$].length>=12} @change=${C=>{let b=C.target.value;b&&k({[$]:[...N[$],te(b)]}),C.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${m(V,"")}</select>
        <button @click=${()=>k({[$]:void 0})}>Standardschaltflächen</button>`}return l`
      <details class="studio-section prefs"><summary>Navigation & Seitenleiste</summary>
        ${R("sidebarWidth","Breite")}
        ${M.navigationSettings()}
      </details>
      <details class="studio-section prefs"><summary>Kopfbereich</summary>
        ${P("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${T("showTitle","Titel anzeigen")}${T("showKiosk","Kiosktaste anzeigen")}
        ${T("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${N.showGreeting?l`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${N.greeting} @change=${$=>k({greeting:$.target.value})}></label>`:a}
        ${P("headerAlign","Titelposition",I)}
        ${R("headerSize","Gr\xF6\xDFe","%")}${R("headerGap","Randabstand")}
        ${T("headerGlass","Glasfl\xE4che")}${R("headerOpacity","Deckkraft","%")}
        ${T("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${T("showWeather","Wetter anzeigen")}${T("showClock","Uhrzeit anzeigen")}${T("showDate","Datum anzeigen")}
        ${N.showWeather?l`<label>Wetterquelle<select @change=${$=>{let q=$.target.value;M.edit(O=>{let C=O.pages.find(t=>t.id===B.id),b=C.widgets.find(t=>t.kind==="weather");b?b.entityId=q:q&&C.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:q,bounds:{x:0,y:0,width:20,height:20}})})}}>${m({"":"Automatisch",...Object.fromEntries(Object.keys(M.hass.states).filter($=>$.startsWith("weather.")).map($=>[$,M.hass.states[$].attributes.friendly_name||$]))},B.widgets.find($=>$.kind==="weather")?.entityId||"")}</select></label>`:a}
      </details>
      <details class="studio-section prefs"><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!M.moveBars}
          @change=${$=>{M.moveBars=$.target.checked,M.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>k({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${P("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${P("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${P("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${R("dockSize","Symbolgr\xF6\xDFe")}${R("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${N.dockColor}
          @change=${$=>k({dockColor:$.target.value})}></label>
        ${R("dockOpacity","Deckkraft","%")}${R("dockBlur","Glasst\xE4rke")}${T("dockShadow","Schatten")}
        ${L("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${L("cameraButtons")}
      </details>
      <details class="studio-section prefs"><summary>Performance</summary>
        ${T("compactEffects","Glaseffekte reduzieren")}
      </details>`}function E(M,B,N){let k=B.view??{},T=k.roof_mode??(B.showRoof===!1?"hidden":k.roof_fade===!1?"always":"auto"),[P,R]=Ie(k,N),L=Object.keys(ee).find(b=>ee[b][0]===P&&ee[b][1]===R-P)??"custom";function $(b,t={}){M.editWidget(B.id,{view:{...k,...b},...t})}function q(b,t){$({roof_mode:"auto",roof_fade:!0,roof_fade_start:b,roof_fade_range:t-b},{showRoof:!0})}function O(b,t){let s=M.cameraElement(B)?.viewer,h=Math.round(s?.roofZoomPercent?.()),o=t.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(h)||s.roomId||s.floorId&&s.floors.length>1){o.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(b?h>95:h<=P){o.textContent=b?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}o.textContent=(b?"Beginn":"Ende")+" bei "+h+" % \xFCbernommen.",b?q(h,h>=R?Math.min(100,h+30):R):q(P,h)}let C=(b,t,s,h,o,g,p,w)=>l`<label>${t} · ${s} ${p}
      <input type="range" data-roof=${b} min=${h} max=${o} step=${g} .value=${String(s)}
        @input=${e=>w(e.target.valueAsNumber)}></label>`;return l`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${b=>{let t=b.target.value;$({roof_mode:t,roof_fade:t==="auto"},{showRoof:t!=="hidden"})}}>${m({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},T)}</select></label>
      ${T==="manual"?l`<label class="check"><input type="checkbox" .checked=${B.showRoof!==!1}
        @change=${b=>$({},{showRoof:b.target.checked})}>Beim Öffnen sichtbar</label>`:a}
      ${T==="auto"?l`
        <label>Zeitpunkt<select data-roof="preset" @change=${b=>{let t=b.target.value;if(t==="custom"){b.target.closest("details").querySelector(".roof-range").open=!0;return}let[s,h]=ee[t];q(s,s+h)}}>${m({...Object.fromEntries(Object.keys(ee).map(b=>[b,b])),custom:"Benutzerdefiniert"},L)}</select></label>
        <div class="fade-strip" style=${"--start:"+P+"%;--end:"+R+"%"}></div>
        <small class="muted">${P} % bis ${R} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${b=>O(!0,b)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${b=>O(!1,b)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${C("roof_fade_start","Beginn",P,0,95,1,"%",b=>q(b,Math.min(100,Math.max(b+1,R))))}
        ${C("roof_fade_end","Ende",R,P+1,100,1,"%",b=>q(P,b))}
        </details>`:a}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${k.roof_animation!==!1}
        @change=${b=>$({roof_animation:b.target.checked})}>Übergang animieren</label>
      ${k.roof_animation===!1?a:l`
        ${C("roof_duration","Dauer",k.roof_duration??600,0,3e3,50,"ms",b=>$({roof_duration:b}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${b=>$({roof_fade_only:b.target.value==="fade"})}>
          ${m({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},k.roof_fade_only?"fade":"lift")}</select></label>
        ${k.roof_fade_only?a:C("roof_lift","Anhebung",k.roof_lift??2.2,0,6,.1,"m",b=>$({roof_lift:b}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let b={...k};for(let t of Object.keys(b))t.startsWith("roof_")&&delete b[t];M.editWidget(B.id,{view:b,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:W,roofFields:E}}var se=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function oe(l){return typeof l=="string"&&/^#[0-9a-f]{6}$/i.test(l)?l.toLowerCase():null}function de(l){return[1,3,5].map(a=>parseInt(l.slice(a,a+2),16))}function G(l,a,S){let m=de(a);return"#"+de(l).map((I,W)=>Math.round(I+(m[W]-I)*S).toString(16).padStart(2,"0")).join("")}function fe(l){let a=oe(l)??se[0][1],S=se.find(R=>R[1]===a),[m,I,W]=de(a).map(R=>Math.pow((R/255+.055)/1.055,2.4)),E=.2126*m+.7152*I+.0722*W>.28,M=E?"#ffffff":"#06070a",B=E?"#1e2024":"#f6f8fa",N=S?a:G(a,M,E?.58:.56),k=S?.[2]??G(a,E?"#08080a":"#ffffff",E?.62:.65),T=R=>G(N,B,R),P={base:N,canvas:G(N,M,E?.18:.12),panel:E?G(N,M,.61):T(.046),raised:E?G(N,M,.88):T(.083),field:E?T(.036):G(N,M,.28),fg:B,soft:T(.7),label:T(.81),accent:k,selected:G(N,k,E?.13:.16),line:T(.135),edge:T(.22),glow:G(T(E?.06:.122),k,E?.035:.105),chrome:E?G(N,M,.7):T(.028),hint:T(.6),mark:E?"#ffffff":"#13211e",scheme:E?"light":"dark",gold:E?"#774407":"#f4d492",heat:E?"#954426":"#ffc4a1"};return Object.entries(P).map(([R,L])=>"--hs-"+R+":"+L).join(";")}var U=(l,a)=>Number.isFinite(l)?l:a,Z=(l,a,S)=>Math.max(a,Math.min(S,l)),J=l=>Math.round(l*1e4)/1e4;function ne(l,a){return{...l.responsive?.[a]??l.bounds}}function X(l,a){return Number.isFinite(a)&&a>0?Math.round(l/a)*a:l}function Y(l,a=0){let S=J(Z(X(U(l.width,10),a),1,100)),m=J(Z(X(U(l.height,10),a),1,100));return{x:J(Z(X(U(l.x,0),a),0,100-S)),y:J(Z(X(U(l.y,0),a),0,100-m)),width:S,height:m}}function me(l,a,S,m=0){let I=Y(l);return{...I,x:J(Z(X(I.x+U(a,0),m),0,100-I.width)),y:J(Z(X(I.y+U(S,0),m),0,100-I.height))}}function be(l,a,S,m=0){let I=Y(l);return{...I,width:J(Z(X(I.width+U(a,0),m),1,100-I.x)),height:J(Z(X(I.height+U(S,0),m),1,100-I.y))}}function ve(l,a,S){let m=Y(S);return a==="base"?{...l,bounds:m}:{...l,responsive:{...l.responsive,[a]:m}}}function le(l,a){return!l||typeof l!="object"||!("kind"in l)?!1:l.kind==="page"?"pageId"in l&&typeof l.pageId=="string"&&a.has(l.pageId):l.kind==="more-info"||l.kind==="toggle"||l.kind==="scene"?!("entityId"in l)||typeof l.entityId!="string"||l.entityId.length>255||/\s/.test(l.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(l.entityId)?!1:l.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(l.entityId):l.kind==="scene"?l.entityId.startsWith("scene."):!0:l.kind==="navigate"?"path"in l&&typeof l.path=="string"&&l.path.length<=512&&l.path.startsWith("/")&&!l.path.startsWith("//")&&!/[\\\x00-\x20]/.test(l.path):!1}function xe(l,a={}){return l.widgets.filter(m=>m.kind==="building").length!==1?"free":a.session?a.session:l.presentation==="free"||l.presentation==="overview"?l.presentation:l.widgets.every(m=>["building","clock","weather","settings"].includes(m.kind))&&new Set(l.widgets.map(m=>m.kind)).size===l.widgets.length&&!a.embedded?"overview":"free"}function we(l){return l.navigation?l.navigation:{position:"bottom",items:l.pages.length>1?l.pages.map(a=>({id:a.id,title:a.title,action:{kind:"page",pageId:a.id}})):[]}}function ye({LitElement:l,html:a,css:S,nothing:m,repeat:I,loadLayout:W,loadPlans:E,loadBuilding:M,errorText:B,resolveProfile:N,gaugePercent:k,parseCardConfig:T,widgetId:P,widgetTitle:R,widgetKinds:L,widgetIcons:$,viewFlags:q,looks:O,translate:C,icon:b,prefix:t="homestudio"}){let{chromeFields:s,roofFields:h}=ge(a,m,b);class o extends l{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:i,height:r}=this.frameSize,d=Math.max(1,e.clientWidth-28),c=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,d/i,c/r)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let i of this.page?.widgets??[])i.kind==="building"&&this.catalog(!i.planId||i.planId==="site"?"main":i.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let i=await W(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(i.layout.displayLayout)&&(this._device=i.layout.displayLayout),(this._layout===null||i.revision!==this.revision||e)&&(this._layout=i.layout,this.revision=i.revision,this.hsModes={},this._overrides={},i.layout.pages.some(r=>r.id===this._page)||(this._page=i.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await E(this.hass)).plans)}catch(i){this._error=B(i)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let i=this.pending;if(!i.has(e)){i.add(e);try{let r=await M(this.hass,e);this._catalog={...this._catalog,[e]:r.building}}catch(r){this._error=B(r)}finally{i.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=B(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==t+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(c=>c.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let i=e.find(c=>c.id===this._layout.startPageId)??e[0],r=i.widgets.some(c=>c.kind==="building")?i:e.find(c=>c.widgets.some(f=>f.kind==="building"))??i,d=r.widgets.find(c=>c.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...r,widgets:[d,...["clock","weather","settings"].map(c=>r.widgets.find(f=>f.kind===c)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return N(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let i=JSON.parse(JSON.stringify(this._layout));e(i),this._layout=i,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let i=e?this.past:this.future,r=e?this.future:this.past,d=i.pop();d&&(r.push(this._layout),this._layout=d,this._dirty=!0,this._historyVersion++,d.pages.some(c=>c.id===this._page)||(this._page=d.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let i=e.currentTarget,r=e.clientX,d=this._sideWidth;i.setPointerCapture(e.pointerId);let c=u=>this._sideWidth=Math.max(280,Math.min(560,d+r-u.clientX)),f=()=>{i.removeEventListener("pointermove",c),i.removeEventListener("pointerup",f),i.removeEventListener("pointercancel",f)};i.addEventListener("pointermove",c),i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f)}editWidget(e,i){let r=this.page?.id;if(i.view||"showRoof"in i||"showFurniture"in i){let d={...this._overrides};delete d[e],this._overrides=d}this.edit(d=>{let c=d.pages.find(f=>f.id===r);if(c)if(this.singleDashboard&&!c.widgets.some(f=>f.id===e)){let f=this.page.widgets.find(u=>u.id===e);f&&c.widgets.push({...f,...i})}else c.widgets=c.widgets.map(f=>f.id===e?{...f,...i}:f)})}position(e,i){let r=this.page?.id;this.edit(d=>{let c=d.pages.find(x=>x.id===r),f=c?.widgets.find(x=>x.id===e);if(!f)return;let u=this.device==="desktop"&&!f.responsive?.desktop?"base":this.device;c.widgets=c.widgets.map(x=>x.id===e?ve(x,u,i):x),c.presentation="free",this.hsModes&&delete this.hsModes[r]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(f=>f.kind===e)))return;let i=P(),r=this.page.id,d=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},c={id:i,kind:e,title:R(e),bounds:d,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(f=>{let u=f.pages.find(x=>x.id===r);u?.widgets.push(c),u?.chrome&&e==="weather"&&(u.chrome.showWeather=!0),u?.chrome&&e==="clock"&&(u.chrome.showClock=u.chrome.showDate=!0),u&&!this.singleDashboard&&u.presentation!=="overview"&&(u.presentation="free")}),this._selected=i,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,i=P(),r=(f,u,x,y)=>({x:f,y:u,width:x,height:y}),d=(f,u,x,y,F={})=>({id:P(),kind:f,title:u,bounds:x,responsive:{phone:y},...F}),c=[d("building","Haus",r(28,0,72,100),r(0,15,100,67),{id:i,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),d("clock","Uhr",r(0,0,28,30),r(0,0,50,15)),d("weather","Wetter",r(0,30,28,35),r(50,0,50,15)),d("settings","Haussteuerung",r(0,65,28,35),r(0,82,100,18),{targetWidgetId:i})];this.edit(f=>{let u=f.pages.find(x=>x.id===e);u.presentation="free",u.widgets=c}),this._selected=i,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=P();this.edit(i=>i.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(i=>{i.pages=i.pages.filter(r=>r.id!==e),i.startPageId===e&&(i.startPageId=i.pages[0].id);for(let r of i.pages)for(let d of r.widgets)d.targetPageId===e&&(d.targetPageId=i.startPageId),d.action?.kind==="page"&&d.action.pageId===e&&(d.action={kind:"page",pageId:i.startPageId});i.navigation&&(i.navigation.items=i.navigation.items.filter(r=>r.action.kind!=="page"||r.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,i,r){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let d=this.renderRoot.querySelector(".canvas");d&&(this._selected=i.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:i.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:d.getBoundingClientRect(),bounds:{...ne(i,this.device)},resize:r},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let i=this.drag;if(!i||i.pointer!==e.pointerId||!i.rect.width||!i.rect.height)return;let r=(e.clientX-i.x)/i.rect.width*100,d=(e.clientY-i.y)/i.rect.height*100,c=this._snap?2:0;this.position(i.id,i.resize?be(i.bounds,r,d,c):me(i.bounds,r,d,c))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return oe(this._layout?.background)||"#101827"}hsSetColor(e){let i=oe(e);this.canEdit&&this.localName===t+"-dashboard-editor"&&i&&i!==this.hsColor&&this.edit(r=>r.background=i)}hsChooseColor(){if(!this.canEdit||this.localName!==t+"-dashboard-editor")return m;let e=this.hsColor;return a`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${se.map(([i,r,d])=>a`<button class="hs-sample" aria-pressed=${e===r} @click=${()=>this.hsSetColor(r)}><span class="hs-paint" style=${"background:"+r+";color:"+d}><i></i></span>${i}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${i=>this.hsSetColor(i.target.value)}></label></section>`}hsFreeHeader(e){return a`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(i=>i.kind==="building").length===1?a`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${b("building")}<span>Hausansicht</span></button>`:m}
        ${this.setKiosk||this.editing?a`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${b(this.kioskActive?"shrink":"expand")}</button>`:m}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let i=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return a`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let r=this.page.widgets.find(y=>y.kind==="building"),d=this.effectiveWidget(r),c=(y,F,D,v)=>a`<button ?disabled=${this.canEdit} aria-label=${y} title=${y} aria-pressed=${D==null?m:String(D)} @click=${v}>${b(F)}<span>${y}</span></button>`,f=y=>this.updateView(r,y),u=d.view?.thermal_mode==="focus",x=i()?.autoCutaway?!1:d.showRoof!==!1;return a`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>i()?.home()}>${b("reset")}</button></div><div class="hs-tiles">
        ${c("Dach","roof",x,()=>{let y=i();y&&(y.roofAuto=!1),f({showRoof:!x})})}
        ${c("M\xF6bel","furniture",d.showFurniture!==!1,()=>f({showFurniture:d.showFurniture===!1}))}
        ${c("W\xE4rme","heat",u,()=>f({view:{thermal_mode:u?"normal":"focus"}}))}
        ${c("Ansicht","settings",null,()=>i()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?a`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>i()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(i=>["building","clock","weather","settings"].includes(i.kind)&&!i.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(i=>i.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let i=this.hsModes?.[e.id];if(!i&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{i=localStorage.getItem(this.hsOverviewKey(e))}catch{}return xe(e,{embedded:this.localName===t+"-dashboard-card",session:i==="free"||i==="overview"?i:void 0})==="overview"}hsToggleOverview(e,i){if(this.canEdit||this.singleDashboard)return;let r=i?"overview":"free";if((this.hsModes??={})[e.id]=r,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),r)}catch{}this.requestUpdate()}setPresentation(e,i){this.hsModes&&delete this.hsModes[e],this.edit(r=>{r.pages.find(d=>d.id===e).presentation=i})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!le(e,new Set(this._layout.pages.map(i=>i.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let i=this.hass?.states[e.entityId];if(!i||i.state==="unavailable"||e.kind==="toggle"&&i.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let r=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(r,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(d=>this._error=B(d))}catch(d){this._error=B(d)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,i){let r=Object.keys(this.hass?.states??{}).filter(x=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(x)).sort(),d=r.filter(x=>/^(?:light|switch|fan|input_boolean)\./.test(x)),c=r.filter(x=>x.startsWith("scene.")),f=x=>x==="toggle"?d:x==="scene"?c:r,u=x=>{le(x,new Set(this._layout.pages.map(y=>y.id)))?(this._error="",i(x)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return a`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${x=>{let y=x.target.value;y==="page"&&u({kind:y,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(y)&&f(y).length&&u({kind:y,entityId:f(y)[0]}),y==="navigate"&&u({kind:y,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!r.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!d.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!c.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?m:a`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${x=>u({kind:"page",pageId:x.target.value})}>${this._layout.pages.map(x=>a`<option value=${x.id} ?selected=${x.id===e.pageId}>${x.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?a`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${x=>u({kind:e.kind,entityId:x.target.value})}>${[...new Set([e.entityId,...f(e.kind)])].map(x=>a`<option value=${x} ?selected=${x===e.entityId}>${this.hass?.states[x]?.attributes.friendly_name??x} · ${x}</option>`)}</select></label>`:a`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${x=>u({kind:"navigate",path:x.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let i=e.currentTarget,r=i.parentElement,d=r.parentElement.getBoundingClientRect(),c=r.getBoundingClientRect(),f=e.clientX-c.x,u=e.clientY-c.y,x=(F,D)=>Math.round(1e4*Math.max(0,Math.min(1,F/Math.max(1,D))))/100,y;i.setPointerCapture(e.pointerId),i.onpointermove=F=>{let D=r.getBoundingClientRect();y={x:x(F.clientX-f-d.x,d.width-D.width),y:x(F.clientY-u-d.y,d.height-D.height)},r.style.cssText=this.navStyle(y)},i.onlostpointercapture=F=>{i.onpointermove=i.onlostpointercapture=null,y&&this.edit(D=>{let v=D.pages.find(n=>n.id===this.page.id);v.chrome??={},v.chrome.positions={...v.chrome.positions,navigation:y}})}}renderNavigation(e){return e.items.length?a`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?a`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:m}${e.items.map(i=>{let r=i.action.kind==="page"&&i.action.pageId===this.page?.id;return a`<button class=${r||this.actionPressed(i.action)?"active":""} aria-current=${r?"page":m} aria-pressed=${i.action.kind==="toggle"?String(this.actionPressed(i.action)):m} aria-label=${i.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(i.action)}>${i.icon?a`<ha-icon icon=${i.icon}></ha-icon>`:m}<span>${i.title}</span></button>`})}</nav>`:m}navigationSettings(){let e=this._layout.navigation,i=c=>this.edit(f=>c(f.navigation)),r=(c,f)=>i(u=>{u.items=u.items.map(x=>x.id===c?{...x,...f}:x)}),d=(c,f)=>i(u=>{let x=c+f;x>=0&&x<u.items.length&&([u.items[c],u.items[x]]=[u.items[x],u.items[c]])});return a`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${c=>this.edit(f=>{c.target.value==="auto"?delete f.navigation:f.navigation={position:"bottom",items:this.singleDashboard?[]:f.pages.slice(0,12).map(u=>({id:u.id,title:u.title,action:{kind:"page",pageId:u.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?a`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${c=>i(f=>f.position=c.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([c,f])=>a`<option value=${c} ?selected=${c===e.position}>${f}</option>`)}</select></label>
      ${e.items.map((c,f)=>a`<details class="nav-item"><summary>${c.title}</summary><label>Titel<input maxlength="120" .value=${c.title} @change=${u=>r(c.id,{title:u.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${c.icon??""} @change=${u=>r(c.id,{icon:u.target.value.trim()})}></label>${this.actionFields(c.action,u=>r(c.id,{action:u}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${f===0} @click=${()=>d(f,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${f===e.items.length-1} @click=${()=>d(f,1)}>↓</button><button class="danger" @click=${()=>i(u=>u.items=u.items.filter(x=>x.id!==c.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>i(c=>c.items.push({id:P(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:m}</section>`}effectiveWidget(e){let i=this._overrides[e.id];return i?{...e,...i,view:{...e.view,...i.view}}:e}updateView(e,i){let r=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...r,...i,view:{...r?.view,...i.view}}}}themeOptions(e){let i=!e.planId||e.planId==="site"?"main":e.planId,r=this._catalog[i]?.settings.styles_custom??[],d=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...O.map(c=>[c.id,c.name??C(this.hass,`style_${c.id}`)]),...r.map(c=>[c.id,c.name])]);for(let c of[e.view?.theme,e.view?.zoom_style])c&&!d.has(c)&&d.set(c,c);return[...d.entries()]}settingsWidget(e){let i=this.page?.widgets.find(u=>u.id===e.targetWidgetId&&u.kind==="building")??this.page?.widgets.find(u=>u.kind==="building");if(!i)return a`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let r=this.effectiveWidget(i),d=r.view??{},c=u=>this.updateView(i,{view:u}),f=(u,x,y)=>a`<button class=${x?"active":""} ?disabled=${this.canEdit} @click=${y}>${u}</button>`;return a`<div class="control-card"><b>${e.title}</b>
      <div class="add">${f("Dach",r.showRoof!==!1,()=>this.updateView(i,{showRoof:r.showRoof===!1}))}${f("M\xF6bel",r.showFurniture!==!1,()=>this.updateView(i,{showFurniture:r.showFurniture===!1}))}
      ${f("Wetter",d.weather!==!1,()=>c({weather:d.weather===!1}))}
      ${f("W\xE4rme-Fokus",d.thermal_mode==="focus",()=>c({thermal_mode:d.thermal_mode==="focus"?"normal":"focus"}))}
      ${f("W\xE4rme sichtbar",d.thermal_mode!=="off",()=>c({thermal_mode:d.thermal_mode==="off"?"normal":"off"}))}
      ${f("Namen",d.room_names!==!1,()=>c({room_names:d.room_names===!1}))}
      ${f("Umgebung",d.surroundings!==!1,()=>c({surroundings:d.surroundings===!1}))}
      ${f("Etagen",d.explode===!0,()=>c({explode:!d.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let u={...this._overrides};delete u[i.id],this._overrides=u}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let i=(e.entities??[]).filter(Boolean);return i.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:i,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:i,show_header_toggle:!1}:null}showWidget(e){let i=e.entityId?this.hass?.states[e.entityId]:void 0,r=i?.state??"\u2013",d=String(i?.attributes.unit_of_measurement??""),c=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?a`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(f=>f.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:a`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return a`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):m} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:m}<span>${c||"Weiter"}</span></button>`;if(e.kind==="clock"){let f=new Date(this._time);return a`<div class="studio-clock"><div class="clock-digits">${f.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${f.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return a`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let f=Number(r),u=e.min??0,x=e.max??100,y=k(f,u,x);return a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:m}<div class="gauge" style=${"--gauge:"+y+"%"}><div class="widget-value">${r} ${d}</div></div><div class="gauge-range">${u} · ${x}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let f=this.cardConfig(e);return this.canEdit?a`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${c}</b><small>${f?String(f.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:f?a`<homestudio-studio-native .hass=${this.hass} .config=${f}></homestudio-studio-native>`:a`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?a`<div class="widget-content">${e.icon?a`<ha-icon icon=${e.icon}></ha-icon>`:m}${e.showTitle!==!1?a`<small>${c}</small>`:m}<div class="widget-value">${r} ${d}</div></div>`:a`<div class="widget-content">${e.showTitle!==!1?a`<small>${c}</small>`:m}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(r=>r.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let i=this.cameraElement(e),r=i?.currentView?.();if(!r||![r.theta,r.phi,r.radius,r.target?.x,r.target?.y,r.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let d=i.floorId??null;if(i.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===i.roomId)||e.floorId&&d!==e.floorId||!e.floorId&&d&&i.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:r,start_floor:d}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return a`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let i=(n,_,A)=>a`<label>${n}<input .value=${_} @change=${H=>A(H.target.value)}></label>`,r=(n,_,A,H)=>a`<label>${n}<select .value=${_} @change=${z=>H(z.target.value)}>${A.map(([z,K])=>a`<option value=${z} ?selected=${z===_}>${K}</option>`)}</select></label>`,d=n=>this.editWidget(e.id,n),c=ne(e,this.device),f=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],u=e.view??{},x=e.appearance??{},y=n=>d({view:{...u,...n}}),F=n=>d({appearance:{...x,...n}}),D=(n,_,A)=>a`<label class="check"><input type="checkbox" .checked=${_} @change=${H=>A(H.target.checked)}>${n}</label>`,v=(n,_,A,H,z,K)=>a`<label>${n} · ${_}<input type="range" min=${A} max=${H} step=${z} .value=${String(_)} @change=${Q=>K(Number(Q.target.value))}></label>`;return a`<h3>${R(e.kind)}</h3>
      ${i("Titel",e.title,n=>d({title:n.slice(0,120)}))}
      ${e.kind==="text"?i("Text",e.text??"",n=>d({text:n.slice(0,2e3)})):m}
      ${D("Titel anzeigen",e.showTitle!==!1,n=>d({showTitle:n}))}
      ${e.kind==="sensor"?i("Icon (mdi:...)",e.icon??"",n=>d({icon:n.slice(0,100)})):m}
      ${e.kind==="gauge"?a`<div class="numbers">${i("Minimum",String(e.min??0),n=>{let _=Number(n);Number.isFinite(_)&&d({min:_})})}${i("Maximum",String(e.max??100),n=>{let _=Number(n);Number.isFinite(_)&&d({max:_})})}</div>`:m}
      ${e.kind==="entities"||e.kind==="chart"?a`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${n=>d({entities:n.target.value.split(/[\n,]+/).map(_=>_.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${n=>{let _=n.target.value;_&&d({entities:[...new Set([...e.entities??[],_])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(n=>a`<option value=${n}>${this.hass.states[n]?.attributes.friendly_name??n} · ${n}</option>`)}</select></label>`:m}
      ${e.kind==="ha-card"?a`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${n=>{try{d({cardConfig:T(n.target.value)}),this._error=""}catch(_){this._error=B(_)}}}></textarea></label><div class="add"><button @click=${()=>d({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(n=>n.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>d({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>d({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>d({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:m}
      ${e.kind==="settings"?a`${r("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(n=>n.kind==="building").map(n=>[n.id,n.title])],n=>d({targetWidgetId:n||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:m}
      ${e.kind==="navigation"?a`${i("Icon (mdi:...)",e.icon??"",n=>d({icon:n.slice(0,100)}))}${this.actionFields(this.widgetAction(e),n=>d({action:n,targetPageId:void 0}))}`:m}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?a`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${n=>d({entityId:n.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(n=>e.kind!=="weather"||n.startsWith("weather.")).sort().map(n=>a`<option value=${n}>${this.hass.states[n]?.attributes.friendly_name??n}</option>`)}</datalist>`:m}
      ${e.kind==="building"?a`${r("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(n=>n.id!=="main").map(n=>[n.id,n.name??n.id]),["site","Gesamtes Grundst\xFCck"]],n=>d({planId:n,floorId:void 0,roomIds:[],view:{...u,start_view:null,start_floor:null}}))}
        ${f&&e.planId!=="site"?a`${r("Etage",e.floorId??"",[["","Alle Etagen"],...f.floors.map(n=>[n.id,n.name])],n=>d({floorId:n||void 0,roomIds:[],view:{...u,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${n=>d({roomIds:Array.from(n.target.selectedOptions,_=>_.value),view:{...u,start_view:null,start_floor:null}})}>${f.floors.filter(n=>!e.floorId||n.id===e.floorId).flatMap(n=>n.rooms.map(_=>a`<option value=${_.id} ?selected=${e.roomIds?.includes(_.id)}>${_.name} · ${n.name}</option>`))}</select></label>`:m}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${n=>d({showFurniture:n.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${D("Haus freistellen (Himmel und Raster ausblenden)",u.studio_transparent===!0,n=>{d({transparent:n?!0:e.transparent,view:{...u,studio_transparent:n}})})}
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
      ${q.filter(([n])=>n!=="roof_fade").map(([n,_,A])=>D(_,typeof u[n]=="boolean"?!!u[n]:A,H=>y({[n]:H})))}
      </details>${h(this,e,f?.settings)}
      `:m}
      ${this.singleDashboard?m:a`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${n=>d({transparent:n.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${x.background??"#182535"} @change=${n=>F({background:n.target.value})}></label><label>Schriftfarbe<input type="color" .value=${x.color??"#e4eefb"} @change=${n=>F({color:n.target.value})}></label></div>
      ${v("Ecken",x.radius??20,0,40,1,n=>F({radius:n}))}
      ${v("Schriftfaktor",x.fontScale??1,.5,2.5,.1,n=>F({fontScale:n}))}
      ${v("Hintergrund-Deckkraft",x.opacity??.85,0,1,.05,n=>F({opacity:n}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(n=>a`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[n]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(c[n]*10)/10)} @change=${_=>{let A=_.target.valueAsNumber;Number.isFinite(A)&&this.position(e.id,{...c,[n]:A})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?a`<button @click=${()=>{let n={...e.responsive};delete n[this.device],d({responsive:n})}}>Desktop-Position übernehmen</button>`:m}
      <div class="add"><button @click=${()=>this.position(e.id,{...c,x:(100-c.width)/2,y:(100-c.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let n=P(),_=this.page.id,A=JSON.parse(JSON.stringify(e));if(A.id=n,A.bounds=Y({...A.bounds,x:A.bounds.x+2,y:A.bounds.y+2}),A.responsive)for(let H of Object.keys(A.responsive)){let z=A.responsive[H];z&&(A.responsive[H]=Y({...z,x:z.x+2,y:z.y+2}))}this.edit(H=>H.pages.find(z=>z.id===_)?.widgets.push(A)),this._selected=n}}>Duplizieren</button><button @click=${()=>{let n=this.page.id;this.edit(_=>{let A=_.pages.find(z=>z.id===n).widgets,H=A.findIndex(z=>z.id===e.id);A.push(...A.splice(H,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let n=this.page.id;this.edit(_=>{let A=_.pages.find(H=>H.id===n);A.widgets=A.widgets.filter(H=>H.id!==e.id),A.chrome&&e.kind==="weather"&&(A.chrome.showWeather=!1),A.chrome&&e.kind==="clock"&&(A.chrome.showClock=A.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,i=this.page;if(!e||!i)return a`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let r=this.canEdit,d=this.singleDashboard||!r&&this.hsUseOverview(i),c=!d,f=i.widgets.find(v=>v.kind==="building"),u=we(e),x=this.singleDashboard?{...u,items:(e.navigation?.items??[]).filter(v=>v.action.kind!=="page"||v.action.pageId===i.id)}:u,y=this.frameSize,F=this._frameScale,D=this.editing?`width:${y.width*F}px;height:${y.height*F}px;--frame-width:${y.width}px;--frame-height:${y.height}px;--frame-scale:${F}`:"";return a`<div class="root ${r?"editing":""}" style=${fe(this.hsColor)}>
      ${this.editing?a`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?a`<select aria-label="Vorschauformat" .value=${this._device} @change=${v=>this._device=v.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:m}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:m}
      ${this._error?a`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:m}
      ${r?a`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(v=>a`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:m}
      <main>
        <div class="workspace ${this.editing?r?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${D}>
          <div class="display-frame ${this.editing?this.device:""} ${c?"free-view":""}">
            ${c?this.hsFreeHeader(i):m}
            <div class="display-body nav-${x.position}">
          <div class="canvas ${c&&this.hsAutoStack(i)&&!r?"stacked":""} ${c&&r&&this._grid?"grid-on":""}" @pointerdown=${()=>{c&&r&&(this._selected="",this._inspectorTab="cards")}}>
            ${d?a`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${i} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:I(i.widgets,v=>v.id,v=>{let n=ne(v,this.device);return a`<article class=${"widget widget-"+v.kind+" "+(v.transparent?"transparent ":"")+(r&&v.id===this._selected?"selected":"")} style=${`left:calc(${n.x}% + var(--hs-gap,0px));top:calc(${n.y}% + var(--hs-gap,0px));width:calc(${n.width}% - 2 * var(--hs-gap,0px));height:calc(${n.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${v.appearance?.background??"var(--hs-panel)"} ${Math.round((v.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${v.appearance?.color??"var(--hs-fg)"};--studio-radius:${v.appearance?.radius??20}px;--studio-font:${v.appearance?.fontScale??1}`} @pointerdown=${_=>{r&&(_.stopPropagation(),this._selected=v.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(v)}
              ${r?a`<button class="drag" aria-label="Element verschieben" @pointerdown=${_=>this.begin(_,v,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${v.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${_=>this.begin(_,v,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:m}
            </article>`})}
            ${r&&!i.widgets.length?a`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:m}
          </div>
          ${this.renderNavigation(x)}
          </div>
          </div>
          </div>
        </div>
        ${r?a`<div class="side-grip" @pointerdown=${v=>this.resizeSide(v)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([v,n])=>a`<button class=${this._inspectorTab===v?"active":""} @click=${()=>this._inspectorTab=v}>${n}</button>`)}</div>${this._inspectorTab==="page"?a`<h3>Dashboard-Einstellungen</h3><label>Name<input .value=${i.title} maxlength="120" @change=${v=>this.edit(n=>{n.pages.find(_=>_.id===i.id).title=v.target.value||"Seite"})}></label>
          ${this.singleDashboard?a`
            ${s(this,i)}
            <button class="model-link" @click=${()=>{this._selected=f.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell →</button>
            ${h(this,f,this._catalog[f.planId==="site"?"main":f.planId]?.settings)}
          `:this.navigationSettings()}
          ${this.hsChooseColor()}
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${v=>this.edit(n=>n.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>a`<option value=${v} ?selected=${v===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===!0} @change=${v=>this.edit(n=>n.kiosk=v.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?a`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${L.filter(([v])=>!this.singleDashboard||["clock","weather"].includes(v)&&!i.widgets.some(n=>n.kind===v)).map(([v,n])=>a`<button @click=${()=>this.add(v)}><ha-icon icon=${"mdi:"+$[v]}></ha-icon><span>${n}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${i.widgets.map(v=>a`<button class="layer-row" @click=${()=>{this._selected=v.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+$[v.kind]}></ha-icon>${v.title}</button>`)} `:this.inspector()}</aside>`:m}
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

  `}customElements.get(t+"-dashboard-editor")||customElements.define(t+"-dashboard-editor",o);class g extends o{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(t+"-dashboard-panel")||customElements.define(t+"-dashboard-panel",g);class p extends o{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(t+"-dashboard-card")||customElements.define(t+"-dashboard-card",p)}function ke(l,a){let S=(a.angle+(l.rotation??0))*Math.PI/180,m=l.diameter/2+.1;return{x:l.x+Math.sin(S)*m,z:l.z+Math.cos(S)*m,y:l.y+l.height*a.height/100+(l.kind==="solar_thermal"?Math.cos(a.angle*Math.PI/180)*m*Math.tan((l.pitch??0)*Math.PI/180):0),port:l.id+":"+a.id}}function $e(l,a){if(!l.length)return null;let S=l.slice(1).map((I,W)=>Math.hypot(I.x-l[W].x,I.y-l[W].y,I.z-l[W].z)),m=Math.min(1,Math.max(0,Number.isFinite(a)?a:0))*S.reduce((I,W)=>I+W,0);for(let I=0;I<S.length;I++){let W=S[I];if(W>1e-9&&m<=W+1e-9){let E=l[I],M=l[I+1],B=Math.min(1,m/W);return{x:E.x+(M.x-E.x)*B,y:E.y+(M.y-E.y)*B,z:E.z+(M.z-E.z)*B,dx:(M.x-E.x)/W,dy:(M.y-E.y)/W,dz:(M.z-E.z)/W}}m-=W}return{...l[l.length-1],dx:0,dy:1,dz:0}}var Se=l=>JSON.stringify([l.plan,l.floor,l.tank,l.port]);function _e(l,a){let S={ports:[],tanks:[],rooms:[],local:[]},m=[{id:"main",building:l,site:{on:!0,x:0,y:0,rot:0}},...a.filter(I=>I.site?.on&&I.building)];for(let I of m){if(!I.building||!I.site)continue;let W=I.site,E=W.rot*Math.PI/180,M=Math.cos(E),B=Math.sin(E),N=(k,T)=>({x:k*M-T*B+W.x,z:k*B+T*M+W.y});for(let k of I.building.floors){for(let P of k.rooms??[])S.rooms.push({plan:I.id,floor:k.id,name:P.name,points:P.points.map(([R,L])=>N(R,L))});let T=new Map;for(let P of k.thermal?.tanks??[]){let R={...N(P.x,P.z),plan:I.id,floor:k.id,floorName:k.name,tank:P.id,name:P.name,kind:P.kind??"storage",diameter:P.diameter,elevation:k.elevation,y:k.elevation+P.y,ports:[]};for(let L of P.ports??[]){let $={plan:I.id,floor:k.id,tank:P.id,port:L.id},q=ke(P,L),O=q.y,C={...N(q.x,q.z),y:k.elevation+O},b={ref:$,key:Se($),point:C,role:L.role,name:L.name,tankName:P.name,floorName:k.name,height:L.height,angle:((L.angle+(P.rotation??0)-W.rot)%360+360)%360,localHeight:O};S.ports.push(b),R.ports.push(b),T.set(P.id+":"+L.id,C)}S.tanks.push(R)}for(let P of k.thermal?.pipes??[])S.local.push({role:P.role,points:P.points.map(R=>(R.port?T.get(R.port):void 0)??{...N(R.x,R.z),y:k.elevation+R.y})})}}return S}function Je(l){let a,S=pe({...l,icon:m=>a(m)});a=ue({...l,weatherNames:S.weatherNames,hsHeatCatalog:_e,hsPipeAt:$e}),ye({...l,...S,icon:a,prefix:"hs3d"})}export{Je as registerDashboard};
