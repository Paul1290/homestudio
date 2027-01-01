function Se({LitElement:a,html:i,css:h,nothing:l,weatherEntity:$,icon:_}){var E={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function w(p){let u=p.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),S=u.length?Math.min(...u):0,P=u.length?Math.max(...u):1;return{min:S,span:Math.max(1,P-S)}}function M(p){return E[p]?.[0]??"weather-cloudy-alert"}function R(p){return/sunny|partlycloudy/.test(p??"")?"sun":/rain|lightning|hail/.test(p??"")?"rain":/snow/.test(p??"")?"snow":"cloud"}class z extends a{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let u of this._unsubs)Promise.resolve().then(()=>u()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let u=this.widget?.entityId||this.hass&&$(this.hass),S=this.hass?.connection,P=u&&this.hass?.states?.[u];if(!u||!S||!P){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(P.attributes?.supported_features??0),s=u+":"+e;if(s===this._key&&S===this._conn)return;this.stopForecasts(),this._conn=S,this._key=s,this._forecasts={};let d=this._generation;for(let[g,m]of[["daily",1],["hourly",2]])e&&!(e&m)||Promise.resolve().then(()=>S.subscribeMessage(b=>{if(d===this._generation&&this.isConnected){let v=b?.forecast??b?.event?.forecast;Array.isArray(v)&&(this._forecasts={...this._forecasts,[g]:v})}},{type:"weather/subscribe_forecast",entity_id:u,forecast_type:g})).then(b=>{if(d!==this._generation||!this.isConnected)return b();this._unsubs.push(b)}).catch(()=>{})}render(){let u=this.widget??{},S=u.entityId||this.hass&&$(this.hass),P=S&&this.hass?.states?.[S],e=P?.attributes??{},s=P?.state??"",d=this.hass?.language||"de",g=e.temperature_unit??"\xB0C",m=(D,c="\xB0")=>Number.isFinite(D)?Math.round(D)+c:"\u2013",b=D=>customElements.get("ha-icon")?i`<ha-icon class=${"wx-icon "+R(D)} icon=${"mdi:"+M(D)}></ha-icon>`:i`<span class="wx-icon symbol">${_(/rain|pour|hail|lightning/.test(D)?"rain":D==="sunny"?"sun":"cloud")}</span>`,v=(D,c)=>{let y=new Date(D);return Number.isFinite(y.getTime())?y.toLocaleString(d,c):"\u2013"},I=(this._forecasts.daily??[]).slice(0,5),A=(this._forecasts.hourly??[]).slice(0,6),K=w(I),W=Number.isFinite(e.temperature);return i`<section class="wx-card">${u.showTitle!==!1?i`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:l}<div class="current">${b(s)}<div class="reading"><strong>${W?m(e.temperature):"\u2013"}</strong><span>${E[s]?.[1]??"Keine Wetterdaten"} ${W&&g!=="\xB0C"?g:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?i`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:l}${Number.isFinite(e.wind_speed)?i`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:l}</div>
 ${A.length?i`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${A.map(D=>i`<div><span>${v(D.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${b(D.condition)}<b>${m(D.temperature)}</b></div>`)}</div></div>`:l}
 ${I.length?i`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${I.map(D=>{let c=D.temperature,y=D.templow,T=Number.isFinite(c)&&Number.isFinite(y),O=Math.min(y,c),L=Math.max(y,c),G=T?Math.max(0,Math.min(100,(O-K.min)/K.span*100)):0,F=T?Math.max(0,Math.min(100-G,(L-O)/K.span*100)):0;return i`<div class="day"><span>${v(D.datetime,{weekday:"short"})}</span>${b(D.condition)}<b class="low">${m(y)}</b><div class="track">${T?i`<i style=${"left:"+G+"%;width:"+F+"%"}></i>`:l}</div><b>${m(c)}</b></div>`})}</div>`:l}</section>`}static styles=h`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",z);var C=class extends a{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return i`<div class="native-host"></div>${this._error?i`<p>${this._error}</p>`:l}`}updated(){this.card&&(this.card.hass=this.hass);let p=JSON.stringify(this.config);p!==this.key&&(this.key=p,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let p=++this.generation;this._error="";let u=this.renderRoot.querySelector(".native-host");if(u){u.replaceChildren(),this.card=void 0;try{let S=window.loadCardHelpers;if(!S)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let P=await(await S()).createCardElement(this.config);if(p!==this.generation||!this.isConnected)return;this.card=P,P.hass=this.hass,u.append(P)}catch(S){p===this.generation&&(this._error=String(S.message??S))}}}static styles=h`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",C);function N(p,u,S){return S==="desktop"||S==="tablet"||S==="phone"?S:p==="auto"?u:p??"tablet"}function B(p,u,S){return Number.isFinite(p)&&S>u?Math.max(0,Math.min(100,(p-u)/(S-u)*100)):0}function q(p){let u=JSON.parse(p);if(!u||typeof u!="object"||Array.isArray(u)||typeof u.type!="string"||!u.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(u.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return u}var x=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],k=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],H={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},f=p=>x.find(([u])=>u===p)?.[1]??p,t=()=>"w_"+Math.random().toString(36).slice(2,12),o=p=>String(p?.message??p),r=p=>p.callWS({type:"homestudio/dashboard/get"}),n=class extends a{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let p=Math.floor(this.clientHeight);p>100&&(this._height=p)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return i`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let p=this.widget,u=this.renderRoot.querySelector("homestudio-card");if(!p||!u?.setConfig)return;let S={type:"custom:homestudio-card",plan:p.planId||"main",floor:p.floorId||void 0,rooms:p.roomIds?.length?p.roomIds:void 0,roof:p.showRoof!==!1,plain:p.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...p.view,idle_return:p.view?.idle_return??300,studio_start_floor:p.view?.start_floor??null,weather:p.view?.weather!==!1,studio_weather:!0},P=JSON.stringify(S);P!==this.key&&(u.setConfig(S),this.key=P)}static styles=h`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",n),{forecastRange:w,weatherNames:E,loadLayout:r,errorText:o,resolveProfile:N,gaugePercent:B,parseCardConfig:q,widgetId:t,widgetTitle:f,widgetKinds:x,widgetIcons:H,viewFlags:k}}function se(a){let i=a.columns,h=new Set,l=[];for(let $ of a.rows){let _=Math.min(i,$.span??($.type==="chart"?i:1)),E=M=>M>=0&&M+_<=36&&M%i+_<=i&&Array.from({length:_},(R,z)=>M+z).every(R=>!h.has(R)),w=Number.isInteger($.slot)&&E($.slot)?$.slot:-1;if(w<0){for(let M=0;M<36;M++)if(E(M)){w=M;break}}if(w<0)return se({...a,rows:a.rows.map(({slot:M,...R})=>R)});for(let M=0;M<_;M++)h.add(w+M);l.push({row:$,slot:w,span:_})}return{cells:l,used:h,rows:Math.max(1,...l.map($=>Math.floor($.slot/i)+1))}}function re(a,i,h){let{cells:l}=se(a),$=l.find(C=>C.row.id===i);if(!$||!Number.isInteger(h)||h<0||h>=36)return a.rows;let _=a.columns,E=Math.min(h,Math.floor(h/_)*_+_-$.span),w=l.find(C=>C.row.id!==i&&E<C.slot+C.span&&E+$.span>C.slot),M={...$.row,slot:E},R=l.filter(C=>C.row.id!==i).map(C=>({...C.row,slot:C===w?$.slot:C.slot})),z=se({...a,rows:[M,...R]});return a.rows.map(C=>({...C,slot:z.cells.find(N=>N.row.id===C.id)?.slot??C.slot}))}function pe(a){return a`
    .info-card{display:block;box-sizing:border-box;width:max(var(--info-width),calc(24px + var(--info-cols) * 86px));max-width:100%;padding:12px;
      border:1px solid #ffffff24;border-radius:14px;background:var(--info-bg);color:var(--info-fg);
      box-shadow:0 6px 22px #0003,inset 0 1px 0 #ffffff09;backdrop-filter:blur(12px);
      font-size:var(--info-size);line-height:1.3;font-variant-numeric:tabular-nums}
    .info-card.compact{padding:9px 11px;border-radius:12px}
    .info-title{display:flex;align-items:center;gap:7px;min-width:0;font-size:.88em;line-height:1.3;margin:0 0 9px}
    .info-title strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650}
    .info-title:last-child{margin:0}
    .info-card ha-icon{color:var(--info-accent);--mdc-icon-size:18px;flex:none}
    .info-content{display:grid;grid-template-columns:repeat(var(--info-cols),minmax(0,1fr));gap:6px;align-items:stretch;min-width:0}
    .info-card .info-cell{display:flex;align-items:center;gap:7px;min-width:0;max-width:100%;box-sizing:border-box;padding:7px 8px;
      border:1px solid #ffffff0c;border-radius:9px;background:#ffffff08;color:inherit;font-family:inherit;text-align:left;
      box-shadow:none;line-height:1.25;font-size:inherit;overflow:hidden}
    .info-cell span{display:grid;gap:4px;min-width:0;flex:1}
    .info-cell small{display:block;margin:0;font-size:.72em;opacity:.78;line-height:1.25;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
    .info-cell b{display:block;font-size:clamp(12px,1.22em,24px);line-height:1.2;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .info-card .info-cell.chart{flex-wrap:wrap}
    .info-cell svg{width:100%;height:34px;color:var(--info-accent)}
    .info-card .info-cell:is(button){border-color:#ffffff28;min-height:44px;cursor:pointer}
    .info-card .info-cell:disabled{opacity:.85;cursor:default}
    .info-cell[data-icon-pos="top"]{flex-direction:column;align-items:flex-start}
    .info-card .info-cell.icon{justify-content:center;min-height:36px}
    .info-card .info-cell.icon ha-icon{--mdc-icon-size:25px}
    .info-card .info-cell[data-selected]{outline:2px solid var(--info-accent);outline-offset:-2px}
    .info-card [draggable="true"]{cursor:grab}
    .info-card .info-empty{border:1px dashed #ffffff25;border-radius:8px;min-height:32px;background:transparent;cursor:pointer;padding:3px;color:#ccd7e1}
    .info-card .info-empty:hover{border-color:var(--info-accent)}
  `}function De(a){return a.roof?.group.visible?a.roof.parts.flatMap(i=>i.group.children.filter(h=>h.isMesh&&(h.material===a.roof.solid||h.material===a.roof.glass||h.material===a.roof.live))):[]}function st(a,i){return a.roof?.parts.find(h=>i.roofKey?h.faces.includes(i.roofKey):h.floorId===i.floor)}var Pe=new WeakMap;function nt(a,i){if(!a.roof||i.floor||!a.rayAt)return null;let h=Pe.get(a);(!h||h.roof!==a.roof)&&(h={roof:a.roof,pins:new Map},Pe.set(a,h));let l=[i.id,i.x,i.y,i.z].join("|");if(h.pins.has(l))return h.pins.get(l);let $=a.rayAt(0,0),_=null,E=.85;for(let w of a.roof.parts){let M=w.group.children.find(z=>z.isMesh&&z.material===a.roof.solid);if(!M)continue;w.group.updateWorldMatrix(!0,!0);let R=w.group.position.y-w.rest;$.ray.origin.set(i.x,i.y+R+100,i.z),$.ray.direction.set(0,-1,0);for(let z of $.intersectObject(M,!1)){let C=Math.abs(z.point.y-R+.65-i.y);C<E&&(_=w,E=C)}}return h.pins.size>=96&&h.pins.clear(),h.pins.set(l,_),_}function Ee(a,i){let h=i.attachment==="roof"?st(a,i):i.attachment==="auto"?nt(a,i):null;if(h||i.attachment==="roof"){let $=!!h&&!!a.roof?.group.visible&&h.group.visible!==!1;return{visible:$,y:i.y+(h?h.group.position.y-h.rest:0),roof:!0,fade:$?Math.min(1,a.roofShown?.()??1):0}}let l=i.floor?a.floorMap.get(i.floor):null;return{visible:!i.floor||!!l?.group.visible,y:i.y+(l?.y??0),roof:!1,fade:1}}function le(a,i,h){let l=a?.viewer,$=a?.card;if(!l||!$)return null;let _=h&&l.roof?.parts.find(C=>C.group.children.includes(h.object)),E=h&&l.floors?.find(C=>C.floorMesh===h.object),w=_?.floorId??E?.floor.id??$._floorId??$._config.floor??"",M=l.floorMap.get(w),R=i??l.controls.view.target,z=_?_.group.position.y-_.rest:M?.y??0;return{scene:a.widget.planId??"main",building:$.hsPlan??"",floor:w,attachment:_?"roof":w?"floor":"world",roofKey:_?.faces[0]??"",x:Math.round(R.x*100)/100,y:Math.round((R.y-z+.65)*100)/100,z:Math.round(R.z*100)/100}}var Ce={pin:"Kompakter Pin",card:"Infokarte"},Ae={all:"In allen Ansichten",overview:"Geb\xE4ude / Grundst\xFCck",floor:"Nur Etagen / R\xE4ume",heat:"Nur W\xE4rme-Fokus",normal:"Au\xDFerhalb W\xE4rme-Fokus"},ue={value:"Sensorwert",button:"Schaltfl\xE4che",chart:"24-Stunden-Verlauf",icon:"Symbol / Text"},fe=/^mdi:[a-z0-9-]{1,80}$/,Ne=/^[a-z0-9_]+\.[a-z0-9_]+$/,Y=(a,i,h,l)=>Number.isFinite(a)?Math.max(i,Math.min(h,a)):l,ye=(a,i)=>/^#[\da-f]{6}$/i.test(a??"")?a:i,Re=/^(light|switch|fan|input_boolean)\./,Fe=(a,i)=>a==="toggle"&&Re.test(i)?"toggle":a==="scene"&&typeof i=="string"&&i.startsWith("scene.")?"scene":"more-info",Te=()=>Math.random().toString(36).slice(2,12);function de(a){return(Array.isArray(a?.infoPins)?a.infoPins:[]).slice(0,24).filter(i=>i&&typeof i.id=="string").map(i=>({id:i.id,title:String(i.title??"Info").slice(0,120),icon:fe.test(i.icon)?i.icon:"",scene:i.scene??"site",building:i.building??"",floor:i.floor??"",attachment:["world","floor","roof","auto"].includes(i.attachment)?i.attachment:"auto",roofKey:typeof i.roofKey=="string"?i.roofKey.slice(0,200):"",x:Y(i.x,-1e5,1e5,0),y:Y(i.y,-1e5,1e5,0),z:Y(i.z,-1e5,1e5,0),kind:i.kind==="pin"?"pin":"card",visibility:Object.prototype.hasOwnProperty.call(Ae,i.visibility)?i.visibility:"overview",distance:Y(i.distance,0,200,45),width:Y(i.width,120,420,210),opacity:Y(i.opacity,15,100,88),size:Y(i.size,80,140,100),columns:Y(Math.round(i.columns),1,3,1),background:ye(i.background,"#172731"),accent:ye(i.accent,"#a7e8db"),foreground:ye(i.foreground,"#edf5f7"),iconPosition:i.iconPosition==="top"?"top":"left",occlusion:i.occlusion!==!1,rows:(Array.isArray(i.rows)?i.rows:[]).slice(0,12).filter(h=>h&&typeof h.id=="string").map(h=>({id:h.id,type:Object.prototype.hasOwnProperty.call(ue,h.type)?h.type:"value",entity:Ne.test(h.entity)?h.entity:"",label:String(h.label??"").slice(0,120),icon:fe.test(h.icon)?h.icon:"",action:Fe(h.action,h.entity??""),...Number.isInteger(h.slot)?{slot:Y(h.slot,0,35,0)}:{},...Number.isInteger(h.span)?{span:Y(h.span,1,3,1)}:{},iconPosition:["left","top","none"].includes(h.iconPosition)?h.iconPosition:"inherit"}))}))}function We(a,{scene:i,building:h,floor:l,group:$,heat:_}){return a.scene!==i||a.distance===0||a.building&&h&&a.building!==h||a.floor&&l&&a.floor!==l&&!$?.has(a.floor)?!1:a.visibility==="all"||a.visibility==="overview"&&!l||a.visibility==="floor"&&!!l||a.visibility==="heat"&&_||a.visibility==="normal"&&!_}function rt(a){let i=(Array.isArray(a)?a:[]).flatMap((M,R)=>{let z=M.s??M.state,C=Number(z),N=M.lu??M.lc??M.last_updated??M.last_changed;if(z==null||z===""||!Number.isFinite(C))return[];let B=typeof N=="number"?N:Date.parse(N);return[{n:C,t:Number.isFinite(B)?B:R}]});if(i.length<2)return"";let h=1/0,l=-1/0;for(let M of i)h=Math.min(h,M.n),l=Math.max(l,M.n);let $=i[0].t,_=i.at(-1).t-$||1,E=l-h||1,w=Math.max(1,Math.ceil(i.length/72));return i.filter((M,R)=>R%w===0||R===i.length-1).map(M=>[Math.round(Y((M.t-$)/_,0,1,0)*120),l===h?17:Math.round(30-(M.n-h)/E*26)].join(",")).join(" ")}function $e(a,i,h,l){a.edit($=>{let _=$.pages.find(E=>E.id===i.id);_.chrome={..._.chrome,infoPins:de(_.chrome).map(E=>E.id===h?{...E,...l}:E)}})}function Be(a,i,h,l){let $=de(l.chrome),_=()=>h.renderRoot.querySelector("homestudio-overview"),E=x=>h.edit(k=>{let H=k.pages.find(f=>f.id===l.id);H.chrome={...H.chrome,infoPins:x}}),w=(x,k)=>$e(h,l,x.id,k),M=(x,k)=>Object.entries(x).map(([H,f])=>a`<option value=${H} ?selected=${k===H}>${f}</option>`),R=(x,k,H,f="")=>a`<label>${x}<input maxlength="120" .value=${k} placeholder=${f} @change=${t=>H(t.target.value.trim())}></label>`,z=(x,k,H,f,t,o)=>a`<label>${x}<input type="number" min=${H} max=${f} step=${t} .value=${String(k)} @change=${r=>{let n=r.target.valueAsNumber;Number.isFinite(n)?o(Y(n,H,f,k)):r.target.value=String(k)}}></label>`,C=(x,k,H,f)=>a`<label>${x}<select @change=${t=>f(t.target.value)}>${M(k,H)}</select></label>`,N=(x,k,H)=>a`<label>Entität<input list="hs-info-entities" .value=${k.entity} placeholder="sensor.pv_leistung" @change=${f=>{let t=f.target.value.trim();!t||Ne.test(t)?H({entity:t,action:Fe(k.action,t)}):f.target.value=k.entity}}></label>`,B=(x,k)=>{h._infoRow=k.id,h._infoSelected=x.id,h.requestUpdate()},q=x=>{h._infoSelected=x.id,h._infoPlacement=x.id,_()?.requestUpdate(),h.requestUpdate()};return a`<section class="studio-section prefs">
    <h3>3D-Infokarten & Pins</h3>
    <small>Sensorwerte, Bedienung und Verläufe direkt im Haus oder auf dem Grundstück platzieren. Die Einstellungen gelten auch im Live-Dashboard.</small>
    <button class="primary" data-info-add ?disabled=${$.length>=24||!_()?.viewer} @click=${()=>{let x=le(_());if(!x)return;let k=de({infoPins:[{id:Te(),title:"Infokarte",visibility:x.floor?"floor":"overview",...x}]})[0];E([...$,k]),h._infoRow="",q(k)}}>＋ Infokarte / Pin hinzufügen</button>
    <datalist id="hs-info-entities">${Object.keys(h.hass?.states??{}).sort().map(x=>a`<option value=${x}>${h.hass.states[x].attributes?.friendly_name??x}</option>`)}</datalist>
    ${$.map(x=>a`<details class="studio-section prefs info-config" ?open=${h._infoSelected===x.id} data-info-config=${x.id}>
      <summary @click=${()=>{h._infoSelected=x.id}}>${x.title||"Info"} · ${Ce[x.kind]}</summary>
      <div class="info-preview"><div class="info-preview-head"><strong>Layout-Vorschau</strong><small>Element wählen oder ziehen</small></div>
        ${Oe(a,i,x,{hass:h.hass,history:_()?.infoHistory,preview:!0,selected:h._infoRow,selectRow:k=>B(x,k),move:(k,H)=>w(x,{rows:re(x,k,H)})})}
      </div>
      ${R("Titel",x.title,k=>w(x,{title:k}))}
      ${C("Darstellung",Ce,x.kind,k=>w(x,{kind:k}))}
      ${R("Symbol (mdi:\u2026)",x.icon,k=>w(x,{icon:fe.test(k)?k:""}),"mdi:solar-power")}
      <button data-info-place @click=${()=>q(x)}>Position im 3D-Modell wählen</button>
      ${h._infoPlacement===x.id?a`<small>Auf ein Dach oder einen Etagenboden klicken. Die Karte folgt dieser Fläche.</small><button @click=${()=>{h._infoPlacement=null,_()?.requestUpdate(),h.requestUpdate()}}>Abbrechen</button>`:i}
      <small class="info-anchor-note">${x.attachment==="roof"?"Am Dach befestigt":x.attachment==="floor"?"An Etage befestigt":x.attachment==="auto"?"Automatische Zuordnung (bestehende Karte)":"Feste Grundst\xFCcksposition"}</small>
      <button @click=${()=>{let k=le(_());k&&w(x,k)}}>Kameramitte übernehmen</button>
      <div class="numbers">${z("X (m)",x.x,-1e5,1e5,.1,k=>w(x,{x:k}))}${z("H\xF6he Y (m)",x.y,-1e5,1e5,.1,k=>w(x,{y:k}))}${z("Z (m)",x.z,-1e5,1e5,.1,k=>w(x,{z:k}))}</div>
      ${C("Sichtbar",Ae,x.visibility,k=>w(x,{visibility:k}))}
      ${z("Maximaler Kameraabstand (m)",x.distance,0,200,1,k=>w(x,{distance:k}))}
      <label class="check"><input type="checkbox" .checked=${x.occlusion} @change=${k=>w(x,{occlusion:k.target.checked})}>Durch Gebäude verdecken lassen</label>
      <details><summary>Design & Anordnung</summary>
        ${z("Breite (px)",x.width,120,420,10,k=>w(x,{width:k}))}
        ${z("Deckkraft (%)",x.opacity,15,100,5,k=>w(x,{opacity:k}))}
        ${z("Schriftgr\xF6\xDFe (%)",x.size,80,140,5,k=>w(x,{size:k}))}
        ${z("Spalten",x.columns,1,3,1,k=>w(x,{columns:k,rows:x.rows.map(({slot:H,...f})=>f)}))}
        ${C("Symbole",{left:"Links",top:"Oben"},x.iconPosition,k=>w(x,{iconPosition:k}))}
        ${[["background","Hintergrund"],["accent","Akzent"],["foreground","Schrift"]].map(([k,H])=>a`<label>${H}<input type="color" .value=${x[k]} @change=${f=>w(x,{[k]:f.target.value})}></label>`)}
      </details>
      <h4>Inhalte</h4>
      ${x.rows.map((k,H)=>{let f=r=>w(x,{rows:x.rows.map(n=>n.id===k.id?{...n,...r}:n)}),t=se(x).cells.find(r=>r.row.id===k.id),o=r=>{let n=se(x).cells.find(p=>p.row.id===x.rows[H+r]?.id);n&&w(x,{rows:re(x,k.id,n.slot)})};return a`<details class="dock-item" ?open=${h._infoRow===k.id} data-info-row=${k.id}><summary @click=${()=>B(x,k)}>${k.label||k.entity||ue[k.type]}</summary>
          ${C("Typ",ue,k.type,r=>f({type:r}))}
          ${k.type==="icon"?i:N(x,k,f)}
          ${R("Beschriftung",k.label,r=>f({label:r}))}
          ${R("Symbol",k.icon,r=>f({icon:fe.test(r)?r:""}),"mdi:flash")}
          ${C("Symbolposition",{inherit:"Wie Karte",left:"Links",top:"Oben",none:"Ausblenden"},k.iconPosition,r=>f({iconPosition:r}))}
          ${z("Breite (Spalten)",t?.span??1,1,x.columns,1,r=>f({span:r}))}
          <div class="numbers">${z("Zeile",Math.floor((t?.slot??0)/x.columns)+1,1,Math.floor(36/x.columns),1,r=>w(x,{rows:re(x,k.id,(Math.round(r)-1)*x.columns+(t?.slot??0)%x.columns)}))}
          ${z("Spalte",(t?.slot??0)%x.columns+1,1,x.columns,1,r=>w(x,{rows:re(x,k.id,Math.floor((t?.slot??0)/x.columns)*x.columns+Math.round(r)-1)}))}</div>
          ${k.type==="button"?C("Aktion",{"more-info":"Details \xF6ffnen",...Re.test(k.entity)?{toggle:"Ein / Aus"}:{},...k.entity.startsWith("scene.")?{scene:"Szene starten"}:{}},k.action,r=>f({action:r})):i}
          <div class="button-order"><button ?disabled=${H===0} @click=${()=>o(-1)}>↑</button><button ?disabled=${H===x.rows.length-1} @click=${()=>o(1)}>↓</button><button @click=${()=>w(x,{rows:x.rows.filter(r=>r.id!==k.id)})}>Entfernen</button></div>
        </details>`})}
      <select aria-label="Inhalt hinzufügen" ?disabled=${x.rows.length>=12} @change=${k=>{if(k.target.value){let H={id:Te(),type:k.target.value,entity:"",label:"",icon:"",action:"more-info"};h._infoRow=H.id,w(x,{rows:[...x.rows,H]})}k.target.value=""}}>
        <option value="">＋ Inhalt hinzufügen</option>${M(ue,"")}
      </select>
      <button @click=${()=>E($.filter(k=>k.id!==x.id))}>Infokarte entfernen</button>
    </details>`)}
  </section>`}function Oe(a,i,h,{hass:l,history:$,preview:_=!1,selected:E,selectRow:w,move:M,disabled:R,action:z}){let C=f=>f?a`<ha-icon icon=${f}></ha-icon>`:i,{cells:N,used:B,rows:q}=se(h),x=h.columns,k=(f,t=1)=>`grid-column:${f%x+1}/span ${t};grid-row:${Math.floor(f/x)+1}`,H=(f,t)=>{f.preventDefault();let o=f.dataTransfer?.getData("text/plain");o&&M?.(o,t)};return a`<article class="info-card ${_?"info-preview-card":"info-pin"} ${h.kind==="pin"?"compact":"card"}" data-info-id=${h.id} ?hidden=${!_}
    style=${`--info-bg:${h.background}${Math.round(h.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${h.accent};--info-fg:${h.foreground};--info-width:${h.width}px;--info-size:${14*h.size/100}px;--info-cols:${x}`}>
    ${h.title||h.icon?a`<div class="info-title">${C(h.icon)}<strong>${h.title}</strong></div>`:i}
    <div class="info-content">${N.map(({row:f,slot:t,span:o})=>{let r=l?.states?.[f.entity],n=f.label||r?.attributes?.friendly_name||f.entity||(f.type==="icon"?"":"Entit\xE4t w\xE4hlen"),p=r&&r.state!=="unavailable"&&r.state!=="unknown"?[r.state,r.attributes?.unit_of_measurement].filter(Boolean).join(" "):"\u2014",u=f.iconPosition==="inherit"?h.iconPosition:f.iconPosition,S=f.type==="chart"?rt($?.[f.entity]):"",P=a`${u!=="none"?C(f.icon):i}
        ${f.type==="icon"?n?a`<span><small title=${n}>${n}</small></span>`:i:a`<span><small title=${n}>${n}</small><b title=${p}>${p}</b></span>`}
        ${f.type==="chart"?S?a`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${S} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:a`<small>Keine Verlaufsdaten</small>`:i}`;return!_&&f.type==="button"?a`<button class="info-cell" style=${k(t,o)} data-icon-pos=${u} ?disabled=${R||!f.entity} aria-label=${n} @click=${()=>z?.(f)}>${P}</button>`:a`<div class="info-cell ${f.type}" style=${k(t,o)} data-icon-pos=${u} data-row-id=${f.id}
        ?data-selected=${_&&E===f.id} draggable=${_?"true":"false"}
        role=${_?"button":"presentation"} tabindex=${_?"0":"-1"} @click=${()=>_&&w?.(f)}
        @keydown=${e=>{_&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),w?.(f))}}
        @dragstart=${e=>{_&&e.dataTransfer?.setData("text/plain",f.id)}}
        @dragover=${e=>{_&&e.preventDefault()}} @drop=${e=>_&&H(e,t)}>${P}</div>`})}
    ${_?Array.from({length:Math.min(36,(q+1)*x)},(f,t)=>B.has(t)?i:a`<button type="button" class="info-empty" style=${k(t)} aria-label=${"Position "+(t+1)} @click=${()=>E&&M?.(E,t)} @dragover=${o=>o.preventDefault()} @drop=${o=>H(o,t)}>+</button>`):i}
    </div>
  </article>`}function qe(a,i,h,l){return l.map($=>Oe(a,i,$,{hass:h.hass,history:h.infoHistory,disabled:h.hostPanel.canEdit||h.effective.view?.view_only===!0,action:_=>h.hostPanel.runAction({kind:_.action,entityId:_.entity})}))}async function He(a,i){let h=[...new Set(i.flatMap(_=>_.rows.filter(E=>E.type==="chart"&&E.entity).map(E=>E.entity)))].sort().slice(0,48),l=h.join("|"),$=Date.now();if(!(a.infoHistoryKey===l&&$-(a.infoHistoryTime??0)<3e5)&&!globalThis.document?.hidden){if(a.infoHistoryKey=l,a.infoHistoryTime=$,!h.length){a.infoHistory={};return}try{let _=await a.hass.callWS({type:"history/history_during_period",start_time:new Date($-864e5).toISOString(),entity_ids:h,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});a.isConnected&&a.infoHistoryKey===l&&(a.infoHistory=_??{},a.requestUpdate())}catch{a.isConnected&&a.infoHistoryKey===l&&(a.infoHistory={},a.requestUpdate())}}}var ee={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},_e={...ee,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},ge=a=>({action:a,icon:a,label:ee[a],visible:!0,showLabel:!1}),me={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],wallTransparency:[0,100,55],roofTransparency:[0,100,6],pathOpacity:[0,100,92],floorPinDistance:[2,120,36],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,120,8],thermalCardDistance:[0,120,16],thermalPipeDistance:[0,120,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function be(a={},i=[]){let h=_=>i.some(E=>E.kind===_),l={sidebarMode:"context",showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:h("clock"),showDate:h("clock"),showWeather:h("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...a};for(let[_,[E,w,M]]of Object.entries(me))l[_]=Number.isFinite(a[_])?Math.min(w,Math.max(E,a[_])):M;["context","overview"].includes(l.sidebarMode)||(l.sidebarMode="context");let $=(_,E)=>Array.isArray(_)?_.filter(w=>w&&Object.prototype.hasOwnProperty.call(ee,w.action)).slice(0,12).map(w=>({...ge(w.action),...w,icon:Object.prototype.hasOwnProperty.call(_e,w.icon)?w.icon:w.action})):E.map(ge);return l.buttons=$(a.buttons,["reset","roof","furniture","heat","settings"]),l.cameraButtons=$(a.cameraButtons,["plus","minus","top","fit"]),l}function Le(a,i,h){let l=i.x-a.x,$=i.z-a.z,_=Math.cos(a.angle),E=Math.sin(a.angle),w=Math.max(0,Math.abs(l*_+$*E)-a.halfX),M=Math.max(0,Math.abs($*_-l*E)-a.halfZ),R=Math.max(0,h-i.y,i.y-h-a.height);return Math.hypot(w,M,R)}function Ke(a,i,h,l,$){let _=[],E=(w,M)=>w.x-w.width/2<M.x+M.width/2+5&&w.x+w.width/2>M.x-M.width/2-5&&w.y-w.h<M.y+5&&w.y>M.y-M.h-5;for(let w of a.slice().sort((M,R)=>M.y-R.y)){let M=w.height||28,R=w.width||100,z=i-w.right>=w.left?"right":"left",C=[z,z==="left"?"right":"left"],N;for(let B of[0,-12,12,-24,24,-36,36]){for(let q of C){let x=Math.min(i-R/2-8,Math.max(R/2+8,q==="right"?w.right+R/2+10:w.left-R/2-10)),k=Math.min(l,Math.max(h+M,w.y+M/2+B)),H={...w,x,y:k,h:M,width:R,side:q};if(!($&&x+R/2>$.left-4&&x-R/2<$.right+4&&k>$.top-5&&k-M<$.bottom+5)&&!_.some(f=>E(H,f))){N=H;break}}if(N)break}N&&_.push(N)}return _}var ce=a=>a.trim().normalize("NFC").toLocaleLowerCase("de"),lt=/\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;function je(a){let i=new Set(a.map(l=>ce(l.display_level?.trim()||l.name))),h=new Map;for(let l of[...a].sort(($,_)=>$.elevation-_.elevation)){let $=l.name.trim()||"Etage",_=$.replace(lt,"").trim(),E=l.display_level?.trim()||(_!==$&&i.has(ce(_))?_:$),w=ce(E),M=h.get(w);M?(M.floors.push(l),ce($)===w&&ce(M.primary.name)!==w&&(M.primary=l,M.name=E)):h.set(w,{name:E,primary:l,floors:[l]})}return[...h.values()]}function Ge(a,i,h){if(!i||i==="main")return a.id;let l=i+":"+a.id,$=a.rooms[0];return h.find(_=>_.id===l||$&&_.rooms.some(E=>E.id===i+":"+$.id))?.id??l}function Ve({LitElement:a,html:i,css:h,nothing:l,indexBuilding:$,weatherEntity:_,weatherNames:E,hsHeatCatalog:w,hsPipeAt:M}){if(customElements.get("homestudio-overview"))return;let R={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",sensor:"M12 3v10a4 4 0 1 1-4 4c0-1.7.8-2.9 2-3.6V3a1 1 0 1 1 2 0z",switch:"M4 8h16v8H4zM9 8v8",cover:"M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",media:"M3 5h18v13H3zM9 21h6",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},z=f=>i`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${R[f]}></path>
    </svg>`,C=f=>String(f??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),N=(f,t)=>{let o=t&&f?.states?.[t];if(!o)return"";try{if(f.formatEntityState)return f.formatEntityState(o)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[o.state]??[o.state,o.attributes?.unit_of_measurement].filter(Boolean).join(" ")},B=(f,t)=>{let o=1/0,r=-1/0,n=1/0,p=-1/0;for(let e of f.rooms)for(let[s,d]of e.points)o=Math.min(o,s),r=Math.max(r,s),n=Math.min(n,d),p=Math.max(p,d);if(!Number.isFinite(o))return null;let u=(o+r)/2,S=(n+p)/2,P=(t?.rot??0)*Math.PI/180;return{x:u*Math.cos(P)-S*Math.sin(P)+(t?.x??0),z:u*Math.sin(P)+S*Math.cos(P)+(t?.y??0),y:f.elevation+f.height+1,halfX:(r-o)/2,halfZ:(p-n)/2,angle:P,elevation:f.elevation,height:f.height}};function q(f,t,o){let r=t.filter(u=>u&&Number.isFinite(u.x)&&Number.isFinite(u.z));if(!r.length)return[];let n=u=>M(r,u),p=f.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[f.role]||"Leitung";return[{...o,...n(.5),name:p,entity:f.entity},...(f.attachments??[]).map(u=>({...o,...n(Number.isFinite(u.position)?u.position:.5),entity:u.entity,name:u.name||u.kind||"Sensor",where:[p,o.where].join(" \xB7 ")}))]}function x(f,t){if(!f?.data.building)return[];let{data:o,watch:r}=f,n=r.all(o),p=[],u=f.roomsLocked||!!f._config.floor,S=f.isSite&&!u,P=S?o.plans.filter(e=>e.id==="main"||e.site?.on):[o.plans.find(e=>e.id===o.planId)??{id:o.planId}];for(let e of P){let s=S?n.get(e.id):f.hsShownPlan();if(!s)continue;let d=s.floors.filter(y=>(!f._config.floor||y.id===f._config.floor)&&y.rooms.some(T=>f.allowed(T.id)&&T.points.length>=3));if(!d.length)continue;let g=S?e.id:null,m=f.isSite&&u?"Grundst\xFCck":e.name||"Mein Zuhause",b={planId:g,planName:m},v=$(t,{...s,floors:d}).filter(y=>!f.roomsLocked||y.roomId&&f.allowed(y.roomId)),I=v.filter(y=>y.kind==="room"),A=je(d),K=new Map(A.flatMap(y=>y.floors.map(T=>[T.id,y.name]))),W=new Map(I.map(y=>[y.roomId,y.name])),D=y=>y===1?"1 Raum":y+" R\xE4ume",c=d.find(y=>y.elevation>=0)??d[0];p.push({...b,kind:"building",name:m,where:(A.length===1?"1 Etage":A.length+" Etagen")+" \xB7 "+D(I.length),anchor:B(d.reduce((y,T)=>y.elevation+y.height>T.elevation+T.height?y:T,c),e.id==="main"?null:e.site)});for(let y of A){let T=y.floors.map(F=>F.id),O=Math.min(...y.floors.map(F=>F.elevation)),L=Math.max(...y.floors.map(F=>F.elevation+F.height))-O,G={...y.primary,elevation:O,height:L,rooms:y.floors.flatMap(F=>F.rooms)};p.push({...b,kind:"floor",floorId:y.primary.id,floorIds:T,name:y.name,anchor:B(G,e.id==="main"?null:e.site),where:m+" \xB7 "+D(I.filter(F=>T.includes(F.floorId)).length)})}for(let y of d){let T=[m,K.get(y.id)].filter(Boolean).join(" \xB7 "),O=y.id;if(f.roomsLocked)continue;let L={...b,floorId:O,kind:"heat",where:T};for(let F of y.rooms){let Z=I.find(j=>j.floorId===O&&j.roomId===F.id);if(!Z||F.heating?.mode==="off")continue;let X=F.heating,V=new Set([X?.entity,...X?.circuitEntities??[],s.settings?.homestudio_heating?.entities?.[F.id]]);for(let j of V){if(!j||j==="none"||!t.states[j])continue;let J=v.find(U=>U.entity===j&&U.floorId===O);if(J){J.heating=!0;continue}p.push({...L,x:Z.x,z:Z.z,y:.1,entity:j,name:t.states[j].attributes?.friendly_name||j,where:T+" \xB7 "+F.name})}}let G=new Map(w({floors:[y]},[]).ports.map(F=>[F.ref.tank+":"+F.ref.port,{...F.point,y:F.localHeight}]));for(let F of y.thermal?.tanks??[])p.push({...L,name:F.name||"Speicher",x:F.x,z:F.z,y:(F.y??0)+(F.height??1.6)/2,entity:F.top||F.middle||F.bottom,refs:[...new Set([F.top,F.middle,F.bottom,F.infoCard?.supply,F.infoCard?.return,F.infoCard?.status,F.infoCard?.rate,F.infoCard?.extra,...(F.heaters??[]).map(Z=>Z.entity)].filter(Boolean))]});for(let F of y.thermal?.pipes??[])p.push(...q(F,(F.points??[]).map(Z=>G.get(Z.port)??Z),L))}for(let y of v)p.push({...b,...y,roomName:W.get(y.roomId),levelName:K.get(y.floorId),where:[m,K.get(y.floorId),y.kind==="device"?W.get(y.roomId):null].filter(Boolean).join(" \xB7 ")})}if(S)for(let e of r.site(o)?.siteThermalPipes??[])p.push(...q(e,e.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return p}let k={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"};class H extends a{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(o=>o.isContentEditable||["textarea","select","input"].includes(o.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let o=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==o&&(this.pageKey=o,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let o=t.detail;if(o!==this.card||!o._config?.studio_overview)return;this.tapCard!==o&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=o,o.addEventListener("room-tap",this.tapRoom,!0));let r=[o,o.data.building,o.data.plans,o.watch.others,o._config.floor,o._config.rooms,this.hass?.entities];if((!this.modelKey||r.some((u,S)=>u!==this.modelKey[S]))&&(this.modelKey=r,this.targets=x(o,this.hass),this.selection&&(this.selection=this.targets.find(u=>u.planId===this.selection.planId&&u.kind===this.selection.kind&&u.floorId===this.selection.floorId&&u.roomId===this.selection.roomId&&u.name===this.selection.name&&u.entity===this.selection.entity)??null),o.hsPlan&&!this.targets.some(u=>u.planId===o.hsPlan))){o.returnHome();return}let n=o.currentFloor(),p=JSON.stringify([o.hsPlan,n,o._roomId]);if(p!==this.scope){this.scope=p;let u=this.selection;if(o._roomId){let S=this.targets.find(P=>P.kind==="room"&&this.sceneRoom(P)===o._roomId&&(!n||this.sceneFloor(P)===n));S&&S!==u&&this.selectTarget(S)}else if(u&&(u.planId??null)!==(o.hsPlan??null)||u?.kind==="room"||u?.floorId&&!this.matchesLevel(u,n)||o._floorId&&(!u||u.kind==="building")){let S=o._floorId&&this.targets.find(P=>P.kind==="floor"&&(!o.hsPlan||P.planId===o.hsPlan)&&this.matchesLevel(P,n));this.selectTarget(S??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let o=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!o){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===o)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=o,o.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let r=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(r){let p=()=>this.toggleAttribute("has-alerts",r.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(p),this.alertObserver.observe(r,{attributeFilter:["class"]}),p()}let n=0;this.frameObserver=new ResizeObserver(([p])=>{if(this.positionBars(),this.layoutPins(),!p.target.classList.contains("stage"))return;let{width:u,height:S}=p.contentRect;if(!u||!S)return;let P=u/S;n&&Math.abs(P/n-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===o&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&o.fit(0,!0)},160)),n=P}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&o.fit(0,!0),o.placeGround(),o.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let o=this.renderRoot.querySelector(".result[aria-current]");o?.offsetWidth&&o.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let o=this.renderRoot.querySelector(".crumbs");o&&(o.scrollLeft=o.scrollWidth)}this.viewer?.setStudioOpacity((100-this.labelSettings.wallTransparency)/100,(100-this.labelSettings.roofTransparency)/100),this.positionBars(),this.layoutPins(),He(this,this.infoItems??[])}grip(t){return this.moving?i`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:l}barArea(){let t=this.renderRoot.querySelector(".hud"),o=t.getBoundingClientRect(),r=o.width/t.offsetWidth||1,n=this.hasAttribute("has-alerts")?48:6;return{scale:r,x:o.left+6*r,y:o.top+n*r,w:o.width-12*r,h:o.height-(n+6)*r}}placeBar(t,o,r){let n=t.getBoundingClientRect(),p=+(t.dataset.dx||0),u=+(t.dataset.dy||0),S=r.x+Math.max(0,r.w-n.width)*o.x/100,P=r.y+Math.max(0,r.h-n.height)*o.y/100;t.dataset.dx=String(p+(S-n.left)/r.scale),t.dataset.dy=String(u+(P-n.top)/r.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let o=this.barArea();for(let r of["identity","context","camera","crumbs","dock"]){let n=this.renderRoot.querySelector("."+r);!n||this.drag?.el===n||(t?.[r]&&n.offsetWidth?this.placeBar(n,t[r],o):n.dataset.dx&&(n.style.translate="",delete n.dataset.dx,delete n.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let o=t.currentTarget,r=o.parentElement,n=r.getBoundingClientRect();o.setPointerCapture(t.pointerId),this.drag={el:r,key:o.dataset.grip,id:t.pointerId,x:t.clientX-n.left,y:t.clientY-n.top}}moveBar(t){let o=this.drag;if(!o||o.id!==t.pointerId)return;let r=this.barArea(),n=o.el.getBoundingClientRect(),p=(u,S)=>Math.round(Math.max(0,Math.min(100,100*u/Math.max(1,S)))*100)/100;o.pos={x:p(t.clientX-o.x-r.x,r.w-n.width),y:p(t.clientY-o.y-r.y,r.h-n.height)},this.placeBar(o.el,o.pos,r)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let o=this.drag;!o||t.pointerId!==o.id||(this.drag=null,!(!o.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(r=>{let n=r.pages.find(p=>p.id===this.pageData.id);n.chrome??={},n.chrome.positions={...n.chrome.positions,[o.key]:o.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t){this.pinBounds=null;return}let o=this.renderRoot.querySelector(".rack"),r=this.renderRoot.querySelector(".dock"),n=o.offsetTop,p=Array.from(t.children,u=>({button:u,width:u.offsetWidth,height:u.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:p,info:Array.from(this.renderRoot.querySelectorAll(".info-pin"),u=>({el:u,w:u.offsetWidth,h:u.offsetHeight})),top:n,bottom:n+o.offsetHeight,dock:r?.offsetWidth?{left:r.offsetLeft,right:r.offsetLeft+r.offsetWidth,top:r.offsetTop,bottom:r.offsetTop+r.offsetHeight}:null},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds)return;let{width:o,height:r,buttons:n,info:p,top:u,bottom:S,dock:P}=this.pinBounds;if(!o||!r)return;let e=t.controls.view.target.clone(),s=t.camera.position,d=(D,c,y)=>{let T=e.set(D,c,y).project(t.camera);return{x:(T.x+1)*o/2,y:(1-T.y)*r/2,z:T.z}},g=[];for(let[D,c]of n.entries()){let y=this.anchors[D],T=y?.anchor;if(y?.kind!=="floor"||!T)continue;let O=t.floorMap.get(this.sceneFloor(y));if(!O?.group.visible)continue;let L=T.elevation+O.y,G=Le(T,s,L);if(G>this.labelSettings.floorPinDistance)continue;let F=d(T.x,L+T.height*.55,T.z);if(F.z<-1||F.z>1)continue;let Z=Math.cos(T.angle),X=Math.sin(T.angle),V=[];for(let U of[-T.halfX,T.halfX])for(let Me of[-T.halfZ,T.halfZ])V.push(d(T.x+U*Z-Me*X,L+T.height*.55,T.z+U*X+Me*Z));let j=Math.min(...V.map(U=>U.x)),J=Math.max(...V.map(U=>U.x));J<0||j>o||F.y<-80||F.y>r+80||g.push({...c,index:D,item:y,distance:G,left:j,right:J,y:F.y})}let m=g.slice().sort((D,c)=>D.distance-c.distance)[0],b=m?.item.planId,v=m&&(!this.wholeSite||t.controls.view.radius<=this.labelSettings.floorPinDistance)?g.filter(D=>D.item.planId===b):[],I=new Map;if(v.length)for(let D of Ke(v,o,u+8,S-8,P))I.set(D.index,D);let A=[...I.values()].map(D=>({x:D.x,y:D.y,w:D.width,h:D.h})),K=t.labelRoofMeshes();for(let[D,{button:c,width:y,height:T}]of n.entries()){let O=this.anchors[D],L=O?.anchor,G=I.get(D);if(O?.kind==="floor"){if(c.hidden=!G,G){c.dataset.side=G.side;let U="translate("+Math.round(G.x)+"px,"+Math.round(G.y)+"px) translate(-50%,-100%)";c.style.transform!==U&&(c.style.transform=U)}continue}if(!L||O.kind==="building"&&I.size&&O.planId===b){c.hidden=!0;continue}let F=e.set(L.x,L.y,L.z);O.focus||t.raiseBuildingLabel(F,K);let Z=!O.focus&&t.buildingBlocked(F,K),X=F.project(t.camera),V=(X.x+1)*o/2,j=(1-X.y)*r/2,J=Z||X.z>1||X.z<-1||V<y/2||V>o-y/2||j<u+46||j>S-26||P&&V+y/2>P.left-4&&V-y/2<P.right+4&&j+26>P.top&&j-46<P.bottom||A.some(U=>Math.abs(V-U.x)<(y+U.w)/2+8&&Math.abs(j-U.y)<Math.max(T,U.h)+4);if(c.hidden!==J&&(c.hidden=J),!J){A.push({x:V,y:j,w:y,h:T});let U="translate("+Math.round(V)+"px,"+Math.round(j)+"px) translate(-50%,-100%)";c.style.transform!==U&&(c.style.transform=U)}}let W={scene:this.widget.planId??"main",building:this.card?.hsPlan,floor:this.card?._floorId??this.card?._config?.floor,group:t.floorGroup,heat:t.thermalMode==="focus"};for(let[D,c]of p.entries()){let y=this.infoItems?.[D],{el:T,w:O,h:L}=c,G=!!y&&We(y,W),F=y?Ee(t,y):null;if(F?.visible||(G=!1),G){let Z=e.set(y.x,F.y,y.z);G=Z.distanceTo(s)<=y.distance&&(!y.occlusion||!t.buildingBlocked(Z,K));let X=Z.project(t.camera),V=(X.x+1)*o/2,j=(1-X.y)*r/2;G=G&&X.z>=-1&&X.z<=1&&V>=O/2&&V<=o-O/2&&j-L>=u&&j<=S&&(!P||V+O/2<P.left||V-O/2>P.right||j<P.top||j-L>P.bottom)&&!A.some(J=>Math.abs(V-J.x)<(O+J.w)/2+6&&j>J.y-J.h-6&&j-L<J.y+6),G&&(T.style.transform=`translate(${Math.round(V)}px,${Math.round(j)}px) translate(-50%,-100%)`,A.push({x:V,y:j,w:O,h:L}))}T.hidden=!G,G&&(T.style.opacity=String(F.fade))}};placeInfo(t){let o=this.hostPanel,r=o._infoPlacement,n=this.viewer;if(!o.canEdit||!r||!n)return;let p=n.renderer.domElement.getBoundingClientRect(),u=n.rayAt(t.clientX-p.left,t.clientY-p.top),S=[...De(n),...n.floors.filter(d=>d.group.visible&&d.to>.99).map(d=>d.floorMesh)],P=u.intersectObjects(S,!1)[0],e=P?.point;if(!e){let d=n.controls.view.target.y,g=u.ray.direction,m=(d-u.ray.origin.y)/g.y;if(!Number.isFinite(m)||m<=0)return;e=u.ray.at(m,n.controls.view.target.clone())}let s=le(this,e,P);s&&($e(o,this.pageData,r,s),o._infoPlacement=null,o.requestUpdate(),this.requestUpdate())}restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let o=t.detail;if(!o?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===o.roomId)return;let r=this.targets.find(n=>n.kind==="room"&&this.sceneRoom(n)===o.roomId&&(!o.floorId||this.sceneFloor(n)===o.floorId));r&&(t.stopPropagation(),this.go(r))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let o=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(r=>r.id===t.floorId);return o?Ge(o,t.planId,this.card.hsShownPlan()?.floors??[]):t.planId+":"+t.floorId}matchesLevel(t,o){return(t.floorIds??[t.floorId]).some(r=>this.sceneFloor({...t,floorId:r})===o)}levelForItem(t){return t&&this.targets.find(o=>o.kind==="floor"&&o.planId===t.planId&&o.floorIds.includes(t.floorId))}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let o=this.card.data.plans.find(n=>n.id===t.planId)?.site,r=(o?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(r)-t.z*Math.sin(r)+(o?.x??0),z:t.x*Math.sin(r)+t.z*Math.cos(r)+(o?.y??0)}}focusBuilding(t,o){let r=o.planId==="main"?"":o.planId+":",n=b=>r?b.startsWith(r):!b.includes(":"),p=t.controls.view.target.clone(),u=p.clone(),S=1/0,P=1/0,e=1/0,s=-1/0,d=-1/0,g=-1/0,m=this.sceneFloor(o);for(let b of t.floors)if(!m||b.floor.id===m){for(let v of b.floor.rooms)if(n(v.id))for(let[I,A]of v.points)S=Math.min(S,I),P=Math.min(P,A),s=Math.max(s,I),d=Math.max(d,A),e=Math.min(e,b.floor.elevation+b.ty),g=Math.max(g,b.floor.elevation+b.ty+b.floor.height)}if(!Number.isFinite(S))return t.fit(650,!0);p.set((S+s)/2,e+(g-e)*.45,(P+d)/2),u.set(s-S,g-e,d-P),t.controls.flyTo({target:p,radius:Math.max(4,t.distanceFor(u)*1.12)},650,!0),t.invalidate()}selectTarget(t){this.selection=t??null,t&&(this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="")}async go(t){if(!t||!this.card)return;let o=this.card,r=this.levelForItem(t);t.kind==="room"&&!o.roomsLocked&&!o._config.floor&&((o.hsPlan??null)!==(t.planId??null)||!o._floorId||!(r?this.matchesLevel(r,o._floorId):o._floorId===this.sceneFloor(t)))&&(t=r??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let n=this.card,p=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),n.touch(),n.hsPlan=t.planId??null;let u=this.sceneFloor(t),S=this.sceneRoom(t),P=this.scenePoint(t);n._floorId=u??n._config.floor??null,n._roomId=t.kind==="room"?S:null,n.roomApplied=!0,n.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await n.updateComplete;let e=n.view3d();await e?.updateComplete;for(let s=0;s<65&&this.isConnected&&this.seq===p;s++){let d=e?.viewer;if(d&&(!u||d.floorMap.has(u))){if(t.world){let g=d.controls.view.target.clone().set(t.x,t.y,t.z);d.controls.flyTo({target:g,radius:10,phi:.58},650),d.invalidate()}else if(t.kind==="device"||t.kind==="heat")d.focus(u,P.x,P.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let g=d.floorMap.get(u)?.floor.rooms.find(W=>W.id===S),m=g?Math.max(...g.points.map(([W,D])=>Math.hypot(W-P.x,D-P.z))):3,b=r?.anchor,v=d.controls.view.target.clone(),I=b?d.distanceFor(v.set(b.halfX*2,b.height,b.halfZ*2))*1.07:d.controls.view.radius,A=1/Math.min(1,Math.max(.5,d.camera.aspect||1)),K=v.set(P.x,d.floorMap.get(u).floor.elevation+d.floorMap.get(u).ty+.35,P.z);d.controls.flyTo({target:K,radius:Math.max(4.6*A,m*2.1*A,I*.8)},650),d.invalidate()}else if(t.kind==="floor"&&t.anchor){let g=t.anchor,m=d.floorMap.get(u),b=d.controls.view.target.clone().set(g.x,g.elevation+m.ty+g.height*.3,g.z),v=b.clone().set(g.halfX*2,g.height,g.halfZ*2),I=d.controls.view.phi;d.controls.flyTo({target:b,radius:Math.max(4,d.distanceFor(v)*1.07),phi:Math.min(.68,Math.max(.45,I))},650,!0),d.invalidate()}else n.isSite&&t.planId&&t.kind==="building"?this.focusBuilding(d,t):d.fit(650,!0);return}await new Promise(g=>setTimeout(g,80))}this.seq===p&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let o=this.viewer;if(!o)return;this.card.touch();let r=o.controls.view;if(t==="fit"){o.fit(550,!0);return}t==="top"?o.controls.flyTo({phi:r.phi<.2?.88:.06},450,!0):o.controls.flyTo({radius:Math.min(o.controls.maxRadius,Math.max(1,r.radius*(t==="plus"?.75:1.33)))},300,!0),o.invalidate()}button(t,o,r){return i`<button
        class="tool"
        aria-label=${o}
        title=${o}
        @click=${r}
      >
        ${z(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(u=>u.kind==="weather"),o=this.hass?.states?.[t?.entityId||_(this.hass)],r=o?.attributes?.temperature,n=o?.state,p=/rain|pour|hail|lightning/.test(n)?"rain":n==="sunny"?"sun":"cloud";return i`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${z(p)}<b
          >${Number.isFinite(r)?Math.round(r)+(o.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${E[n]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,o=this.targets.filter(n=>!t||n.planId===t),r=C(this.query).trim().split(/\s+/).filter(Boolean);return r.length?this.targets.filter(n=>{let p=n.refs??[n.entity],u=C([n.name,...p,...p.map(S=>this.hass?.states?.[S]?.attributes?.friendly_name),n.where,n.kind==="room"?"R\xE4ume":n.kind==="floor"?"Etage":k[n.kind]].join(" "));return r.every(S=>u.includes(S))}).sort((n,p)=>Number(C(p.name).startsWith(r[0]))-Number(C(n.name).startsWith(r[0]))):this.group==="building"?this.targets.filter(n=>n.kind==="building"):this.group==="heat"?this.targets.filter(n=>n.kind==="heat"||n.kind==="device"&&(n.heating||/^(climate|water_heater|valve)\./.test(n.entity)||this.hass?.states?.[n.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(n.entity+" "+n.name))):o.filter(n=>n.kind===this.group)}deviceSections(t){let o=new Map;for(let n of t){let p=n.roomName||"Ohne Raum",u=JSON.stringify([n.planId,n.levelName,n.roomId]);o.has(u)||o.set(u,{heading:p,where:[n.planName,n.levelName].filter(Boolean).join(" \xB7 "),items:[]}),o.get(u).items.push(n)}let r=[...o.values()].sort((n,p)=>n.where.localeCompare(p.where,"de")||n.heading.localeCompare(p.heading,"de"));return i`${r.map((n,p)=>i`<details class="device-section" ?open=${p===0||r.length<=4||n.items.some(u=>u===this.selection||this.card?._roomId===this.sceneRoom(u))}>
        <summary>${z("room")}<span><b>${n.heading}</b><small>${n.where}</small></span><em>${n.items.length}</em>${z("next")}</summary>
        <div class="device-list">${n.items.slice().sort((u,S)=>u.name.localeCompare(S.name,"de")).map(u=>this.row(u,!0))}</div>
      </details>`)}`}deviceIcon(t){let o=t.entity?.split(".")[0];return{sensor:"sensor",binary_sensor:"sensor",climate:"heat",water_heater:"heat",switch:"switch",input_boolean:"switch",cover:"cover",media_player:"media"}[o]??"device"}row(t,o=!1){let r=N(this.hass,t.entity);return i`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":l}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${z(t.kind==="device"?this.deviceIcon(t):t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!o||t.kind==="building"?i`<small>${t.where}</small>`:l}
        </span>
        ${r?i`<span class="value">${r}</span>`:o?l:z("next")}
      </button>`}buildingNavigation(t){let o=this.activePlan,r=!!o&&(!this.wholeSite||!!this.card?.hsPlan),n=this.card?._floorId?this.floors.find(P=>this.matchesLevel(P,this.card.currentFloor())):null,p=n?this.targets.filter(P=>P.kind==="room"&&P.planId===n.planId&&n.floorIds.includes(P.floorId)):[],u=this.labelSettings.sidebarMode==="overview";return i`
        ${!r||u?i`<h3>Gebäude <span>${t.length}</span></h3><div class="building-list">${t.map(P=>this.row(P))}</div>`:l}
        ${r?i`
          ${!u&&(t.length>1||this.card?.isSite)?i`<label class="building-switch"><span>Gebäude wechseln</span><select aria-label="Gebäude wechseln"
            .value=${o.planId??""} @change=${P=>{let e=P.target.value;if(e==="__site"){this.home();return}this.go(t.find(s=>(s.planId??"")===e))}}>
            ${this.card?.isSite?i`<option value="__site">Gesamtes Grundstück</option>`:l}
            ${t.map(P=>i`<option value=${P.planId??""} ?selected=${P.planId===o.planId}>${P.name}</option>`)}
          </select></label>`:l}
          <h3>Etagen <span>${this.floors.length}</span></h3>
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!n} @click=${()=>this.go(o)}>${z("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map(P=>i`<button class="level-choice" data-kind="floor" aria-pressed=${n===P} @click=${()=>this.go(P)}>${z("floor")}<span>${P.name}</span></button>`)}
          </div>
          ${n?i`<h3>Räume <span>${p.length}</span></h3><div class="room-list">${p.map(P=>this.row(P,!0))}</div>`:l}
        `:l}`}get activePlan(){let t=this.targets.filter(o=>o.kind==="building");return t.find(o=>o.planId===(this.card?.hsPlan??null))??(t.length===1?t[0]:void 0)}get floors(){let t=this.activePlan;return t?this.targets.filter(o=>o.kind==="floor"&&o.planId===t.planId):[]}selectGroup(t){this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode??"normal",this.change({view:{thermal_mode:"focus"}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let o=this.renderRoot.querySelector(".results");o&&(o.scrollTop=0)}sidebar(){let t=this.filters(),o=!!this.query.trim(),r=Object.keys(k).filter(p=>p==="building"||p==="heat"||p==="energy"||this.targets.some(u=>u.kind===p)),n=o?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return i`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${z("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${p=>{this.query=p.target.value,this.renderRoot.querySelector(".results").scrollTop=0}}
            @keydown=${p=>{p.key==="Enter"&&this.query.trim()&&this.go(this.filters()[0])}}
          />
          ${this.query?this.button("close","Suche leeren",()=>this.query=""):i`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${r.map(p=>i`<button data-group=${p} aria-pressed=${!o&&this.group===p} @click=${()=>this.selectGroup(p)}>${z(p)}${k[p]}</button>`)}
        </div>
        <section class="results">
          ${!o&&this.group==="energy"?i`<div class="energyEmpty" role="status">${z("energy")}
                <strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p>
              </div>`:!o&&this.group==="building"&&t.length?this.buildingNavigation(t):i`<h3 aria-live="polite">${n} <span>${t.length}</span></h3>
              ${t.length?!o&&this.group==="device"?this.deviceSections(t):t.map(p=>this.row(p)):i`<p>${this.card?.data?.error||(this.card?.data?.building?o?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?l:i`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${z("grid")}Freies Layout${z("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",o=this.effective,r=o.view??{},n=this.card?._config?.room_names??!0,p=[["room_names","Raumnamen",n],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],u=()=>this.popup="";return i`<div class="shade" @click=${u}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",u)}
          </div>
          ${t?i`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?i`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:l}
                    ${p.map(([S,P,e])=>i`<button role="switch" aria-checked=${S==="room_names"?n:r[S]??e} @click=${()=>this.change({view:{[S]:!(S==="room_names"?n:r[S]??e)}})}>${P}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${r.thermal_mode!=="off"}
                      @click=${()=>this.change({view:{thermal_mode:r.thermal_mode==="off"?"normal":"off"}})}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${()=>{let S={...this.hostPanel._overrides};delete S[this.widget.id],this.hostPanel._overrides=S,this.home()}}
                  >
                    ${z("reset")}Standard wiederherstellen
                  </button>`:i`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(S=>S.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let o=new Date(this.tick??Date.now()),r=t.showTitle||t.showGreeting,n=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(u=>u.visible&&u.action==="expand"),p=t.showWeather||t.showDate||t.showClock||n;return!r&&!p?l:i`<header data-align=${t.headerAlign}>
        ${r?i`<div class="identity">${this.grip("identity")}
          <span class="logo">${z("home")}</span>
          <div>
            ${t.showGreeting?i`<span class="greeting">${t.greeting}</span>`:l}
            ${t.showTitle?i`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:l}
          </div>
        </div>`:l}
        ${p?i`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?i`<div class="clock">
            ${t.showClock?i`<b>${o.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:l}
            ${t.showDate?i`<span class="date">${o.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:l}
          </div>`:l}
          ${t.showWeather?this.weather():l}
          ${n?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):l}
        </div>`:l}
      </header>`}toolbar(t,o,r=!1){let n=(r?t.cameraButtons:t.buttons).filter(e=>e.visible&&(e.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!n.length)return l;let p=o.view.thermal_mode==="focus",u={explode:!!o.view.explode,roof:!this.card?._floorId&&!p&&o.showRoof!==!1,heat:p,furniture:o.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},S={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!u.explode}})},roof:()=>{let e=!!(this.card?._floorId||this.card?._roomId),s=e||!(this.viewer?.roof?.group.visible??u.roof);s&&e&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:s,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!u.furniture}),heat:()=>this.change({view:{thermal_mode:p?"normal":"focus"}}),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},P=n.map(({action:e,label:s,icon:d,showLabel:g})=>{let m=e==="expand"&&this.kiosk,b=m?"Kiosk beenden":s,v=e==="roof"&&p;return i`<button data-action=${e} aria-label=${b} ?disabled=${v}
          title=${v?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":b}
          aria-pressed=${e in u?String(u[e]):l}
          @click=${S[e]??(()=>this.camera(e))}>
          ${z(m&&d==="expand"?"shrink":d)}
          ${g?i`<span>${b}</span>`:l}
        </button>`});return r?i`<div class="camera" ?hidden=${!!this.card?._roomId&&o.view.room_panel!==!1}>${this.grip("camera")}${P}</div>`:i`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${P}</footer>`}chromeStyle(t){let o="0 6px 22px #030b1933, 0 2px 5px #02061222",r=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",n=[1,3,5].map(S=>parseInt(r.slice(S,S+2),16)),p=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${n[0]*.299+n[1]*.587+n[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${p};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?o:"none"};--dock-shadow:${t.dockShadow?o:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${r};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=be(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t,this.infoItems=de(this.pageData.chrome);let o=this.effective,r=o.view??{},n=this.selection,p=this.card?._roomId&&r.room_panel!==!1,u=this.autoCutaway,S=o.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(W=>W.kind==="building").length>1;this.wholeSite=S;let P={...o,showRoof:r.roof_mode==="always"?!0:r.roof_mode==="hidden"||u?!1:o.showRoof,view:{studio_transparent:!0,surroundings:!1,...r,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,thermal_label_distances:{badges:t.thermalBadgeDistance,cards:t.thermalCardDistance,pipes:t.thermalPipeDistance},room_names:S?this.overrides?.[o.id]?.view?.room_names===!0:r.room_names!==!1,markers:S&&r.markers==null?"none":r.markers??"important"}},e=o.planId==="site",s=this.activePlan,d=this.levelForItem(n)??(this.card?._floorId&&this.floors.find(W=>this.matchesLevel(W,this.card.currentFloor()))),g=e?"Grundst\xFCck":s?.name||"Mein Zuhause",m=e&&s?.planId&&this.card?.hsPlan?s:null,b=n&&(n.kind==="device"||n.kind==="heat"),v=this.targets.filter(W=>W.kind==="building"&&W.planId&&W.anchor),I=r.thermal_mode!=="focus"&&t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!b&&!this.card?.roomsLocked?this.targets.filter(W=>W.kind==="floor"&&W.anchor&&(!this.card?.hsPlan||W.planId===this.card.hsPlan)):[];this.anchors=S&&!b?[...v,...I]:I;let A=b&&!n.world&&this.viewer?.floorMap.get(this.sceneFloor(n));if(A){let W=this.scenePoint(n);this.anchors=[{...n,anchor:{x:W.x,y:(n.y??0)+A.floor.elevation+A.ty+.35,z:W.z},focus:!0}]}let K=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return i`<div class="shell ${p?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${K} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?i`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:l}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${P}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(W=>i`<button data-kind=${W.kind} class=${W.focus?"pin selected":W.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(W)}>${z(W.focus?"mark":W.kind==="floor"?"floor":"building")}<span>${W.name}</span></button>`)}
            </div>
            <div class="info-layer">${qe(i,l,this,this.infoItems)}</div>
            ${this.hostPanel.canEdit&&this.infoItems.some(W=>W.id===this.hostPanel._infoPlacement)?i`<div class="info-placement" @click=${this.placeInfo}><span>Position für Infokarte wählen</span></div>`:l}
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${z("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${z("home")}<span>${g}</span></button>
                ${m?i`${z("next")}<button @click=${()=>this.go(m)}>${m.name}</button>`:l}
                ${d?i`${z("next")}<button @click=${()=>this.go(d)}>${d.name}</button>`:l}
                ${n&&!["building","floor"].includes(n.kind)?i`${z("next")}<button aria-current="location" @click=${()=>this.go(n)}>${n.name}</button>`:l}
              </div>
              ${this.toolbar(t,P,!0)}
            </div>
            <div class="rack">${this.toolbar(t,P)}</div>
            ${this.notice?i`<span class="notice" role="status">${this.notice}</span>`:l}
            ${b?i`<div class="focusDetail" role="status">
                    ${z(n.kind)}
                    <div class="info"><b>${n.name}</b><small>${n.where}</small></div>
                    <span class="reading"
                      >${(n.refs?.length?n.refs:[n.entity]).map(W=>N(this.hass,W)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>d?this.go(d):this.home())}
                  </div>`:l}
          </div>
        </main>
        ${this.popup?this.inspector():l}
      </div>`}static styles=[pe(h),h`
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
      .info-pin {position:absolute;top:0;left:0;pointer-events:auto;max-width:80%}
      .info-pin[hidden]{display:block!important;visibility:hidden;pointer-events:none}
      .info-pin:after{content:"";position:absolute;left:50%;top:100%;height:12px;border-left:1px solid var(--info-accent)}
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
     `]}return customElements.define("homestudio-overview",H),customElements.define("homestudio-map",class extends H{updated(f){super.updated(f),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),z}var he={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function dt(a,i={}){let h=Math.max(0,Math.min(95,a.roof_fade_start??i.roof_fade_start??25)),l=a.roof_fade_range??i.roof_fade_range??30;return[h,Math.max(h+1,Math.min(100,h+l))]}function Ue(a,i,h){let l=(w,M)=>Object.entries(w).map(([R,z])=>a`<option value=${R} ?selected=${M===R}>${z}</option>`),$={left:"Links",center:"Mitte",right:"Rechts"};function _(w,M,R){let z=be(M.chrome,M.widgets),C=f=>w.edit(t=>{let o=t.pages.find(r=>r.id===M.id);o.chrome={...o.chrome,...f}}),N=(f,t)=>a`<label class="check"><input type="checkbox" data-chrome=${f}
      .checked=${z[f]} @change=${o=>C({[f]:o.target.checked})}>${t}</label>`,B=(f,t,o)=>a`<label>${t}<select data-chrome=${f}
      @change=${r=>C({[f]:r.target.value})}>${l(o,z[f])}</select></label>`,q=(f,t,o="px")=>{let[r,n]=me[f];return a`<label class="setting-range"><span>${t}</span><span class="range-value">
        <input type="number" aria-label=${t+" ("+o+")"} min=${r} max=${n} .value=${String(z[f])}
          @change=${p=>{let u=p.target.valueAsNumber;Number.isFinite(u)?C({[f]:Math.min(n,Math.max(r,u))}):p.target.value=String(z[f])}}>
        ${o}</span><input type="range" aria-label=${t} data-chrome=${f} min=${r} max=${n}
          .value=${String(z[f])} @input=${p=>C({[f]:p.target.valueAsNumber})}></label>`};function x(f){let t=(r,n)=>C({[f]:z[f].map((p,u)=>u===r?{...p,...n}:p)}),o=(r,n)=>{let p=z[f].slice();p.splice(r+n,0,...p.splice(r,1)),C({[f]:p})};return a`
        ${z[f].map((r,n)=>a`<details class="dock-item">
          <summary>${h(r.icon)} ${r.label}${r.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${p=>{let u=p.target.value;t(n,{action:u,...r.label===ee[r.action]?{label:ee[u]}:{},...r.icon===r.action?{icon:u}:{}})}}>${l(ee,r.action)}</select></label>
          <label>Symbol<select @change=${p=>t(n,{icon:p.target.value})}>${l(_e,r.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${r.label} @change=${p=>t(n,{label:p.target.value.trim()||ee[r.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${r.visible} @change=${p=>t(n,{visible:p.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${r.showLabel} @change=${p=>t(n,{showLabel:p.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!n} @click=${()=>o(n,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${n===z[f].length-1} @click=${()=>o(n,1)}>↓</button>
            <button @click=${()=>C({[f]:z[f].filter((p,u)=>u!==n)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${f==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${z[f].length>=12} @change=${r=>{let n=r.target.value;n&&C({[f]:[...z[f],ge(n)]}),r.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${l(ee,"")}</select>
        <button @click=${()=>C({[f]:void 0})}>Standardschaltflächen</button>`}let k=f=>{let t=M.widgets.find(p=>p.kind==="building"),o=w.cameraElement(t)?.viewer?.thermalHooks?.nearestCardDistance?.(),r=f.currentTarget.parentElement.querySelector("[role=status]");if(!Number.isFinite(o)){r.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return}let n=Math.min(me.thermalCardDistance[1],Math.ceil(o)+1);r.textContent="Gemessene Entfernung: "+o.toFixed(1)+" m \xB7 Sichtweite "+n+" m",C({thermalCardDistance:n})};return{info:()=>Be(a,i,w,M),navigation:()=>a`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${B("sidebarMode","Ansicht",{context:"Kontext \xB7 Ebenen und R\xE4ume",overview:"\xDCbersicht \xB7 Alle Geb\xE4ude sichtbar"})}
        ${q("sidebarWidth","Breite der Seitenleiste")}
        ${q("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${w.navigationSettings()}</details>`,model:()=>a`<details class="studio-section prefs" open><summary>Haus & Dach</summary>
        ${q("wallTransparency","Au\xDFenwand-Transparenz","%")}
        ${q("roofTransparency","Dachtransparenz","%")}
        <small>0 % = undurchsichtig, 100 % = unsichtbar.</small>
      </details><details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${N("showFloorPins","Etagen-Hologramme anzeigen")}
        ${z.showFloorPins?a`${q("floorPinDistance","Etagen sichtbar bis","m")}${q("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${q("floorPinOpacity","Etagen-Deckkraft","%")}`:i}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${q("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${q("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${k}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${q("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${N("compactEffects","Glaseffekte reduzieren")}
      </details>`,header:()=>a`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${B("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${N("showTitle","Titel anzeigen")}${N("showKiosk","Kiosktaste anzeigen")}
        ${N("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${z.showGreeting?a`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${z.greeting} @change=${f=>C({greeting:f.target.value})}></label>`:i}
        ${B("headerAlign","Titelposition",$)}
        ${q("headerSize","Gr\xF6\xDFe","%")}${q("headerGap","Randabstand")}
        ${N("headerGlass","Glasfl\xE4che")}${q("headerOpacity","Deckkraft","%")}
        ${N("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${N("showWeather","Wetter anzeigen")}${N("showClock","Uhrzeit anzeigen")}${N("showDate","Datum anzeigen")}
        ${z.showWeather?a`<label>Wetterquelle<select @change=${f=>{let t=f.target.value;w.edit(o=>{let r=o.pages.find(p=>p.id===M.id),n=r.widgets.find(p=>p.kind==="weather");n?n.entityId=t:t&&r.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:t,bounds:{x:0,y:0,width:20,height:20}})})}}>${l({"":"Automatisch",...Object.fromEntries(Object.keys(w.hass.states).filter(f=>f.startsWith("weather.")).map(f=>[f,w.hass.states[f].attributes.friendly_name||f]))},M.widgets.find(f=>f.kind==="weather")?.entityId||"")}</select></label>`:i}
      </details>`,controls:()=>a`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!w.moveBars}
          @change=${f=>{w.moveBars=f.target.checked,w.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>C({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${B("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${B("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${B("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${q("dockSize","Symbolgr\xF6\xDFe")}${q("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${z.dockColor}
          @change=${f=>C({dockColor:f.target.value})}></label>
        ${q("dockOpacity","Deckkraft","%")}${q("dockBlur","Glasst\xE4rke")}${N("dockShadow","Schatten")}
        ${x("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${x("cameraButtons")}
      </details>`}[R]?.()??i}function E(w,M,R){let z=M.view??{},C=z.roof_mode??(M.showRoof===!1?"hidden":z.roof_fade===!1?"always":"auto"),[N,B]=dt(z,R),q=Object.keys(he).find(t=>he[t][0]===N&&he[t][1]===B-N)??"custom";function x(t,o={}){w.editWidget(M.id,{view:{...z,...t},...o})}function k(t,o){x({roof_mode:"auto",roof_fade:!0,roof_fade_start:t,roof_fade_range:o-t},{showRoof:!0})}function H(t,o){let r=w.cameraElement(M)?.viewer,n=Math.round(r?.roofZoomPercent?.()),p=o.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(n)||r.roomId||r.floorId&&r.floors.length>1){p.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(t?n>95:n<=N){p.textContent=t?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}p.textContent=(t?"Beginn":"Ende")+" bei "+n+" % \xFCbernommen.",t?k(n,n>=B?Math.min(100,n+30):B):k(N,n)}let f=(t,o,r,n,p,u,S,P)=>a`<label>${o} · ${r} ${S}
      <input type="range" data-roof=${t} min=${n} max=${p} step=${u} .value=${String(r)}
        @input=${e=>P(e.target.valueAsNumber)}></label>`;return a`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${t=>{let o=t.target.value;x({roof_mode:o,roof_fade:o==="auto"},{showRoof:o!=="hidden"})}}>${l({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},C)}</select></label>
      ${C==="manual"?a`<label class="check"><input type="checkbox" .checked=${M.showRoof!==!1}
        @change=${t=>x({},{showRoof:t.target.checked})}>Beim Öffnen sichtbar</label>`:i}
      ${C==="auto"?a`
        <label>Zeitpunkt<select data-roof="preset" @change=${t=>{let o=t.target.value;if(o==="custom"){t.target.closest("details").querySelector(".roof-range").open=!0;return}let[r,n]=he[o];k(r,r+n)}}>${l({...Object.fromEntries(Object.keys(he).map(t=>[t,t])),custom:"Benutzerdefiniert"},q)}</select></label>
        <div class="fade-strip" style=${"--start:"+N+"%;--end:"+B+"%"}></div>
        <small class="muted">${N} % bis ${B} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${t=>H(!0,t)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${t=>H(!1,t)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${f("roof_fade_start","Beginn",N,0,95,1,"%",t=>k(t,Math.min(100,Math.max(t+1,B))))}
        ${f("roof_fade_end","Ende",B,N+1,100,1,"%",t=>k(N,t))}
        </details>`:i}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${z.roof_animation!==!1}
        @change=${t=>x({roof_animation:t.target.checked})}>Übergang animieren</label>
      ${z.roof_animation===!1?i:a`
        ${f("roof_duration","Dauer",z.roof_duration??600,0,3e3,50,"ms",t=>x({roof_duration:t}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${t=>x({roof_fade_only:t.target.value==="fade"})}>
          ${l({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},z.roof_fade_only?"fade":"lift")}</select></label>
        ${z.roof_fade_only?i:f("roof_lift","Anhebung",z.roof_lift??2.2,0,6,.1,"m",t=>x({roof_lift:t}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let t={...z};for(let o of Object.keys(t))o.startsWith("roof_")&&delete t[o];w.editWidget(M.id,{view:t,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:_,roofFields:E}}var ve=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function xe(a){return typeof a=="string"&&/^#[0-9a-f]{6}$/i.test(a)?a.toLowerCase():null}function ze(a){return[1,3,5].map(i=>parseInt(a.slice(i,i+2),16))}function Q(a,i,h){let l=ze(i);return"#"+ze(a).map(($,_)=>Math.round($+(l[_]-$)*h).toString(16).padStart(2,"0")).join("")}function Ze(a){let i=xe(a)??ve[0][1],h=ve.find(B=>B[1]===i),[l,$,_]=ze(i).map(B=>Math.pow((B/255+.055)/1.055,2.4)),E=.2126*l+.7152*$+.0722*_>.28,w=E?"#ffffff":"#06070a",M=E?"#1e2024":"#f6f8fa",R=h?i:Q(i,w,E?.58:.56),z=h?.[2]??Q(i,E?"#08080a":"#ffffff",E?.62:.65),C=B=>Q(R,M,B),N={base:R,canvas:Q(R,w,E?.18:.12),panel:E?Q(R,w,.61):C(.046),raised:E?Q(R,w,.88):C(.083),field:E?C(.036):Q(R,w,.28),fg:M,soft:C(.7),label:C(.81),accent:z,selected:Q(R,z,E?.13:.16),line:C(.135),edge:C(.22),glow:Q(C(E?.06:.122),z,E?.035:.105),chrome:E?Q(R,w,.7):C(.028),hint:C(.6),mark:E?"#ffffff":"#13211e",scheme:E?"light":"dark",gold:E?"#774407":"#f4d492",heat:E?"#954426":"#ffc4a1"};return Object.entries(N).map(([B,q])=>"--hs-"+B+":"+q).join(";")}var te=(a,i)=>Number.isFinite(a)?a:i,ie=(a,i,h)=>Math.max(i,Math.min(h,a)),oe=a=>Math.round(a*1e4)/1e4;function we(a,i){return{...a.responsive?.[i]??a.bounds}}function ae(a,i){return Number.isFinite(i)&&i>0?Math.round(a/i)*i:a}function ne(a,i=0){let h=oe(ie(ae(te(a.width,10),i),1,100)),l=oe(ie(ae(te(a.height,10),i),1,100));return{x:oe(ie(ae(te(a.x,0),i),0,100-h)),y:oe(ie(ae(te(a.y,0),i),0,100-l)),width:h,height:l}}function Xe(a,i,h,l=0){let $=ne(a);return{...$,x:oe(ie(ae($.x+te(i,0),l),0,100-$.width)),y:oe(ie(ae($.y+te(h,0),l),0,100-$.height))}}function Je(a,i,h,l=0){let $=ne(a);return{...$,width:oe(ie(ae($.width+te(i,0),l),1,100-$.x)),height:oe(ie(ae($.height+te(h,0),l),1,100-$.y))}}function Ye(a,i,h){let l=ne(h);return i==="base"?{...a,bounds:l}:{...a,responsive:{...a.responsive,[i]:l}}}function Ie(a,i){return!a||typeof a!="object"||!("kind"in a)?!1:a.kind==="page"?"pageId"in a&&typeof a.pageId=="string"&&i.has(a.pageId):a.kind==="more-info"||a.kind==="toggle"||a.kind==="scene"?!("entityId"in a)||typeof a.entityId!="string"||a.entityId.length>255||/\s/.test(a.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(a.entityId)?!1:a.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(a.entityId):a.kind==="scene"?a.entityId.startsWith("scene."):!0:a.kind==="navigate"?"path"in a&&typeof a.path=="string"&&a.path.length<=512&&a.path.startsWith("/")&&!a.path.startsWith("//")&&!/[\\\x00-\x20]/.test(a.path):!1}function Qe(a,i={}){return a.widgets.filter(l=>l.kind==="building").length!==1?"free":i.session?i.session:a.presentation==="free"||a.presentation==="overview"?a.presentation:a.widgets.every(l=>["building","clock","weather","settings"].includes(l.kind))&&new Set(a.widgets.map(l=>l.kind)).size===a.widgets.length&&!i.embedded?"overview":"free"}function et(a){return a.navigation?a.navigation:{position:"bottom",items:a.pages.length>1?a.pages.map(i=>({id:i.id,title:i.title,action:{kind:"page",pageId:i.id}})):[]}}function tt({LitElement:a,html:i,css:h,nothing:l,repeat:$,loadLayout:_,loadPlans:E,loadBuilding:w,errorText:M,resolveProfile:R,gaugePercent:z,parseCardConfig:C,widgetId:N,widgetTitle:B,widgetKinds:q,widgetIcons:x,viewFlags:k,looks:H,translate:f,icon:t,prefix:o="homestudio"}){let{chromeFields:r,roofFields:n}=Ue(i,l,t);class p extends a{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:s,height:d}=this.frameSize,g=Math.max(1,e.clientWidth-28),m=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,g/s,m/d)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let s of this.page?.widgets??[])s.kind==="building"&&this.catalog(!s.planId||s.planId==="site"?"main":s.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let s=await _(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(s.layout.displayLayout)&&(this._device=s.layout.displayLayout),(this._layout===null||s.revision!==this.revision||e)&&(this._layout=s.layout,this.revision=s.revision,this.hsModes={},this._overrides={},s.layout.pages.some(d=>d.id===this._page)||(this._page=s.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await E(this.hass)).plans)}catch(s){this._error=M(s)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let s=this.pending;if(!s.has(e)){s.add(e);try{let d=await w(this.hass,e);this._catalog={...this._catalog,[e]:d.building}}catch(d){this._error=M(d)}finally{s.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=M(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==o+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(m=>m.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let s=e.find(m=>m.id===this._layout.startPageId)??e[0],d=s.widgets.some(m=>m.kind==="building")?s:e.find(m=>m.widgets.some(b=>b.kind==="building"))??s,g=d.widgets.find(m=>m.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...d,widgets:[g,...["clock","weather","settings"].map(m=>d.widgets.find(b=>b.kind===m)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return R(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let s=JSON.parse(JSON.stringify(this._layout));e(s),this._layout=s,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let s=e?this.past:this.future,d=e?this.future:this.past,g=s.pop();g&&(d.push(this._layout),this._layout=g,this._dirty=!0,this._historyVersion++,g.pages.some(m=>m.id===this._page)||(this._page=g.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let s=e.currentTarget,d=e.clientX,g=this._sideWidth;s.setPointerCapture(e.pointerId);let m=v=>this._sideWidth=Math.max(280,Math.min(560,g+d-v.clientX)),b=()=>{s.removeEventListener("pointermove",m),s.removeEventListener("pointerup",b),s.removeEventListener("pointercancel",b)};s.addEventListener("pointermove",m),s.addEventListener("pointerup",b),s.addEventListener("pointercancel",b)}editWidget(e,s){let d=this.page?.id;if(s.view||"showRoof"in s||"showFurniture"in s){let g={...this._overrides};delete g[e],this._overrides=g}this.edit(g=>{let m=g.pages.find(b=>b.id===d);if(m)if(this.singleDashboard&&!m.widgets.some(b=>b.id===e)){let b=this.page.widgets.find(v=>v.id===e);b&&m.widgets.push({...b,...s})}else m.widgets=m.widgets.map(b=>b.id===e?{...b,...s}:b)})}position(e,s){let d=this.page?.id;this.edit(g=>{let m=g.pages.find(I=>I.id===d),b=m?.widgets.find(I=>I.id===e);if(!b)return;let v=this.device==="desktop"&&!b.responsive?.desktop?"base":this.device;m.widgets=m.widgets.map(I=>I.id===e?Ye(I,v,s):I),m.presentation="free",this.hsModes&&delete this.hsModes[d]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(b=>b.kind===e)))return;let s=N(),d=this.page.id,g=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},m={id:s,kind:e,title:B(e),bounds:g,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(b=>{let v=b.pages.find(I=>I.id===d);v?.widgets.push(m),v?.chrome&&e==="weather"&&(v.chrome.showWeather=!0),v?.chrome&&e==="clock"&&(v.chrome.showClock=v.chrome.showDate=!0),v&&!this.singleDashboard&&v.presentation!=="overview"&&(v.presentation="free")}),this._selected=s,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,s=N(),d=(b,v,I,A)=>({x:b,y:v,width:I,height:A}),g=(b,v,I,A,K={})=>({id:N(),kind:b,title:v,bounds:I,responsive:{phone:A},...K}),m=[g("building","Haus",d(28,0,72,100),d(0,15,100,67),{id:s,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),g("clock","Uhr",d(0,0,28,30),d(0,0,50,15)),g("weather","Wetter",d(0,30,28,35),d(50,0,50,15)),g("settings","Haussteuerung",d(0,65,28,35),d(0,82,100,18),{targetWidgetId:s})];this.edit(b=>{let v=b.pages.find(I=>I.id===e);v.presentation="free",v.widgets=m}),this._selected=s,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=N();this.edit(s=>s.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(s=>{s.pages=s.pages.filter(d=>d.id!==e),s.startPageId===e&&(s.startPageId=s.pages[0].id);for(let d of s.pages)for(let g of d.widgets)g.targetPageId===e&&(g.targetPageId=s.startPageId),g.action?.kind==="page"&&g.action.pageId===e&&(g.action={kind:"page",pageId:s.startPageId});s.navigation&&(s.navigation.items=s.navigation.items.filter(d=>d.action.kind!=="page"||d.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,s,d){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let g=this.renderRoot.querySelector(".canvas");g&&(this._selected=s.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:s.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:g.getBoundingClientRect(),bounds:{...we(s,this.device)},resize:d},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let s=this.drag;if(!s||s.pointer!==e.pointerId||!s.rect.width||!s.rect.height)return;let d=(e.clientX-s.x)/s.rect.width*100,g=(e.clientY-s.y)/s.rect.height*100,m=this._snap?2:0;this.position(s.id,s.resize?Je(s.bounds,d,g,m):Xe(s.bounds,d,g,m))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return xe(this._layout?.background)||"#101827"}hsSetColor(e){let s=xe(e);this.canEdit&&this.localName===o+"-dashboard-editor"&&s&&s!==this.hsColor&&this.edit(d=>d.background=s)}hsChooseColor(){if(!this.canEdit||this.localName!==o+"-dashboard-editor")return l;let e=this.hsColor;return i`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${ve.map(([s,d,g])=>i`<button class="hs-sample" aria-pressed=${e===d} @click=${()=>this.hsSetColor(d)}><span class="hs-paint" style=${"background:"+d+";color:"+g}><i></i></span>${s}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${s=>this.hsSetColor(s.target.value)}></label></section>`}hsFreeHeader(e){return i`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(s=>s.kind==="building").length===1?i`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${t("building")}<span>Hausansicht</span></button>`:l}
        ${this.setKiosk||this.editing?i`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${t(this.kioskActive?"shrink":"expand")}</button>`:l}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let s=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return i`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let d=this.page.widgets.find(A=>A.kind==="building"),g=this.effectiveWidget(d),m=(A,K,W,D)=>i`<button ?disabled=${this.canEdit} aria-label=${A} title=${A} aria-pressed=${W==null?l:String(W)} @click=${D}>${t(K)}<span>${A}</span></button>`,b=A=>this.updateView(d,A),v=g.view?.thermal_mode==="focus",I=s()?.autoCutaway?!1:g.showRoof!==!1;return i`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>s()?.home()}>${t("reset")}</button></div><div class="hs-tiles">
        ${m("Dach","roof",I,()=>{let A=s();A&&(A.roofAuto=!1),b({showRoof:!I})})}
        ${m("M\xF6bel","furniture",g.showFurniture!==!1,()=>b({showFurniture:g.showFurniture===!1}))}
        ${m("W\xE4rme","heat",v,()=>b({view:{thermal_mode:v?"normal":"focus"}}))}
        ${m("Ansicht","settings",null,()=>s()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?i`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>s()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(s=>["building","clock","weather","settings"].includes(s.kind)&&!s.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(s=>s.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let s=this.hsModes?.[e.id];if(!s&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{s=localStorage.getItem(this.hsOverviewKey(e))}catch{}return Qe(e,{embedded:this.localName===o+"-dashboard-card",session:s==="free"||s==="overview"?s:void 0})==="overview"}hsToggleOverview(e,s){if(this.canEdit||this.singleDashboard)return;let d=s?"overview":"free";if((this.hsModes??={})[e.id]=d,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),d)}catch{}this.requestUpdate()}setPresentation(e,s){this.hsModes&&delete this.hsModes[e],this.edit(d=>{d.pages.find(g=>g.id===e).presentation=s})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!Ie(e,new Set(this._layout.pages.map(s=>s.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let s=this.hass?.states[e.entityId];if(!s||s.state==="unavailable"||e.kind==="toggle"&&s.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let d=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(d,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(g=>this._error=M(g))}catch(g){this._error=M(g)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,s){let d=Object.keys(this.hass?.states??{}).filter(I=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(I)).sort(),g=d.filter(I=>/^(?:light|switch|fan|input_boolean)\./.test(I)),m=d.filter(I=>I.startsWith("scene.")),b=I=>I==="toggle"?g:I==="scene"?m:d,v=I=>{Ie(I,new Set(this._layout.pages.map(A=>A.id)))?(this._error="",s(I)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return i`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${I=>{let A=I.target.value;A==="page"&&v({kind:A,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(A)&&b(A).length&&v({kind:A,entityId:b(A)[0]}),A==="navigate"&&v({kind:A,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!d.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!g.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!m.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?l:i`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${I=>v({kind:"page",pageId:I.target.value})}>${this._layout.pages.map(I=>i`<option value=${I.id} ?selected=${I.id===e.pageId}>${I.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?i`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${I=>v({kind:e.kind,entityId:I.target.value})}>${[...new Set([e.entityId,...b(e.kind)])].map(I=>i`<option value=${I} ?selected=${I===e.entityId}>${this.hass?.states[I]?.attributes.friendly_name??I} · ${I}</option>`)}</select></label>`:i`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${I=>v({kind:"navigate",path:I.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let s=e.currentTarget,d=s.parentElement,g=d.parentElement.getBoundingClientRect(),m=d.getBoundingClientRect(),b=e.clientX-m.x,v=e.clientY-m.y,I=(K,W)=>Math.round(1e4*Math.max(0,Math.min(1,K/Math.max(1,W))))/100,A;s.setPointerCapture(e.pointerId),s.onpointermove=K=>{let W=d.getBoundingClientRect();A={x:I(K.clientX-b-g.x,g.width-W.width),y:I(K.clientY-v-g.y,g.height-W.height)},d.style.cssText=this.navStyle(A)},s.onlostpointercapture=K=>{s.onpointermove=s.onlostpointercapture=null,A&&this.edit(W=>{let D=W.pages.find(c=>c.id===this.page.id);D.chrome??={},D.chrome.positions={...D.chrome.positions,navigation:A}})}}renderNavigation(e){return e.items.length?i`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?i`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:l}${e.items.map(s=>{let d=s.action.kind==="page"&&s.action.pageId===this.page?.id;return i`<button class=${d||this.actionPressed(s.action)?"active":""} aria-current=${d?"page":l} aria-pressed=${s.action.kind==="toggle"?String(this.actionPressed(s.action)):l} aria-label=${s.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(s.action)}>${s.icon?i`<ha-icon icon=${s.icon}></ha-icon>`:l}<span>${s.title}</span></button>`})}</nav>`:l}navigationSettings(){let e=this._layout.navigation,s=m=>this.edit(b=>m(b.navigation)),d=(m,b)=>s(v=>{v.items=v.items.map(I=>I.id===m?{...I,...b}:I)}),g=(m,b)=>s(v=>{let I=m+b;I>=0&&I<v.items.length&&([v.items[m],v.items[I]]=[v.items[I],v.items[m]])});return i`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${m=>this.edit(b=>{m.target.value==="auto"?delete b.navigation:b.navigation={position:"bottom",items:this.singleDashboard?[]:b.pages.slice(0,12).map(v=>({id:v.id,title:v.title,action:{kind:"page",pageId:v.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?i`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${m=>s(b=>b.position=m.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([m,b])=>i`<option value=${m} ?selected=${m===e.position}>${b}</option>`)}</select></label>
      ${e.items.map((m,b)=>i`<details class="nav-item"><summary>${m.title}</summary><label>Titel<input maxlength="120" .value=${m.title} @change=${v=>d(m.id,{title:v.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${m.icon??""} @change=${v=>d(m.id,{icon:v.target.value.trim()})}></label>${this.actionFields(m.action,v=>d(m.id,{action:v}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${b===0} @click=${()=>g(b,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${b===e.items.length-1} @click=${()=>g(b,1)}>↓</button><button class="danger" @click=${()=>s(v=>v.items=v.items.filter(I=>I.id!==m.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>s(m=>m.items.push({id:N(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:l}</section>`}effectiveWidget(e){let s=this._overrides[e.id];return s?{...e,...s,view:{...e.view,...s.view}}:e}updateView(e,s){let d=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...d,...s,view:{...d?.view,...s.view}}}}themeOptions(e){let s=!e.planId||e.planId==="site"?"main":e.planId,d=this._catalog[s]?.settings.styles_custom??[],g=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...H.map(m=>[m.id,m.name??f(this.hass,`style_${m.id}`)]),...d.map(m=>[m.id,m.name])]);for(let m of[e.view?.theme,e.view?.zoom_style])m&&!g.has(m)&&g.set(m,m);return[...g.entries()]}settingsWidget(e){let s=this.page?.widgets.find(v=>v.id===e.targetWidgetId&&v.kind==="building")??this.page?.widgets.find(v=>v.kind==="building");if(!s)return i`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let d=this.effectiveWidget(s),g=d.view??{},m=v=>this.updateView(s,{view:v}),b=(v,I,A)=>i`<button class=${I?"active":""} ?disabled=${this.canEdit} @click=${A}>${v}</button>`;return i`<div class="control-card"><b>${e.title}</b>
      <div class="add">${b("Dach",d.showRoof!==!1,()=>this.updateView(s,{showRoof:d.showRoof===!1}))}${b("M\xF6bel",d.showFurniture!==!1,()=>this.updateView(s,{showFurniture:d.showFurniture===!1}))}
      ${b("Wetter",g.weather!==!1,()=>m({weather:g.weather===!1}))}
      ${b("W\xE4rme-Fokus",g.thermal_mode==="focus",()=>m({thermal_mode:g.thermal_mode==="focus"?"normal":"focus"}))}
      ${b("W\xE4rme sichtbar",g.thermal_mode!=="off",()=>m({thermal_mode:g.thermal_mode==="off"?"normal":"off"}))}
      ${b("Namen",g.room_names!==!1,()=>m({room_names:g.room_names===!1}))}
      ${b("Umgebung",g.surroundings!==!1,()=>m({surroundings:g.surroundings===!1}))}
      ${b("Etagen",g.explode===!0,()=>m({explode:!g.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let v={...this._overrides};delete v[s.id],this._overrides=v}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let s=(e.entities??[]).filter(Boolean);return s.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:s,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:s,show_header_toggle:!1}:null}showWidget(e){let s=e.entityId?this.hass?.states[e.entityId]:void 0,d=s?.state??"\u2013",g=String(s?.attributes.unit_of_measurement??""),m=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?i`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(b=>b.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:i`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return i`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):l} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:l}<span>${m||"Weiter"}</span></button>`;if(e.kind==="clock"){let b=new Date(this._time);return i`<div class="studio-clock"><div class="clock-digits">${b.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${b.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return i`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let b=Number(d),v=e.min??0,I=e.max??100,A=z(b,v,I);return i`<div class="widget-content">${e.showTitle!==!1?i`<small>${m}</small>`:l}<div class="gauge" style=${"--gauge:"+A+"%"}><div class="widget-value">${d} ${g}</div></div><div class="gauge-range">${v} · ${I}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let b=this.cardConfig(e);return this.canEdit?i`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${m}</b><small>${b?String(b.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:b?i`<homestudio-studio-native .hass=${this.hass} .config=${b}></homestudio-studio-native>`:i`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?i`<div class="widget-content">${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:l}${e.showTitle!==!1?i`<small>${m}</small>`:l}<div class="widget-value">${d} ${g}</div></div>`:i`<div class="widget-content">${e.showTitle!==!1?i`<small>${m}</small>`:l}<span class="widget-text">${e.text??""}</span></div>`}dashboardSettings(e,s,d){let g=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & W\xE4rme","cube-outline"],["info","Infokarten","card-text-outline"],["controls","Bedienung","gesture-tap-button"]],m=this.singleDashboard?g:g.slice(0,2),b=m.some(([v])=>v===this._settingsCategory)?this._settingsCategory:"general";return i`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${m.map(([v,I,A])=>i`<button data-settings-category=${v} aria-pressed=${b===v} @click=${()=>{this._settingsCategory=v,this.requestUpdate()}}><ha-icon icon=${"mdi:"+A}></ha-icon><span>${I}</span></button>`)}
    </div>
    ${b==="general"?i`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${e.title} maxlength="120" @change=${v=>this.edit(I=>{I.pages.find(A=>A.id===e.id).title=v.target.value||"Seite"})}></label>
      <label>Ansicht in Home Assistant<select .value=${s.displayLayout??"tablet"} @change=${v=>this.edit(I=>I.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>i`<option value=${v} ?selected=${v===(s.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${s.kiosk===!0} @change=${v=>this.edit(I=>I.kiosk=v.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:this.singleDashboard?i`${r(this,e,b)}${b==="model"&&d?i`
        <button class="model-link" @click=${()=>{this._selected=d.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${n(this,d,this._catalog[d.planId==="site"?"main":d.planId]?.settings)}`:l}`:this.navigationSettings()}`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(d=>d.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let s=this.cameraElement(e),d=s?.currentView?.();if(!d||![d.theta,d.phi,d.radius,d.target?.x,d.target?.y,d.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let g=s.floorId??null;if(s.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===s.roomId)||e.floorId&&g!==e.floorId||!e.floorId&&g&&s.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:d,start_floor:g}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return i`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let s=(c,y,T)=>i`<label>${c}<input .value=${y} @change=${O=>T(O.target.value)}></label>`,d=(c,y,T,O)=>i`<label>${c}<select .value=${y} @change=${L=>O(L.target.value)}>${T.map(([L,G])=>i`<option value=${L} ?selected=${L===y}>${G}</option>`)}</select></label>`,g=c=>this.editWidget(e.id,c),m=we(e,this.device),b=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],v=e.view??{},I=e.appearance??{},A=c=>g({view:{...v,...c}}),K=c=>g({appearance:{...I,...c}}),W=(c,y,T)=>i`<label class="check"><input type="checkbox" .checked=${y} @change=${O=>T(O.target.checked)}>${c}</label>`,D=(c,y,T,O,L,G)=>i`<label>${c} · ${y}<input type="range" min=${T} max=${O} step=${L} .value=${String(y)} @change=${F=>G(Number(F.target.value))}></label>`;return i`<h3>${B(e.kind)}</h3>
      ${s("Titel",e.title,c=>g({title:c.slice(0,120)}))}
      ${e.kind==="text"?s("Text",e.text??"",c=>g({text:c.slice(0,2e3)})):l}
      ${W("Titel anzeigen",e.showTitle!==!1,c=>g({showTitle:c}))}
      ${e.kind==="sensor"?s("Icon (mdi:...)",e.icon??"",c=>g({icon:c.slice(0,100)})):l}
      ${e.kind==="gauge"?i`<div class="numbers">${s("Minimum",String(e.min??0),c=>{let y=Number(c);Number.isFinite(y)&&g({min:y})})}${s("Maximum",String(e.max??100),c=>{let y=Number(c);Number.isFinite(y)&&g({max:y})})}</div>`:l}
      ${e.kind==="entities"||e.kind==="chart"?i`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${c=>g({entities:c.target.value.split(/[\n,]+/).map(y=>y.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${c=>{let y=c.target.value;y&&g({entities:[...new Set([...e.entities??[],y])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(c=>i`<option value=${c}>${this.hass.states[c]?.attributes.friendly_name??c} · ${c}</option>`)}</select></label>`:l}
      ${e.kind==="ha-card"?i`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${c=>{try{g({cardConfig:C(c.target.value)}),this._error=""}catch(y){this._error=M(y)}}}></textarea></label><div class="add"><button @click=${()=>g({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(c=>c.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>g({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>g({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>g({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:l}
      ${e.kind==="settings"?i`${d("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(c=>c.kind==="building").map(c=>[c.id,c.title])],c=>g({targetWidgetId:c||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:l}
      ${e.kind==="navigation"?i`${s("Icon (mdi:...)",e.icon??"",c=>g({icon:c.slice(0,100)}))}${this.actionFields(this.widgetAction(e),c=>g({action:c,targetPageId:void 0}))}`:l}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?i`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${c=>g({entityId:c.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(c=>e.kind!=="weather"||c.startsWith("weather.")).sort().map(c=>i`<option value=${c}>${this.hass.states[c]?.attributes.friendly_name??c}</option>`)}</datalist>`:l}
      ${e.kind==="building"?i`${d("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(c=>c.id!=="main").map(c=>[c.id,c.name??c.id]),["site","Gesamtes Grundst\xFCck"]],c=>g({planId:c,floorId:void 0,roomIds:[],view:{...v,start_view:null,start_floor:null}}))}
        ${b&&e.planId!=="site"?i`${d("Etage",e.floorId??"",[["","Alle Etagen"],...b.floors.map(c=>[c.id,c.name])],c=>g({floorId:c||void 0,roomIds:[],view:{...v,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${c=>g({roomIds:Array.from(c.target.selectedOptions,y=>y.value),view:{...v,start_view:null,start_floor:null}})}>${b.floors.filter(c=>!e.floorId||c.id===e.floorId).flatMap(c=>c.rooms.map(y=>i`<option value=${y.id} ?selected=${e.roomIds?.includes(y.id)}>${y.name} · ${c.name}</option>`))}</select></label>`:l}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${c=>g({showFurniture:c.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${W("Haus freistellen (Himmel und Raster ausblenden)",v.studio_transparent===!0,c=>{g({transparent:c?!0:e.transparent,view:{...v,studio_transparent:c}})})}
<label>Automatisch zur Startansicht zurück</label>
${d("Nach Inaktivit\xE4t",String(v.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],c=>A({idle_return:Number(c)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${v.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?i`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:i`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!v.start_view} @click=${()=>{A({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${d("Stil",v.theme??"neon",this.themeOptions(e),c=>A({theme:c}))}
      ${d("Stil beim Zoomen",v.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([c])=>c!=="auto"&&c!=="house")],c=>A({zoom_style:c}))}
      ${d("W\xE4rmedarstellung",v.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],c=>A({thermal_mode:c}))}
      ${d("Qualit\xE4t",v.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],c=>A({quality:c}))}
      ${d("W\xE4nde",v.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],c=>A({walls:c}))}
      ${d("Etagenansicht",v.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],c=>A({floor_stack:c}))}
      ${d("Ger\xE4tesymbole",v.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],c=>A({markers:c}))}
      ${d("Raumwerte",v.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],c=>A({heatmap:c}))}
      ${d("Wetterentit\xE4t",v.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(c=>c.startsWith("weather.")).map(c=>[c,c])],c=>A({weather_entity:c}))}
      <label>Akzentfarbe<input type="color" .value=${v.accent??"#37e0ff"} @change=${c=>A({accent:c.target.value})}></label>
      ${k.filter(([c])=>c!=="roof_fade").map(([c,y,T])=>W(y,typeof v[c]=="boolean"?!!v[c]:T,O=>A({[c]:O})))}
      </details>${n(this,e,b?.settings)}
      `:l}
      ${this.singleDashboard?l:i`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${c=>g({transparent:c.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${I.background??"#182535"} @change=${c=>K({background:c.target.value})}></label><label>Schriftfarbe<input type="color" .value=${I.color??"#e4eefb"} @change=${c=>K({color:c.target.value})}></label></div>
      ${D("Ecken",I.radius??20,0,40,1,c=>K({radius:c}))}
      ${D("Schriftfaktor",I.fontScale??1,.5,2.5,.1,c=>K({fontScale:c}))}
      ${D("Hintergrund-Deckkraft",I.opacity??.85,0,1,.05,c=>K({opacity:c}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(c=>i`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[c]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(m[c]*10)/10)} @change=${y=>{let T=y.target.valueAsNumber;Number.isFinite(T)&&this.position(e.id,{...m,[c]:T})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?i`<button @click=${()=>{let c={...e.responsive};delete c[this.device],g({responsive:c})}}>Desktop-Position übernehmen</button>`:l}
      <div class="add"><button @click=${()=>this.position(e.id,{...m,x:(100-m.width)/2,y:(100-m.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let c=N(),y=this.page.id,T=JSON.parse(JSON.stringify(e));if(T.id=c,T.bounds=ne({...T.bounds,x:T.bounds.x+2,y:T.bounds.y+2}),T.responsive)for(let O of Object.keys(T.responsive)){let L=T.responsive[O];L&&(T.responsive[O]=ne({...L,x:L.x+2,y:L.y+2}))}this.edit(O=>O.pages.find(L=>L.id===y)?.widgets.push(T)),this._selected=c}}>Duplizieren</button><button @click=${()=>{let c=this.page.id;this.edit(y=>{let T=y.pages.find(L=>L.id===c).widgets,O=T.findIndex(L=>L.id===e.id);T.push(...T.splice(O,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let c=this.page.id;this.edit(y=>{let T=y.pages.find(O=>O.id===c);T.widgets=T.widgets.filter(O=>O.id!==e.id),T.chrome&&e.kind==="weather"&&(T.chrome.showWeather=!1),T.chrome&&e.kind==="clock"&&(T.chrome.showClock=T.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,s=this.page;if(!e||!s)return i`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let d=this.canEdit,g=this.singleDashboard||!d&&this.hsUseOverview(s),m=!g,b=s.widgets.find(D=>D.kind==="building"),v=et(e),I=this.singleDashboard?{...v,items:(e.navigation?.items??[]).filter(D=>D.action.kind!=="page"||D.action.pageId===s.id)}:v,A=this.frameSize,K=this._frameScale,W=this.editing?`width:${A.width*K}px;height:${A.height*K}px;--frame-width:${A.width}px;--frame-height:${A.height}px;--frame-scale:${K}`:"";return i`<div class="root ${d?"editing":""}" style=${Ze(this.hsColor)}>
      ${this.editing?i`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?i`<select aria-label="Vorschauformat" .value=${this._device} @change=${D=>this._device=D.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:l}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:l}
      ${this._error?i`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:l}
      ${d?i`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(D=>i`<button class=${D===this._device?"active":""} @click=${()=>this._device=D}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[D]}</button>`)}</div>`:l}
      <main>
        <div class="workspace ${this.editing?d?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${W}>
          <div class="display-frame ${this.editing?this.device:""} ${m?"free-view":""}">
            ${m?this.hsFreeHeader(s):l}
            <div class="display-body nav-${I.position}">
          <div class="canvas ${m&&this.hsAutoStack(s)&&!d?"stacked":""} ${m&&d&&this._grid?"grid-on":""}" @pointerdown=${()=>{m&&d&&(this._selected="",this._inspectorTab="cards")}}>
            ${g?i`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${s} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:$(s.widgets,D=>D.id,D=>{let c=we(D,this.device);return i`<article class=${"widget widget-"+D.kind+" "+(D.transparent?"transparent ":"")+(d&&D.id===this._selected?"selected":"")} style=${`left:calc(${c.x}% + var(--hs-gap,0px));top:calc(${c.y}% + var(--hs-gap,0px));width:calc(${c.width}% - 2 * var(--hs-gap,0px));height:calc(${c.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${D.appearance?.background??"var(--hs-panel)"} ${Math.round((D.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${D.appearance?.color??"var(--hs-fg)"};--studio-radius:${D.appearance?.radius??20}px;--studio-font:${D.appearance?.fontScale??1}`} @pointerdown=${y=>{d&&(y.stopPropagation(),this._selected=D.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(D)}
              ${d?i`<button class="drag" aria-label="Element verschieben" @pointerdown=${y=>this.begin(y,D,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${D.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${y=>this.begin(y,D,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:l}
            </article>`})}
            ${d&&!s.widgets.length?i`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:l}
          </div>
          ${this.renderNavigation(I)}
          </div>
          </div>
          </div>
        </div>
        ${d?i`<div class="side-grip" @pointerdown=${D=>this.resizeSide(D)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([D,c])=>i`<button class=${this._inspectorTab===D?"active":""} @click=${()=>this._inspectorTab=D}>${c}</button>`)}</div>${this._inspectorTab==="page"?this.dashboardSettings(s,e,b):this._inspectorTab==="cards"?i`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${q.filter(([D])=>!this.singleDashboard||["clock","weather"].includes(D)&&!s.widgets.some(c=>c.kind===D)).map(([D,c])=>i`<button @click=${()=>this.add(D)}><ha-icon icon=${"mdi:"+x[D]}></ha-icon><span>${c}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${s.widgets.map(D=>i`<button class="layer-row" @click=${()=>{this._selected=D.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+x[D.kind]}></ha-icon>${D.title}</button>`)} `:this.inspector()}</aside>`:l}
      </main>
    </div>`}static styles=[pe(h),h`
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
    .info-preview{display:grid;gap:10px;padding:10px;border:1px solid #30465a;border-radius:12px;background:#0b1521}
    .info-preview-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:5px;font-size:12px}
    .info-preview-head small{font-size:10px;color:#a6bacb}
    .info-preview-card{justify-self:center}
    .info-anchor-note{color:#9ddcd2}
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

   `]}customElements.get(o+"-dashboard-editor")||customElements.define(o+"-dashboard-editor",p);class u extends p{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(o+"-dashboard-panel")||customElements.define(o+"-dashboard-panel",u);class S extends p{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(o+"-dashboard-card")||customElements.define(o+"-dashboard-card",S)}function it(a,i){let h=(i.angle+(a.rotation??0))*Math.PI/180,l=a.diameter/2+.1;return{x:a.x+Math.sin(h)*l,z:a.z+Math.cos(h)*l,y:a.y+a.height*i.height/100+(a.kind==="solar_thermal"?Math.cos(i.angle*Math.PI/180)*l*Math.tan((a.pitch??0)*Math.PI/180):0),port:a.id+":"+i.id}}function ot(a,i){if(!a.length)return null;let h=a.slice(1).map(($,_)=>Math.hypot($.x-a[_].x,$.y-a[_].y,$.z-a[_].z)),l=Math.min(1,Math.max(0,Number.isFinite(i)?i:0))*h.reduce(($,_)=>$+_,0);for(let $=0;$<h.length;$++){let _=h[$];if(_>1e-9&&l<=_+1e-9){let E=a[$],w=a[$+1],M=Math.min(1,l/_);return{x:E.x+(w.x-E.x)*M,y:E.y+(w.y-E.y)*M,z:E.z+(w.z-E.z)*M,dx:(w.x-E.x)/_,dy:(w.y-E.y)/_,dz:(w.z-E.z)/_}}l-=_}return{...a[a.length-1],dx:0,dy:1,dz:0}}var ct=a=>JSON.stringify([a.plan,a.floor,a.tank,a.port]);function at(a,i){let h={ports:[],tanks:[],rooms:[],local:[]},l=[{id:"main",building:a,site:{on:!0,x:0,y:0,rot:0}},...i.filter($=>$.site?.on&&$.building)];for(let $ of l){if(!$.building||!$.site)continue;let _=$.site,E=_.rot*Math.PI/180,w=Math.cos(E),M=Math.sin(E),R=(z,C)=>({x:z*w-C*M+_.x,z:z*M+C*w+_.y});for(let z of $.building.floors){for(let N of z.rooms??[])h.rooms.push({plan:$.id,floor:z.id,name:N.name,points:N.points.map(([B,q])=>R(B,q))});let C=new Map;for(let N of z.thermal?.tanks??[]){let B={...R(N.x,N.z),plan:$.id,floor:z.id,floorName:z.name,tank:N.id,name:N.name,kind:N.kind??"storage",diameter:N.diameter,elevation:z.elevation,y:z.elevation+N.y,ports:[]};for(let q of N.ports??[]){let x={plan:$.id,floor:z.id,tank:N.id,port:q.id},k=it(N,q),H=k.y,f={...R(k.x,k.z),y:z.elevation+H},t={ref:x,key:ct(x),point:f,role:q.role,name:q.name,tankName:N.name,floorName:z.name,height:q.height,angle:((q.angle+(N.rotation??0)-_.rot)%360+360)%360,localHeight:H};h.ports.push(t),B.ports.push(t),C.set(N.id+":"+q.id,f)}h.tanks.push(B)}for(let N of z.thermal?.pipes??[])h.local.push({role:N.role,points:N.points.map(B=>(B.port?C.get(B.port):void 0)??{...R(B.x,B.z),y:z.elevation+B.y})})}}return h}function Vt(a){let i,h=Se({...a,icon:l=>i(l)});i=Ve({...a,weatherNames:h.weatherNames,hsHeatCatalog:at,hsPipeAt:ot}),tt({...a,...h,icon:i,prefix:"hs3d"})}export{Vt as registerDashboard};
