function Ae({LitElement:o,html:i,css:r,nothing:l,weatherEntity:w,icon:y}){var D={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function S(p){let m=p.flatMap(e=>[e.temperature,e.templow]).filter(Number.isFinite),k=m.length?Math.min(...m):0,s=m.length?Math.max(...m):1;return{min:k,span:Math.max(1,s-k)}}function I(p){return D[p]?.[0]??"weather-cloudy-alert"}function A(p){return/sunny|partlycloudy/.test(p??"")?"sun":/rain|lightning|hail/.test(p??"")?"rain":/snow/.test(p??"")?"snow":"cloud"}class $ extends o{static properties={hass:{attribute:!1},widget:{attribute:!1},_forecasts:{state:!0}};constructor(){super(),this._forecasts={},this._key="",this._generation=0,this._unsubs=[]}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.stopForecasts(),super.disconnectedCallback()}stopForecasts(){this._generation++;for(let m of this._unsubs)Promise.resolve().then(()=>m()).catch(()=>{});this._unsubs=[],this._key=""}updated(){let m=this.widget?.entityId||this.hass&&w(this.hass),k=this.hass?.connection,s=m&&this.hass?.states?.[m];if(!m||!k||!s){this._key&&this.stopForecasts(),Object.keys(this._forecasts).length&&(this._forecasts={});return}let e=Number(s.attributes?.supported_features??0),n=m+":"+e;if(n===this._key&&k===this._conn)return;this.stopForecasts(),this._conn=k,this._key=n,this._forecasts={};let c=this._generation;for(let[g,b]of[["daily",1],["hourly",2]])e&&!(e&b)||Promise.resolve().then(()=>k.subscribeMessage(f=>{if(c===this._generation&&this.isConnected){let v=f?.forecast??f?.event?.forecast;Array.isArray(v)&&(this._forecasts={...this._forecasts,[g]:v})}},{type:"weather/subscribe_forecast",entity_id:m,forecast_type:g})).then(f=>{if(c!==this._generation||!this.isConnected)return f();this._unsubs.push(f)}).catch(()=>{})}render(){let m=this.widget??{},k=m.entityId||this.hass&&w(this.hass),s=k&&this.hass?.states?.[k],e=s?.attributes??{},n=s?.state??"",c=this.hass?.language||"de",g=e.temperature_unit??"\xB0C",b=(P,u="\xB0")=>Number.isFinite(P)?Math.round(P)+u:"\u2013",f=P=>customElements.get("ha-icon")?i`<ha-icon class=${"wx-icon "+A(P)} icon=${"mdi:"+I(P)}></ha-icon>`:i`<span class="wx-icon symbol">${y(/rain|pour|hail|lightning/.test(P)?"rain":P==="sunny"?"sun":"cloud")}</span>`,v=(P,u)=>{let _=new Date(P);return Number.isFinite(_.getTime())?_.toLocaleString(c,u):"\u2013"},z=(this._forecasts.daily??[]).slice(0,5),C=(this._forecasts.hourly??[]).slice(0,6),q=S(z),R=Number.isFinite(e.temperature);return i`<section class="wx-card">${m.showTitle!==!1?i`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:l}<div class="current">${f(n)}<div class="reading"><strong>${R?b(e.temperature):"\u2013"}</strong><span>${D[n]?.[1]??"Keine Wetterdaten"} ${R&&g!=="\xB0C"?g:""}</span></div></div><div class="meta">${Number.isFinite(e.humidity)?i`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(e.humidity)} %</span>`:l}${Number.isFinite(e.wind_speed)?i`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${e.wind_speed} ${e.wind_speed_unit??""}</span>`:l}</div>
 ${C.length?i`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${C.map(P=>i`<div><span>${v(P.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${f(P.condition)}<b>${b(P.temperature)}</b></div>`)}</div></div>`:l}
 ${z.length?i`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${z.map(P=>{let u=P.temperature,_=P.templow,T=Number.isFinite(u)&&Number.isFinite(_),W=Math.min(_,u),O=Math.max(_,u),j=T?Math.max(0,Math.min(100,(W-q.min)/q.span*100)):0,F=T?Math.max(0,Math.min(100-j,(O-W)/q.span*100)):0;return i`<div class="day"><span>${v(P.datetime,{weekday:"short"})}</span>${f(P.condition)}<b class="low">${b(_)}</b><div class="track">${T?i`<i style=${"left:"+j+"%;width:"+F+"%"}></i>`:l}</div><b>${b(u)}</b></div>`})}</div>`:l}</section>`}static styles=r`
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


 `}customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",$);var E=class extends o{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return i`<div class="native-host"></div>${this._error?i`<p>${this._error}</p>`:l}`}updated(){this.card&&(this.card.hass=this.hass);let p=JSON.stringify(this.config);p!==this.key&&(this.key=p,this.build())}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,this.renderRoot.querySelector(".native-host")?.replaceChildren(),super.disconnectedCallback()}async build(){let p=++this.generation;this._error="";let m=this.renderRoot.querySelector(".native-host");if(m){m.replaceChildren(),this.card=void 0;try{let k=window.loadCardHelpers;if(!k)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let s=await(await k()).createCardElement(this.config);if(p!==this.generation||!this.isConnected)return;this.card=s,s.hass=this.hass,m.append(s)}catch(k){p===this.generation&&(this._error=String(k.message??k))}}}static styles=r`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",E);function N(p,m,k){return k==="desktop"||k==="tablet"||k==="phone"?k:p==="auto"?m:p??"tablet"}function M(p,m,k){return Number.isFinite(p)&&k>m?Math.max(0,Math.min(100,(p-m)/(k-m)*100)):0}function B(p){let m=JSON.parse(p);if(!m||typeof m!="object"||Array.isArray(m)||typeof m.type!="string"||!m.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(m.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return m}var L=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],H=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],K={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},x=p=>L.find(([m])=>m===p)?.[1]??p,t=()=>"w_"+Math.random().toString(36).slice(2,12),a=p=>String(p?.message??p),h=p=>p.callWS({type:"homestudio/dashboard/get"}),d=class extends o{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let p=Math.floor(this.clientHeight);p>100&&(this._height=p)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return i`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let p=this.widget,m=this.renderRoot.querySelector("homestudio-card");if(!p||!m?.setConfig)return;let k={type:"custom:homestudio-card",plan:p.planId||"main",floor:p.floorId||void 0,rooms:p.roomIds?.length?p.roomIds:void 0,roof:p.showRoof!==!1,plain:p.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...p.view,idle_return:p.view?.idle_return??300,studio_start_floor:p.view?.start_floor??null,weather:p.view?.weather!==!1,studio_weather:!0},s=JSON.stringify(k);s!==this.key&&(m.setConfig(k),this.key=s)}static styles=r`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};return customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",d),{forecastRange:S,weatherNames:D,loadLayout:h,errorText:a,resolveProfile:N,gaugePercent:M,parseCardConfig:B,widgetId:t,widgetTitle:x,widgetKinds:L,widgetIcons:K,viewFlags:H}}var pe=(o,i,r)=>Math.min(r,Math.max(i,Math.round(o*10)/10));function re(o){let i=pe(o.w,10,100),r=pe(o.h,5,100);return{x:pe(o.x,0,100-i),y:pe(o.y,0,100-r),w:i,h:r}}function ue(o){return`left:${o.x}%;top:${o.y}%;width:${o.w}%;height:${o.h}%`}function Re(o,i,r){if(o.button!==0||!o.isPrimary)return;let l=o.currentTarget,w=l.parentElement.getBoundingClientRect(),y=o.target.closest(".info-handle");if(!w.width||!w.height)return;l.setPointerCapture(o.pointerId);let D=i,S=A=>{if(A.pointerId!==o.pointerId)return;let $=100*(A.clientX-o.clientX)/w.width,E=100*(A.clientY-o.clientY)/w.height;D=re(y?{...i,w:Math.min(100-i.x,i.w+$),h:Math.min(100-i.y,i.h+E)}:{...i,x:i.x+$,y:i.y+E}),l.style.cssText=ue(D)},I=A=>{A.pointerId===o.pointerId&&(l.onpointerup=l.onpointercancel=l.onlostpointercapture=l.onpointermove=null,A.type==="pointerup"?r(D):l.style.cssText=ue(i))};l.onpointermove=S,l.onpointerup=l.onpointercancel=l.onlostpointercapture=I}var ft=["solar-power","solar-panel","weather-sunny","flash","battery","transmission-tower","home-lightning-bolt","lightbulb","thermometer","fire","water","water-percent","heat-pump","radiator","power","power-plug","fan","chart-line","car-electric","ev-station","information-outline","home","garage","pool"];function $e(o,i){let r=(o+" "+(i?.attributes?.friendly_name??"")).toLowerCase(),l=/solar|pv|photovoltaik/.test(r)?"solar-power":/akku|speicher|batter/.test(r)?"battery":/temper|temp|wärme/.test(r)?"thermometer":/licht|light/.test(r)?"lightbulb":/netz|grid/.test(r)?"transmission-tower":/verbrauch|strom|energy|leistung|power/.test(r)?"flash":"";return[...new Set([i?.attributes?.icon,l&&"mdi:"+l,...ft.map(w=>"mdi:"+w)].filter(w=>/^mdi:[a-z0-9-]{1,80}$/.test(w)))]}function fe(o,i){let r=o?.state;if(r==null||r==="unavailable"||r==="unknown"||r==="")return"\u2014";let l=String(r);if(/^-?\d+(\.\d+)?$/.test(l)&&Number.isFinite(Number(r))){let w=Math.min(8,l.split(".")[1]?.length??0);l=Number(r).toLocaleString(i||"de-DE",{minimumFractionDigits:w,maximumFractionDigits:w})}return[l,o.attributes?.unit_of_measurement].filter(Boolean).join(" ")}function Fe(o,i,r,l,{width:w,height:y,top:D,bottom:S,dock:I,bars:A=[]},$){if(o<0||o>w||i<0||i>y)return null;let E=Math.min(D+8,Math.max(4,y-l-4))+l,N=Math.max(E,Math.min(y-4,S-4)),M=(a,h,d)=>Math.min(h,Math.max(a,d)),B=(a,h)=>({x:M(r/2+4,w-r/2-4,a),y:M(E,N,h),w:r,h:l}),L=B(o,i),H=(I?[...A,I]:A).map(a=>({x:(a.left+a.right)/2,y:a.bottom,w:a.right-a.left,h:a.bottom-a.top}));H.push(...$);let K=(a,h)=>Math.abs(a.x-h.x)<(r+h.w)/2+5&&a.y>h.y-h.h-5&&a.y-l<h.y+5,x=null,t=1/0;for(let a of H)if(K(L,a))for(let h of[B(o,a.y-a.h-8),B(o,a.y+l+8),B(a.x-(r+a.w)/2-8,i),B(a.x+(r+a.w)/2+8,i)]){let d=Math.hypot(h.x-o,h.y-i);d<t&&!H.some(p=>K(h,p))&&(x=h,t=d)}return x??L}function ne(o){let i=o.columns,r=new Set,l=[];for(let w of o.rows){let y=Math.min(i,w.span??(w.type==="chart"?i:1)),D=I=>I>=0&&I+y<=36&&I%i+y<=i&&Array.from({length:y},(A,$)=>I+$).every(A=>!r.has(A)),S=Number.isInteger(w.slot)&&D(w.slot)?w.slot:-1;if(S<0){for(let I=0;I<36;I++)if(D(I)){S=I;break}}if(S<0)return ne({...o,rows:o.rows.map(({slot:I,...A})=>A)});for(let I=0;I<y;I++)r.add(S+I);l.push({row:w,slot:S,span:y})}return{cells:l,used:r,rows:Math.max(1,...l.map(w=>Math.floor(w.slot/i)+1))}}function _e(o,i,r){let{cells:l}=ne(o),w=l.find(E=>E.row.id===i);if(!w||!Number.isInteger(r)||r<0||r>=36)return o.rows;let y=o.columns,D=Math.min(r,Math.floor(r/y)*y+y-w.span),S=l.find(E=>E.row.id!==i&&D<E.slot+E.span&&D+w.span>E.slot),I={...w.row,slot:D},A=l.filter(E=>E.row.id!==i).map(E=>({...E.row,slot:E===S?w.slot:E.slot})),$=ne({...o,rows:[I,...A]});return o.rows.map(E=>({...E,slot:$.cells.find(N=>N.row.id===E.id)?.slot??E.slot}))}function ge(o){return o`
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
    .info-card{position:relative;display:flex;flex-direction:column;height:var(--info-height);min-height:46px;max-height:100%}
    .info-card .info-title{flex-shrink:0}
    .info-card .info-content{min-height:0;overflow:auto;scrollbar-width:thin;flex:1 1 auto}
    .info-card[data-tap]{padding-right:29px}
    .info-pin[data-tap]{cursor:pointer}
    .info-pin[data-tap]:focus-visible{outline:2px solid var(--info-accent)}
    .info-card .info-chevron{position:absolute;right:15px;top:50%;width:8px;height:8px;transform:translateY(-50%) rotate(45deg);border:solid currentColor;border-width:2px 2px 0 0;opacity:.72;pointer-events:none}
    .info-card[data-simple]{border-radius:22px;padding:8px 14px;background:linear-gradient(120deg,#ffffff15,#ffffff05),var(--info-bg);border:1px solid #ffffff36;box-shadow:0 4px 12px #0003,inset 0 1px 0 #ffffff19;backdrop-filter:blur(15px) saturate(112%)}
    .info-card[data-simple][data-tap]{padding-right:30px}
    .info-card[data-simple] .info-cell{border:0;padding:0;background:none}
    .info-card[data-simple] .info-cell span{gap:0}
    .info-card[data-simple] .info-cell small{font-size:1em;line-height:1.2;font-weight:550;opacity:.84}
    .info-card[data-simple] .info-cell b{font-size:1.48em;line-height:1.14;font-weight:730;letter-spacing:-.025em}
    .info-card[data-free] .info-content{display:block;position:relative;overflow:hidden}
    .info-card[data-free] .info-cell{position:absolute;min-height:0}
    .info-preview-card[data-free] .info-cell{touch-action:none;cursor:move;user-select:none}
    .info-preview-card[data-free] .info-cell[data-selected]{z-index:1}
    .info-handle{position:absolute;bottom:0;right:0;width:18px;height:18px;cursor:nwse-resize;background:linear-gradient(135deg,transparent 55%,var(--info-accent) 56% 66%,transparent 67% 72%,var(--info-accent) 73%)}
  `}function We(o){return o.roof?.group.visible?o.roof.parts.flatMap(i=>i.group.children.filter(r=>r.isMesh&&(r.material===o.roof.solid||r.material===o.roof.glass||r.material===o.roof.live))):[]}function gt(o,i){return o.roof?.parts.find(r=>i.roofKey?r.faces.includes(i.roofKey):r.floorId===i.floor)}var Be=new WeakMap;function mt(o,i){if(!o.roof||i.floor||!o.rayAt)return null;let r=Be.get(o);(!r||r.roof!==o.roof)&&(r={roof:o.roof,pins:new Map},Be.set(o,r));let l=[i.id,i.x,i.y,i.z].join("|");if(r.pins.has(l))return r.pins.get(l);let w=o.rayAt(0,0),y=null,D=.85;for(let S of o.roof.parts){let I=S.group.children.find($=>$.isMesh&&$.material===o.roof.solid);if(!I)continue;S.group.updateWorldMatrix(!0,!0);let A=S.group.position.y-S.rest;w.ray.origin.set(i.x,i.y+A+100,i.z),w.ray.direction.set(0,-1,0);for(let $ of w.intersectObject(I,!1)){let E=Math.abs($.point.y-A+.65-i.y);E<D&&(y=S,D=E)}}return r.pins.size>=96&&r.pins.clear(),r.pins.set(l,y),y}function qe(o,i){let r=i.attachment==="roof"?gt(o,i):i.attachment==="auto"?mt(o,i):null;if(r||i.attachment==="roof"){let w=!!r&&!!o.roof?.group.visible&&r.group.visible!==!1;return{visible:w,y:i.y+(r?r.group.position.y-r.rest:0),roof:!0,fade:w?Math.min(1,o.roofShown?.()??1):0}}let l=i.floor?o.floorMap.get(i.floor):null;return{visible:!i.floor||!!l?.group.visible,y:i.y+(l?.y??0),roof:!1,fade:1}}function le(o,i,r){let l=o?.viewer,w=o?.card;if(!l||!w)return null;let y=r&&l.roof?.parts.find(E=>E.group.children.includes(r.object)),D=r&&l.floors?.find(E=>E.floorMesh===r.object),S=y?.floorId??D?.floor.id??w._floorId??w._config.floor??"",I=l.floorMap.get(S),A=i??l.controls.view.target,$=y?y.group.position.y-y.rest:I?.y??0;return{scene:o.widget.planId??"main",building:w.hsPlan??"",floor:S,attachment:y?"roof":S?"floor":"world",roofKey:y?.faces[0]??"",x:Math.round(A.x*100)/100,y:Math.round((A.y-$+.65)*100)/100,z:Math.round(A.z*100)/100}}var Oe={pin:"Kompakter Pin",card:"Infokarte"},He={all:"In allen Ansichten",overview:"Geb\xE4ude / Grundst\xFCck",floor:"Nur Etagen / R\xE4ume",heat:"Nur W\xE4rme-Fokus",normal:"Au\xDFerhalb W\xE4rme-Fokus"},me={value:"Sensorwert",button:"Schaltfl\xE4che",chart:"24-Stunden-Verlauf",icon:"Symbol / Text"},Me=/^mdi:[a-z0-9-]{1,80}$/,Le=/^[a-z0-9_]+\.[a-z0-9_]+$/,Y=(o,i,r,l)=>Number.isFinite(o)?Math.max(i,Math.min(r,o)):l,ze=(o,i)=>/^#[\da-f]{6}$/i.test(o??"")?o:i,Ke=/^(light|switch|fan|input_boolean)\./,je=(o,i)=>o==="toggle"&&Ke.test(i)?"toggle":o==="scene"&&typeof i=="string"&&i.startsWith("scene.")?"scene":"more-info",Ie=()=>Math.random().toString(36).slice(2,12);function de(o){return(Array.isArray(o?.infoPins)?o.infoPins:[]).slice(0,24).filter(i=>i&&typeof i.id=="string").map(i=>({id:i.id,title:String(i.title??"Info").slice(0,120),icon:Me.test(i.icon)?i.icon:"",scene:i.scene??"site",building:i.building??"",floor:i.floor??"",attachment:["world","floor","roof","auto"].includes(i.attachment)?i.attachment:"auto",roofKey:typeof i.roofKey=="string"?i.roofKey.slice(0,200):"",x:Y(i.x,-1e5,1e5,0),y:Y(i.y,-1e5,1e5,0),z:Y(i.z,-1e5,1e5,0),kind:i.kind==="pin"?"pin":"card",visibility:Object.prototype.hasOwnProperty.call(He,i.visibility)?i.visibility:"overview",distance:Y(i.distance,0,200,45),width:Y(i.width,120,420,210),opacity:Y(i.opacity,15,100,88),layout:i.layout==="free"?"free":"grid",height:Y(i.height,0,600,0),tap:["none","details","energy"].includes(i.tap)?i.tap:i.kind==="pin"?"details":"none",size:Y(i.size,80,140,100),columns:Y(Math.round(i.columns),1,3,1),background:ze(i.background,"#172731"),accent:ze(i.accent,"#a7e8db"),foreground:ze(i.foreground,"#edf5f7"),iconPosition:i.iconPosition==="top"?"top":"left",occlusion:i.occlusion!==!1,rows:(Array.isArray(i.rows)?i.rows:[]).slice(0,12).filter(r=>r&&typeof r.id=="string").map(r=>({id:r.id,type:Object.prototype.hasOwnProperty.call(me,r.type)?r.type:"value",entity:Le.test(r.entity)?r.entity:"",label:String(r.label??"").slice(0,120),icon:Me.test(r.icon)?r.icon:"",...r.box&&["x","y","w","h"].every(l=>Number.isFinite(r.box[l]))?{box:re(r.box)}:{},action:je(r.action,r.entity??""),...Number.isInteger(r.slot)?{slot:Y(r.slot,0,35,0)}:{},...Number.isInteger(r.span)?{span:Y(r.span,1,3,1)}:{},iconPosition:["left","top","none"].includes(r.iconPosition)?r.iconPosition:"inherit"}))}))}function Ge(o,{scene:i,building:r,floor:l,group:w,heat:y}){return o.scene!==i||o.distance===0||o.building&&r&&o.building!==r||o.attachment!=="roof"&&o.floor&&l&&o.floor!==l&&!w?.has(o.floor)?!1:o.visibility==="all"||o.visibility==="overview"&&!l||o.visibility==="floor"&&!!l||o.visibility==="heat"&&y||o.visibility==="normal"&&!y}function Pe(o){let i=(Array.isArray(o)?o:[]).flatMap((I,A)=>{let $=I.s??I.state,E=Number($),N=I.lu??I.lc??I.last_updated??I.last_changed;if($==null||$===""||!Number.isFinite(E))return[];let M=typeof N=="number"?N:Date.parse(N);return[{n:E,t:Number.isFinite(M)?M:A}]});if(i.length<2)return"";let r=1/0,l=-1/0;for(let I of i)r=Math.min(r,I.n),l=Math.max(l,I.n);let w=i[0].t,y=i.at(-1).t-w||1,D=l-r||1,S=Math.max(1,Math.ceil(i.length/72));return i.filter((I,A)=>A%S===0||A===i.length-1).map(I=>[Math.round(Y((I.t-w)/y,0,1,0)*120),l===r?17:Math.round(30-(I.n-r)/D*26)].join(",")).join(" ")}function De(o,i,r,l){o.edit(w=>{let y=w.pages.find(D=>D.id===i.id);y.chrome={...y.chrome,infoPins:de(y.chrome).map(D=>D.id===r?{...D,...l}:D)}})}function Ve(o,i,r,l){let w=de(l.chrome),y=()=>r.renderRoot.querySelector("homestudio-overview"),D=s=>r.edit(e=>{let n=e.pages.find(c=>c.id===l.id);n.chrome={...n.chrome,infoPins:s}}),S=(s,e)=>De(r,l,s.id,e),I=(s,e)=>Object.entries(s).map(([n,c])=>o`<option value=${n} ?selected=${e===n}>${c}</option>`),A=(s,e,n,c="")=>o`<label>${s}<input maxlength="120" .value=${e} placeholder=${c} @change=${g=>n(g.target.value.trim())}></label>`,$=(s,e,n,c,g,b)=>o`<label>${s}<input type="number" min=${n} max=${c} step=${g} .value=${String(e)} @change=${f=>{let v=f.target.valueAsNumber;Number.isFinite(v)?b(Y(v,n,c,e)):f.target.value=String(e)}}></label>`,E=(s,e,n,c)=>o`<label>${s}<select @change=${g=>c(g.target.value)}>${I(e,n)}</select></label>`,N=(s,e,n)=>o`<label>Entität<input list="hs-info-entities" .value=${e.entity} placeholder="sensor.pv_leistung" @change=${c=>{let g=c.target.value.trim();!g||Le.test(g)?n({entity:g,action:je(e.action,g)}):c.target.value=e.entity}}></label>`,M=w.find(s=>s.id===r._infoSelected)??w[0],B=r._infoTab??"content",L=s=>{r._infoTab=s,r.requestUpdate()},H=s=>{r._infoRow=s.id,L("content")},K=s=>{r._infoSelected=s.id,r._infoPlacement=s.id,y()?.requestUpdate(),r.requestUpdate()},x=s=>S(M,s),t=(s,e,n,c)=>{let g=$e(e+" "+n,r.hass?.states?.[n]);return o`<label>Symbol<input list="hs-mdi" placeholder="mdi:solar-power" .value=${s} @change=${b=>{let f=b.target.value.trim();!f||Me.test(f)?c(f):b.target.value=s}}></label><div class="info-icons">${g.slice(0,6).map(b=>o`<button title=${b} aria-label=${b} aria-pressed=${s===b} @click=${()=>c(s===b?"":b)}><ha-icon icon=${b}></ha-icon></button>`)}</div>`},a=M?.rows.find(s=>s.id===r._infoRow)??M?.rows[0],h=(s,e)=>x({rows:M.rows.map(n=>n.id===s.id?{...n,...e}:n)}),d=s=>{let e={id:Ie(),type:s,entity:"",label:"",icon:s==="icon"?"mdi:flash":"",action:"more-info"};r._infoRow=e.id,x({rows:[...M.rows,e]})},p=s=>{let e=le(y());if(!e)return;let n=de({infoPins:[{id:Ie(),title:s?"PV":"Infokarte",visibility:e.floor?"floor":"overview",...e,...s?{kind:"pin",width:152,height:60,tap:"energy",background:"#383532",opacity:64,rows:[{id:Ie(),type:"value",entity:""}]}:{}}]})[0];D([...w,n]),r._infoRow="",r._infoTab="content",K(n)},m=w.length<24&&!!y()?.viewer,k=M?.layout==="free";return o`<section class="prefs info-editor">
    <div class="info-adds"><button class="primary" data-info-add ?disabled=${!m} @click=${()=>p(!1)}>＋ Infokarte</button>
      <button data-info-pv ?disabled=${!m} @click=${()=>p(!0)}>＋ PV-Pin</button></div>
    <datalist id="hs-mdi">${$e("").map(s=>o`<option value=${s}></option>`)}</datalist>
    <datalist id="hs-info-entities">${Object.keys(r.hass?.states??{}).sort().map(s=>o`<option value=${s}>${r.hass.states[s].attributes?.friendly_name??s}</option>`)}</datalist>
    ${M?o`<select aria-label="Infokarte auswählen" @change=${s=>{r._infoSelected=s.target.value,r._infoPlacement=null,r._infoRow="",y()?.requestUpdate(),r.requestUpdate()}}>${w.map((s,e)=>o`<option value=${s.id} ?selected=${s===M}>${e+1} · ${s.title||Oe[s.kind]}</option>`)}</select>
    <div class="info-config" data-info-config=${M.id}>
      ${r._infoPlacement===M.id?o`<div class="info-placement-note">Im Modell auf Dach oder Boden tippen. <button @click=${()=>{r._infoPlacement=null,y()?.requestUpdate(),r.requestUpdate()}}>Abbrechen</button></div>`:i}
      <div class="info-preview">
        ${Ze(o,i,M,{hass:r.hass,history:y()?.infoHistory,preview:!0,selected:a?.id,selectRow:H,resize:(s,e)=>{H(s),h(s,{box:e})},move:(s,e)=>x({rows:_e(M,s,e)})})}
      </div>
      <div class="info-tabs">${Object.entries({content:"Inhalt",design:"Design",place:"Position"}).map(([s,e])=>o`<button data-info-tab=${s} aria-pressed=${B===s} @click=${()=>L(s)}>${e}</button>`)}</div>
      <div class="info-form" ?hidden=${B!=="content"}>
        ${A("Titel",M.title,s=>x({title:s}))}
        ${E("Klick auf Karte",{none:"Keine Aktion",details:"Entit\xE4tsdetails",energy:"Energie \xF6ffnen"},M.tap,s=>x({tap:s}))}
        <select aria-label="Inhalt hinzufügen" ?disabled=${M.rows.length>=12} @change=${s=>{s.target.value&&d(s.target.value),s.target.value=""}}>
          <option value="">＋ Inhalt hinzufügen</option>${I(me,"")}
        </select>
        ${a?o`<select aria-label="Element bearbeiten" @change=${s=>H(M.rows.find(e=>e.id===s.target.value))}>
          ${M.rows.map((s,e)=>o`<option value=${s.id} ?selected=${s===a}>${e+1} · ${s.label||s.entity||me[s.type]}</option>`)}
        </select>`:i}
        ${M.rows.map((s,e)=>{let n=f=>h(s,f),c=ne(M).cells.find(f=>f.row.id===s.id),g=Ue(M,c),b=f=>x({rows:_e(M,s.id,f)});return o`<div class="info-form info-row" ?hidden=${s!==a} data-info-row=${s.id}>
            ${E("Typ",me,s.type,f=>n({type:f}))}
            ${s.type==="icon"?i:N(M,s,n)}
            ${A("Beschriftung",s.label,f=>n({label:f}))}
            ${t(s.icon,s.label+" "+M.title,s.entity,f=>n({icon:f}))}
            ${s.type==="button"?E("Aktion",{"more-info":"Details \xF6ffnen",...Ke.test(s.entity)?{toggle:"Ein / Aus"}:{},...s.entity.startsWith("scene.")?{scene:"Szene starten"}:{}},s.action,f=>n({action:f})):i}
            <details><summary>Größe & Position</summary>
              ${E("Symbolposition",{inherit:"Wie Karte",left:"Links",top:"Oben",none:"Ausblenden"},s.iconPosition,f=>n({iconPosition:f}))}
              ${k?o`<div class="info-pair">${Object.entries({x:"Links",y:"Oben",w:"Breite",h:"H\xF6he"}).map(([f,v])=>$(v+" (%)",g[f],0,100,1,z=>n({box:re({...g,[f]:z})})))}</div>`:o`
                ${$("Breite (Spalten)",c.span,1,M.columns,1,f=>n({span:Math.round(f)}))}
                <div class="info-pair">${$("Zeile",Math.floor(c.slot/M.columns)+1,1,Math.floor(36/M.columns),1,f=>b((Math.round(f)-1)*M.columns+c.slot%M.columns))}
                ${$("Spalte",c.slot%M.columns+1,1,M.columns,1,f=>b(Math.floor(c.slot/M.columns)*M.columns+Math.round(f)-1))}</div>`}
            </details>
            <button @click=${()=>x({rows:M.rows.filter(f=>f.id!==s.id)})}>Element entfernen</button>
          </div>`})}
      </div>
      <div class="info-form" ?hidden=${B!=="design"}>
        ${E("Darstellung",Oe,M.kind,s=>x({kind:s,...s==="pin"&&M.tap==="none"?{tap:"details"}:{}}))}
        ${E("Anordnung",{grid:"Raster",free:"Frei verschieben"},M.layout,s=>x({layout:s}))}
        ${k?o`<small>Element ziehen. Am Griff unten rechts die Größe ändern.</small>`:$("Spalten",M.columns,1,3,1,s=>x({columns:Math.round(s),rows:M.rows.map(({slot:e,...n})=>n)}))}
        <div class="info-pair">${$("Breite (px)",M.width,120,420,1,s=>x({width:s}))}${$("H\xF6he (px)",M.height,0,600,1,s=>x({height:s}))}</div>
        <small>Höhe 0 passt sich dem Inhalt an.</small>
        ${t(M.icon,M.title,a?.entity??"",s=>x({icon:s}))}
        ${E("Symbole",{left:"Links",top:"Oben"},M.iconPosition,s=>x({iconPosition:s}))}
        <div class="info-pair">${$("Deckkraft (%)",M.opacity,15,100,1,s=>x({opacity:s}))}
        ${$("Schriftgr\xF6\xDFe (%)",M.size,80,140,1,s=>x({size:s}))}</div>
        <div class="numbers">${[["background","Fl\xE4che"],["accent","Akzent"],["foreground","Schrift"]].map(([s,e])=>o`<label>${e}<input type="color" .value=${M[s]} @change=${n=>x({[s]:n.target.value})}></label>`)}</div>
      </div>
      <div class="info-form" ?hidden=${B!=="place"}>
        <button data-info-place @click=${()=>K(M)}>Position im 3D-Modell wählen</button>
        <small class="info-anchor-note">${{roof:"Am Dach befestigt",floor:"An Etage befestigt",auto:"Automatische Zuordnung",world:"Feste Grundst\xFCcksposition"}[M.attachment]}</small>
        <button @click=${()=>{let s=le(y());s&&x(s)}}>Kameramitte übernehmen</button>
        <div class="numbers">${$("X (m)",M.x,-1e5,1e5,.1,s=>x({x:s}))}${$("H\xF6he Y (m)",M.y,-1e5,1e5,.1,s=>x({y:s}))}${$("Z (m)",M.z,-1e5,1e5,.1,s=>x({z:s}))}</div>
        ${E("Sichtbar",He,M.visibility,s=>x({visibility:s}))}
        ${$("Maximaler Kameraabstand (m)",M.distance,0,200,1,s=>x({distance:s}))}
        <label class="check"><input type="checkbox" .checked=${M.occlusion} @change=${s=>x({occlusion:s.target.checked})}>Durch Gebäude verdecken lassen</label>
        <button @click=${()=>{r._infoPlacement=null,D(w.filter(s=>s.id!==M.id))}}>Infokarte entfernen</button>
      </div>
    </div>`:o`<small>Wähle eine Vorlage und tippe anschließend auf die gewünschte Stelle im Modell.</small>`}
  </section>`}function Ue(o,i){let r=ne(o).rows;return i.row.box??re({x:i.slot%o.columns*100/o.columns,y:Math.floor(i.slot/o.columns)*100/r,w:100*i.span/o.columns,h:100/r})}function Ze(o,i,r,{hass:l,history:w,preview:y=!1,selected:D,selectRow:S,move:I,resize:A,disabled:$,action:E,open:N}){let M=k=>k?o`<ha-icon icon=${k}></ha-icon>`:i,{cells:B,used:L,rows:H}=ne(r),K=r.columns,x=r.layout==="free",t=!x&&r.kind==="pin"&&B.length===1&&B[0].row.type==="value",a=r.height||(x?Math.min(600,Math.max(165,H*72+46)):0),h=(k,s=1)=>`grid-column:${k%K+1}/span ${s};grid-row:${Math.floor(k/K)+1}`,d=(k,s)=>{k.preventDefault();let e=k.dataTransfer?.getData("text/plain");e&&I?.(e,s)},p=r.tap==="energy"||r.tap==="details"&&r.rows.some(k=>k.entity&&k.type!=="icon"),m=k=>{y||!p||k.target.closest("button")||k.type==="keydown"&&k.key!=="Enter"&&k.key!==" "||(k.preventDefault(),k.stopPropagation(),N?.(r,k.target.closest("[data-row-id]")?.dataset.rowId))};return o`<article class="info-card ${y?"info-preview-card":"info-pin"} ${r.kind==="pin"?"compact":"card"}" data-info-id=${r.id} ?hidden=${!y}
    ?data-simple=${t} ?data-free=${x} ?data-tap=${p} @click=${m} @keydown=${m}
    tabindex=${p&&!y&&N?"0":i} role=${p&&!y&&N?"group":i}
    aria-label=${r.title+(r.tap==="energy"?" \xB7 Energie \xF6ffnen":r.tap==="details"?" \xB7 Details \xF6ffnen":"")}
    style=${`--info-bg:${r.background}${Math.round(r.opacity*255/100).toString(16).padStart(2,"0")};--info-accent:${r.accent};--info-fg:${r.foreground};--info-width:${r.width}px;--info-size:${14*r.size/100}px;--info-cols:${t||x?1:K};--info-height:${a?a+"px":"auto"}`}>
    ${!t&&(r.title||r.icon)?o`<div class="info-title">${M(r.icon)}<strong>${r.title}</strong></div>`:i}
    <div class="info-content">${B.map(k=>{let{row:s,slot:e,span:n}=k,c=x?Ue(r,k):null,g=x?ue(c):t?"":h(e,n),b=l?.states?.[s.entity],f=(t?r.title:"")||s.label||b?.attributes?.friendly_name||s.entity||(s.type==="icon"?"":"Entit\xE4t w\xE4hlen"),v=fe(b,l?.locale?.language),z=s.iconPosition==="inherit"?r.iconPosition:s.iconPosition,C=s.type==="chart"?Pe(w?.[s.entity]):"",q=o`${z!=="none"?M(s.icon||(t?r.icon:"")):i}
        ${s.type==="icon"?f?o`<span><small title=${f}>${f}</small></span>`:i:o`<span><small title=${f}>${f}${t&&!f.endsWith(":")?":":""}</small><b title=${v}>${v}</b></span>`}
        ${s.type==="chart"?C?o`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${C} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`:o`<small>Keine Verlaufsdaten</small>`:i}`;return!y&&s.type==="button"?o`<button class="info-cell" style=${g} data-icon-pos=${z} ?disabled=${$||!s.entity} aria-label=${f} @click=${R=>{R.stopPropagation(),E?.(s)}}>${q}</button>`:o`<div class="info-cell ${s.type}" style=${g} data-icon-pos=${z} data-row-id=${s.id}
        ?data-selected=${y&&D===s.id&&!t} draggable=${y&&!x&&!t?"true":"false"}
        role=${y?"button":"presentation"} tabindex=${y?"0":"-1"} @click=${()=>y&&S?.(s)}
        @keydown=${R=>{y&&(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),S?.(s))}}
        @pointerdown=${R=>{y&&x&&Re(R,c,P=>A(s,P))}}
        @dragstart=${R=>{y&&R.dataTransfer?.setData("text/plain",s.id)}}
        @dragover=${R=>{y&&R.preventDefault()}} @drop=${R=>y&&d(R,e)}>${q}
        ${y&&x?o`<i class="info-handle"></i>`:i}</div>`})}
    ${y&&!x&&!t?Array.from({length:Math.min(36,(H+1)*K)},(k,s)=>L.has(s)?i:o`<button type="button" class="info-empty" style=${h(s)} aria-label=${"Position "+(s+1)} @click=${()=>D&&I?.(D,s)} @dragover=${e=>e.preventDefault()} @drop=${e=>d(e,s)}>+</button>`):i}
    </div>
    ${p?o`<i class="info-chevron" aria-hidden="true"></i>`:i}
  </article>`}function Xe(o,i,r,l){return l.map(w=>Ze(o,i,w,{hass:r.hass,history:r.infoHistory,disabled:r.hostPanel.canEdit||r.effective.view?.view_only===!0,open:r.hostPanel.canEdit?null:(y,D)=>r.openInfo(y,D),action:y=>r.hostPanel.runAction({kind:y.action,entityId:y.entity})}))}async function Je(o,i){let r=[...new Set(i.flatMap(y=>y.rows.filter(D=>(D.type==="chart"||o.group==="energy"&&y.tap==="energy"&&D.type==="value")&&D.entity).map(D=>D.entity)))].sort().slice(0,48),l=r.join("|"),w=Date.now();if(!(o.infoHistoryKey===l&&w-(o.infoHistoryTime??0)<3e5)&&!globalThis.document?.hidden){if(o.infoHistoryKey=l,o.infoHistoryTime=w,!r.length){o.infoHistory={};return}try{let y=await o.hass.callWS({type:"history/history_during_period",start_time:new Date(w-864e5).toISOString(),entity_ids:r,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});o.isConnected&&o.infoHistoryKey===l&&(o.infoHistory=y??{},o.requestUpdate(),o.hostPanel?.canEdit&&o.hostPanel.requestUpdate())}catch{o.isConnected&&o.infoHistoryKey===l&&(o.infoHistory={},o.requestUpdate())}}}var ee={explode:"Etagen auseinanderziehen",reset:"\xDCbersicht",roof:"Dach",furniture:"M\xF6bel",heat:"W\xE4rme",settings:"Ansicht",top:"Draufsicht wechseln",fit:"Ansicht einpassen",plus:"Vergr\xF6\xDFern",minus:"Verkleinern",search:"Suche",expand:"Kioskmodus"},Ee={...ee,home:"Haus",building:"Geb\xE4ude",floor:"Etage",grid:"Raster",sun:"Sonne",menu:"Men\xFC"},be=o=>({action:o,icon:o,label:ee[o],visible:!0,showLabel:!1}),ve={sidebarWidth:[220,380,278],headerSize:[75,130,100],headerGap:[4,36,16],headerOpacity:[0,100,72],wallTransparency:[0,100,55],roofTransparency:[0,100,6],pathOpacity:[0,100,92],floorPinDistance:[2,120,36],floorPinOpacity:[0,100,82],floorPinSize:[75,130,100],thermalBadgeDistance:[0,120,8],thermalCardDistance:[0,120,16],thermalPipeDistance:[0,120,16],dockSize:[16,32,21],dockGap:[0,20,6],dockOpacity:[0,100,80],dockBlur:[0,28,14]};function xe(o={},i=[]){let r=y=>i.some(D=>D.kind===y),l={sidebarMode:"context",showFloorPins:!0,showKiosk:!1,headerMode:"floating",headerAlign:"left",headerGlass:!0,headerShadow:!0,showTitle:!0,showGreeting:!1,greeting:"Willkommen",showClock:r("clock"),showDate:r("clock"),showWeather:r("weather"),dockPosition:"bottom",dockAlign:"center",dockDirection:"horizontal",dockShadow:!0,dockColor:"#182835",compactEffects:!1,...o};for(let[y,[D,S,I]]of Object.entries(ve))l[y]=Number.isFinite(o[y])?Math.min(S,Math.max(D,o[y])):I;["context","overview"].includes(l.sidebarMode)||(l.sidebarMode="context");let w=(y,D)=>Array.isArray(y)?y.filter(S=>S&&Object.prototype.hasOwnProperty.call(ee,S.action)).slice(0,12).map(S=>({...be(S.action),...S,icon:Object.prototype.hasOwnProperty.call(Ee,S.icon)?S.icon:S.action})):D.map(be);return l.buttons=w(o.buttons,["reset","roof","furniture","heat","settings"]),l.cameraButtons=w(o.cameraButtons,["plus","minus","top","fit"]),l}function Ye(o,i,r){let l=i.x-o.x,w=i.z-o.z,y=Math.cos(o.angle),D=Math.sin(o.angle),S=Math.max(0,Math.abs(l*y+w*D)-o.halfX),I=Math.max(0,Math.abs(w*y-l*D)-o.halfZ),A=Math.max(0,r-i.y,i.y-r-o.height);return Math.hypot(S,I,A)}function Qe(o,i,r,l,w){let y=[],D=(S,I)=>S.x-S.width/2<I.x+I.width/2+5&&S.x+S.width/2>I.x-I.width/2-5&&S.y-S.h<I.y+5&&S.y>I.y-I.h-5;for(let S of o.slice().sort((I,A)=>I.y-A.y)){let I=S.height||28,A=S.width||100,$=i-S.right>=S.left?"right":"left",E=[$,$==="left"?"right":"left"],N;for(let M of[0,-12,12,-24,24,-36,36]){for(let B of E){let L=Math.min(i-A/2-8,Math.max(A/2+8,B==="right"?S.right+A/2+10:S.left-A/2-10)),H=Math.min(l,Math.max(r+I,S.y+I/2+M)),K={...S,x:L,y:H,h:I,width:A,side:B};if(!(w&&L+A/2>w.left-4&&L-A/2<w.right+4&&H>w.top-5&&H-I<w.bottom+5)&&!y.some(x=>D(K,x))){N=K;break}}if(N)break}N&&y.push(N)}return y}var ce=o=>o.trim().normalize("NFC").toLocaleLowerCase("de"),bt=/\s+(?:[-–—]\s*)?(?:tiefer|höher|hoeher|versetzt|split[- ]?level|ebene\s*\d+)$/iu;function et(o){let i=new Set(o.map(l=>ce(l.display_level?.trim()||l.name))),r=new Map;for(let l of[...o].sort((w,y)=>w.elevation-y.elevation)){let w=l.name.trim()||"Etage",y=w.replace(bt,"").trim(),D=l.display_level?.trim()||(y!==w&&i.has(ce(y))?y:w),S=ce(D),I=r.get(S);I?(I.floors.push(l),ce(w)===S&&ce(I.primary.name)!==S&&(I.primary=l,I.name=D)):r.set(S,{name:D,primary:l,floors:[l]})}return[...r.values()]}function tt(o,i,r){if(!i||i==="main")return o.id;let l=i+":"+o.id,w=o.rooms[0];return r.find(y=>y.id===l||w&&y.rooms.some(D=>D.id===i+":"+w.id))?.id??l}function it({LitElement:o,html:i,css:r,nothing:l,indexBuilding:w,weatherEntity:y,weatherNames:D,hsHeatCatalog:S,hsPipeAt:I}){if(customElements.get("homestudio-overview"))return;let A={home:"M3 10 12 3l9 7v10H3z M9 20v-7h6v7",building:"M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",floor:"m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",room:"M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",device:"M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",sensor:"M12 3v10a4 4 0 1 1-4 4c0-1.7.8-2.9 2-3.6V3a1 1 0 1 1 2 0z",switch:"M4 8h16v8H4zM9 8v8",cover:"M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",media:"M3 5h18v13H3zM9 21h6",heat:"M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",energy:"m14 2-11 12h8l-1 8 11-12h-8z",search:"M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",back:"m14 5-7 7 7 7",next:"m9 5 7 7-7 7",close:"m6 6 12 12M6 18 18 6",explode:"m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",expand:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",shrink:"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",fit:"M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",plus:"M5 12h14M12 5v14",minus:"M5 12h14",top:"M3 5h18v14H3zM12 9v6M9 12h6",roof:"M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",furniture:"M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",settings:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",cloud:"M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",rain:"M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",menu:"M3 6h18M3 12h18M3 18h18",mark:"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"},$=x=>i`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${A[x]}></path>
    </svg>`,E=x=>String(x??"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u"),N=(x,t)=>{let a=t&&x?.states?.[t];if(!a)return"";try{if(x.formatEntityState)return x.formatEntityState(a)}catch{}return{on:"Ein",off:"Aus",unknown:"Unbekannt",unavailable:"Offline",open:"Offen",closed:"Zu"}[a.state]??[a.state,a.attributes?.unit_of_measurement].filter(Boolean).join(" ")},M=(x,t)=>{let a=1/0,h=-1/0,d=1/0,p=-1/0;for(let e of x.rooms)for(let[n,c]of e.points)a=Math.min(a,n),h=Math.max(h,n),d=Math.min(d,c),p=Math.max(p,c);if(!Number.isFinite(a))return null;let m=(a+h)/2,k=(d+p)/2,s=(t?.rot??0)*Math.PI/180;return{x:m*Math.cos(s)-k*Math.sin(s)+(t?.x??0),z:m*Math.sin(s)+k*Math.cos(s)+(t?.y??0),y:x.elevation+x.height+1,halfX:(h-a)/2,halfZ:(p-d)/2,angle:s,elevation:x.elevation,height:x.height}};function B(x,t,a){let h=t.filter(m=>m&&Number.isFinite(m.x)&&Number.isFinite(m.z));if(!h.length)return[];let d=m=>I(h,m),p=x.name||{supply:"Vorlauf",return:"R\xFCcklauf"}[x.role]||"Leitung";return[{...a,...d(.5),name:p,entity:x.entity},...(x.attachments??[]).map(m=>({...a,...d(Number.isFinite(m.position)?m.position:.5),entity:m.entity,name:m.name||m.kind||"Sensor",where:[p,a.where].join(" \xB7 ")}))]}function L(x,t){if(!x?.data.building)return[];let{data:a,watch:h}=x,d=h.all(a),p=[],m=x.roomsLocked||!!x._config.floor,k=x.isSite&&!m,s=k?a.plans.filter(e=>e.id==="main"||e.site?.on):[a.plans.find(e=>e.id===a.planId)??{id:a.planId}];for(let e of s){let n=k?d.get(e.id):x.hsShownPlan();if(!n)continue;let c=n.floors.filter(_=>(!x._config.floor||_.id===x._config.floor)&&_.rooms.some(T=>x.allowed(T.id)&&T.points.length>=3));if(!c.length)continue;let g=k?e.id:null,b=x.isSite&&m?"Grundst\xFCck":e.name||"Mein Zuhause",f={planId:g,planName:b},v=w(t,{...n,floors:c}).filter(_=>!x.roomsLocked||_.roomId&&x.allowed(_.roomId)),z=v.filter(_=>_.kind==="room"),C=et(c),q=new Map(C.flatMap(_=>_.floors.map(T=>[T.id,_.name]))),R=new Map(z.map(_=>[_.roomId,_.name])),P=_=>_===1?"1 Raum":_+" R\xE4ume",u=c.find(_=>_.elevation>=0)??c[0];p.push({...f,kind:"building",name:b,where:(C.length===1?"1 Etage":C.length+" Etagen")+" \xB7 "+P(z.length),anchor:M(c.reduce((_,T)=>_.elevation+_.height>T.elevation+T.height?_:T,u),e.id==="main"?null:e.site)});for(let _ of C){let T=_.floors.map(F=>F.id),W=Math.min(..._.floors.map(F=>F.elevation)),O=Math.max(..._.floors.map(F=>F.elevation+F.height))-W,j={..._.primary,elevation:W,height:O,rooms:_.floors.flatMap(F=>F.rooms)};p.push({...f,kind:"floor",floorId:_.primary.id,floorIds:T,name:_.name,anchor:M(j,e.id==="main"?null:e.site),where:b+" \xB7 "+P(z.filter(F=>T.includes(F.floorId)).length)})}for(let _ of c){let T=[b,q.get(_.id)].filter(Boolean).join(" \xB7 "),W=_.id;if(x.roomsLocked)continue;let O={...f,floorId:W,kind:"heat",where:T};for(let F of _.rooms){let U=z.find(G=>G.floorId===W&&G.roomId===F.id);if(!U||F.heating?.mode==="off")continue;let Z=F.heating,X=new Set([Z?.entity,...Z?.circuitEntities??[],n.settings?.homestudio_heating?.entities?.[F.id]]);for(let G of X){if(!G||G==="none"||!t.states[G])continue;let J=v.find(V=>V.entity===G&&V.floorId===W);if(J){J.heating=!0;continue}p.push({...O,x:U.x,z:U.z,y:.1,entity:G,name:t.states[G].attributes?.friendly_name||G,where:T+" \xB7 "+F.name})}}let j=new Map(S({floors:[_]},[]).ports.map(F=>[F.ref.tank+":"+F.ref.port,{...F.point,y:F.localHeight}]));for(let F of _.thermal?.tanks??[])p.push({...O,name:F.name||"Speicher",x:F.x,z:F.z,y:(F.y??0)+(F.height??1.6)/2,entity:F.top||F.middle||F.bottom,refs:[...new Set([F.top,F.middle,F.bottom,F.infoCard?.supply,F.infoCard?.return,F.infoCard?.status,F.infoCard?.rate,F.infoCard?.extra,...(F.heaters??[]).map(U=>U.entity)].filter(Boolean))]});for(let F of _.thermal?.pipes??[])p.push(...B(F,(F.points??[]).map(U=>j.get(U.port)??U),O))}for(let _ of v)p.push({...f,..._,roomName:R.get(_.roomId),levelName:q.get(_.floorId),where:[b,q.get(_.floorId),_.kind==="device"?R.get(_.roomId):null].filter(Boolean).join(" \xB7 ")})}if(k)for(let e of h.site(a)?.siteThermalPipes??[])p.push(...B(e,e.points,{kind:"heat",where:"Grundst\xFCck",world:!0,planId:null}));return p}let H={building:"Geb\xE4ude",device:"Ger\xE4te",heat:"W\xE4rme",energy:"Energie"};class K extends o{static properties={hostPanel:{attribute:!1},pageData:{attribute:!1},hass:{attribute:!1},tick:{attribute:!1},overrides:{attribute:!1},kiosk:{attribute:!1},query:{state:!0},group:{state:!0},moving:{type:Boolean},popup:{state:!0},drawer:{state:!0},selection:{state:!0},targets:{state:!0},notice:{state:!0}};constructor(){super(),this.query="",this.group="building",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.notice="",this.seq=0}get widget(){return this.pageData.widgets.find(t=>t.kind==="building")}get effective(){return this.hostPanel.effectiveWidget(this.widget)}get card(){return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card")}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.quickSearch)}disconnectedCallback(){window.removeEventListener("keydown",this.quickSearch),super.disconnectedCallback(),this.release()}quickSearch=t=>{t.defaultPrevented||t.ctrlKey||t.altKey||t.metaKey||t.key!=="/"||!this.offsetWidth||this.hostPanel?.editing||!["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)||t.composedPath().some(a=>a.isContentEditable||["textarea","select","input"].includes(a.localName))||(t.preventDefault(),this.openSearch())};release(){this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=null,this.seq++,clearTimeout(this.retry),this.viewer?.studioProject===this.project&&(this.viewer.studioProject=null),this.frameObserver?.disconnect(),this.alertObserver?.disconnect(),clearTimeout(this.resizeTimer),this.viewer=null,this.pinBounds=null,this.modelKey=null}willUpdate(t){if(t.has("pageData")){let a=JSON.stringify([this.pageData.id,this.widget.id,this.widget.planId,this.widget.floorId,this.widget.roomIds]);this.pageKey!==a&&(this.pageKey=a,this.scope=null,this.release(),this.query="",this.popup="",this.drawer=!1,this.selection=null,this.targets=[],this.group="building",this.notice="")}}sync=t=>{let a=t.detail;if(a!==this.card||!a._config?.studio_overview)return;this.tapCard!==a&&(this.tapCard?.removeEventListener("room-tap",this.tapRoom,!0),this.tapCard=a,a.addEventListener("room-tap",this.tapRoom,!0));let h=[a,a.data.building,a.data.plans,a.watch.others,a._config.floor,a._config.rooms,this.hass?.entities];if((!this.modelKey||h.some((m,k)=>m!==this.modelKey[k]))&&(this.modelKey=h,this.targets=L(a,this.hass),this.selection&&(this.selection=this.targets.find(m=>m.planId===this.selection.planId&&m.kind===this.selection.kind&&m.floorId===this.selection.floorId&&m.roomId===this.selection.roomId&&m.name===this.selection.name&&m.entity===this.selection.entity)??null),a.hsPlan&&!this.targets.some(m=>m.planId===a.hsPlan))){a.returnHome();return}let d=a.currentFloor(),p=JSON.stringify([a.hsPlan,d,a._roomId]);if(p!==this.scope){this.scope=p;let m=this.selection;if(a._roomId){let k=this.targets.find(s=>s.kind==="room"&&this.sceneRoom(s)===a._roomId&&(!d||this.sceneFloor(s)===d));k&&k!==m&&this.selectTarget(k)}else if(m&&(m.planId??null)!==(a.hsPlan??null)||m?.kind==="room"||m?.floorId&&!this.matchesLevel(m,d)||a._floorId&&(!m||m.kind==="building")){let k=a._floorId&&this.targets.find(s=>s.kind==="floor"&&(!a.hsPlan||s.planId===a.hsPlan)&&this.matchesLevel(s,d));this.selectTarget(k??this.activePlan)}this.requestUpdate()}this.attach()};attach=(t=0)=>{if(!this.isConnected)return;let a=this.card?.view3d()?.viewer;if(clearTimeout(this.retry),!a){t<60&&(this.retry=setTimeout(()=>this.attach(t+1),120));return}if(this.viewer===a)return;this.viewer&&(this.viewer.studioProject=null),this.viewer=a,a.studioProject=this.project,this.frameObserver?.disconnect(),this.alertObserver?.disconnect();let h=this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");if(h){let p=()=>this.toggleAttribute("has-alerts",h.classList.contains("hs3d-has-alerts"));this.alertObserver=new MutationObserver(p),this.alertObserver.observe(h,{attributeFilter:["class"]}),p()}let d=0;this.frameObserver=new ResizeObserver(([p])=>{if(this.positionBars(),this.layoutPins(),!p.target.classList.contains("stage"))return;let{width:m,height:k}=p.contentRect;if(!m||!k)return;let s=m/k;d&&Math.abs(s/d-1)>.18&&(clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.viewer===a&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view&&a.fit(0,!0)},160)),d=s}),this.frameObserver.observe(this.renderRoot.querySelector(".stage")),this.frameObserver.observe(this.renderRoot.querySelector(".rack")),!this.selection&&this.card.isSite&&!this.card._config.start_view&&a.fit(0,!0),a.placeGround(),a.invalidate(),this.requestUpdate()};get autoCutaway(){return!!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world&&(this.effective.view?.roof_mode??"auto")==="auto")}updated(t){if((t?.has("selection")||t?.has("drawer")||t?.has("group"))&&!this.query){let a=this.renderRoot.querySelector(".result[aria-current]");a?.offsetWidth&&a.scrollIntoView({block:"nearest",inline:"nearest"})}if(t?.has("popup")&&((this.popup?this.renderRoot.querySelector(".panelHead button"):this.popupTrigger)?.focus({preventScroll:!0}),this.popup||(this.popupTrigger=null)),this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway&&(this.lastCutaway=this.autoCutaway,this.hostPanel.requestUpdate()),t.has("selection")){let a=this.renderRoot.querySelector(".crumbs");a&&(a.scrollLeft=a.scrollWidth)}this.viewer?.setStudioOpacity((100-this.labelSettings.wallTransparency)/100,(100-this.labelSettings.roofTransparency)/100),this.positionBars(),this.layoutPins(),Je(this,this.infoItems??[])}grip(t){return this.moving?i`<button class="grip" aria-label="Leiste verschieben" data-grip=${t}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>`:l}barArea(){let t=this.renderRoot.querySelector(".hud"),a=t.getBoundingClientRect(),h=a.width/t.offsetWidth||1,d=this.hasAttribute("has-alerts")?48:6;return{scale:h,x:a.left+6*h,y:a.top+d*h,w:a.width-12*h,h:a.height-(d+6)*h}}placeBar(t,a,h){let d=t.getBoundingClientRect(),p=+(t.dataset.dx||0),m=+(t.dataset.dy||0),k=h.x+Math.max(0,h.w-d.width)*a.x/100,s=h.y+Math.max(0,h.h-d.height)*a.y/100;t.dataset.dx=String(p+(k-d.left)/h.scale),t.dataset.dy=String(m+(s-d.top)/h.scale),t.style.translate=t.dataset.dx+"px "+t.dataset.dy+"px"}positionBars(){let t=this.pageData.chrome?.positions;if(!t&&!this.hadPositions)return;this.hadPositions=!!t;let a=this.barArea();for(let h of["identity","context","camera","crumbs","dock"]){let d=this.renderRoot.querySelector("."+h);!d||this.drag?.el===d||(t?.[h]&&d.offsetWidth?this.placeBar(d,t[h],a):d.dataset.dx&&(d.style.translate="",delete d.dataset.dx,delete d.dataset.dy))}}dragBar(t){if(!t.isPrimary||t.button!==0)return;let a=t.currentTarget,h=a.parentElement,d=h.getBoundingClientRect();a.setPointerCapture(t.pointerId),this.drag={el:h,key:a.dataset.grip,id:t.pointerId,x:t.clientX-d.left,y:t.clientY-d.top}}moveBar(t){let a=this.drag;if(!a||a.id!==t.pointerId)return;let h=this.barArea(),d=a.el.getBoundingClientRect(),p=(m,k)=>Math.round(Math.max(0,Math.min(100,100*m/Math.max(1,k)))*100)/100;a.pos={x:p(t.clientX-a.x-h.x,h.w-d.width),y:p(t.clientY-a.y-h.y,h.h-d.height)},this.placeBar(a.el,a.pos,h)}cancelBar(){this.drag=null,this.positionBars()}saveBar(t){let a=this.drag;!a||t.pointerId!==a.id||(this.drag=null,!(!a.pos||!this.hostPanel.canEdit)&&this.hostPanel.edit(h=>{let d=h.pages.find(p=>p.id===this.pageData.id);d.chrome??={},d.chrome.positions={...d.chrome.positions,[a.key]:a.pos}}))}layoutPins(){let t=this.renderRoot.querySelector(".pins");if(!t){this.pinBounds=null;return}let a=this.renderRoot.querySelector(".rack"),h=this.renderRoot.querySelector(".dock"),d=a.offsetTop,p=t.getBoundingClientRect(),m=p.width/t.clientWidth||1,k=e=>{if(!e?.offsetWidth)return null;let n=e.getBoundingClientRect();return{left:(n.left-p.left)/m,right:(n.right-p.left)/m,top:(n.top-p.top)/m,bottom:(n.bottom-p.top)/m}},s=Array.from(t.children,e=>({button:e,width:e.offsetWidth,height:e.offsetHeight}));this.pinBounds={width:t.clientWidth,height:t.clientHeight,buttons:s,info:Array.from(this.renderRoot.querySelectorAll(".info-pin"),e=>({el:e,w:e.offsetWidth,h:e.offsetHeight})),top:d,bottom:d+a.offsetHeight,dock:k(h),bars:this.infoItems?.length?Array.from(this.renderRoot.querySelectorAll(".camera,.crumbs,.identity,.context"),k).filter(Boolean):[]},this.project()}project=()=>{let t=this.viewer;if(!t||!this.pinBounds)return;let{width:a,height:h,buttons:d,info:p,top:m,bottom:k,dock:s}=this.pinBounds;if(!a||!h)return;let e=t.controls.view.target.clone(),n=t.camera.position,c=(P,u,_)=>{let T=e.set(P,u,_).project(t.camera);return{x:(T.x+1)*a/2,y:(1-T.y)*h/2,z:T.z}},g=[];for(let[P,u]of d.entries()){let _=this.anchors[P],T=_?.anchor;if(_?.kind!=="floor"||!T)continue;let W=t.floorMap.get(this.sceneFloor(_));if(!W?.group.visible)continue;let O=T.elevation+W.y,j=Ye(T,n,O);if(j>this.labelSettings.floorPinDistance)continue;let F=c(T.x,O+T.height*.55,T.z);if(F.z<-1||F.z>1)continue;let U=Math.cos(T.angle),Z=Math.sin(T.angle),X=[];for(let V of[-T.halfX,T.halfX])for(let Ne of[-T.halfZ,T.halfZ])X.push(c(T.x+V*U-Ne*Z,O+T.height*.55,T.z+V*Z+Ne*U));let G=Math.min(...X.map(V=>V.x)),J=Math.max(...X.map(V=>V.x));J<0||G>a||F.y<-80||F.y>h+80||g.push({...u,index:P,item:_,distance:j,left:G,right:J,y:F.y})}let b=g.slice().sort((P,u)=>P.distance-u.distance)[0],f=b?.item.planId,v=b&&(!this.wholeSite||t.controls.view.radius<=this.labelSettings.floorPinDistance)?g.filter(P=>P.item.planId===f):[],z=new Map;if(v.length)for(let P of Qe(v,a,m+8,k-8,s))z.set(P.index,P);let C=[...z.values()].map(P=>({x:P.x,y:P.y,w:P.width,h:P.h})),q=t.labelRoofMeshes();for(let[P,{button:u,width:_,height:T}]of d.entries()){let W=this.anchors[P],O=W?.anchor,j=z.get(P);if(W?.kind==="floor"){if(u.hidden=!j,j){u.dataset.side=j.side;let V="translate("+Math.round(j.x)+"px,"+Math.round(j.y)+"px) translate(-50%,-100%)";u.style.transform!==V&&(u.style.transform=V)}continue}if(!O||W.kind==="building"&&z.size&&W.planId===f){u.hidden=!0;continue}let F=e.set(O.x,O.y,O.z);W.focus||t.raiseBuildingLabel(F,q);let U=!W.focus&&t.buildingBlocked(F,q),Z=F.project(t.camera),X=(Z.x+1)*a/2,G=(1-Z.y)*h/2,J=U||Z.z>1||Z.z<-1||X<_/2||X>a-_/2||G<m+46||G>k-26||s&&X+_/2>s.left-4&&X-_/2<s.right+4&&G+26>s.top&&G-46<s.bottom||C.some(V=>Math.abs(X-V.x)<(_+V.w)/2+8&&Math.abs(G-V.y)<Math.max(T,V.h)+4);if(u.hidden!==J&&(u.hidden=J),!J){C.push({x:X,y:G,w:_,h:T});let V="translate("+Math.round(X)+"px,"+Math.round(G)+"px) translate(-50%,-100%)";u.style.transform!==V&&(u.style.transform=V)}}let R={scene:this.widget.planId??"main",building:this.card?.hsPlan,floor:this.card?._floorId??this.card?._config?.floor,group:t.floorGroup,heat:t.thermalMode==="focus"};for(let[P,u]of p.entries()){let _=this.infoItems?.[P],{el:T,w:W,h:O}=u,j=!!_&&Ge(_,R),F=_?qe(t,_):null;if((!F?.visible||F.fade<=0)&&(j=!1),j){let U=e.set(_.x,F.y,_.z);j=U.distanceTo(n)<=_.distance&&(!_.occlusion||!t.buildingBlocked(U,q));let Z=U.project(t.camera),X=(Z.x+1)*a/2,G=(1-Z.y)*h/2,J=j&&Z.z>=-1&&Z.z<=1?Fe(X,G,W,O,this.pinBounds,C):null;if(j=!!J,J){let V=`translate(${Math.round(J.x)}px,${Math.round(J.y)}px) translate(-50%,-100%)`;T.style.transform!==V&&(T.style.transform=V),C.push(J)}}T.hidden=!j,j&&(T.style.opacity=String(F.fade))}};placeInfo(t){let a=this.hostPanel,h=a._infoPlacement,d=this.viewer;if(!a.canEdit||!h||!d)return;let p=d.renderer.domElement.getBoundingClientRect(),m=d.rayAt(t.clientX-p.left,t.clientY-p.top),k=[...We(d),...d.floors.filter(c=>c.group.visible&&c.to>.99).map(c=>c.floorMesh)],s=m.intersectObjects(k,!1)[0],e=s?.point;if(!e){let c=d.controls.view.target.y,g=m.ray.direction,b=(c-m.ray.origin.y)/g.y;if(!Number.isFinite(b)||b<=0)return;e=m.ray.at(b,d.controls.view.target.clone())}let n=le(this,e,s);n&&(De(a,this.pageData,h,n),a._infoPlacement=null,a.requestUpdate(),this.requestUpdate())}restoreRoof(){if(this.roofAuto!==!1)return;this.roofAuto=!0;let t=this.widget;this.change({showRoof:t.showRoof!==!1,view:{roof_mode:t.view?.roof_mode??(t.view?.roof_fade===!1?"always":"auto")}})}reset=()=>{this.restoreRoof(),this.seq++,this.beforeHeat!=null&&this.selectGroup("building"),this.selection=null,this.group="building",this.query="",this.popup="",this.drawer=!1,this.notice=""};home(){this.reset(),this.card?.returnHome()}change(t){this.hostPanel.updateView(this.widget,t)}tapRoom=t=>{let a=t.detail;if(!a?.roomId||this.card?.roomsLocked||this.card?._config?.floor||this.card?._roomId===a.roomId)return;let h=this.targets.find(d=>d.kind==="room"&&this.sceneRoom(d)===a.roomId&&(!a.floorId||this.sceneFloor(d)===a.floorId));h&&(t.stopPropagation(),this.go(h))};sceneRoom(t){return t.roomId&&this.card?.isSite&&t.planId&&t.planId!=="main"?t.planId+":"+t.roomId:t.roomId}sceneFloor(t){if(!t.floorId||!this.card?.isSite||!t.planId||t.planId==="main")return t.floorId;let a=this.card.watch.all(this.card.data).get(t.planId)?.floors.find(h=>h.id===t.floorId);return a?tt(a,t.planId,this.card.hsShownPlan()?.floors??[]):t.planId+":"+t.floorId}matchesLevel(t,a){return(t.floorIds??[t.floorId]).some(h=>this.sceneFloor({...t,floorId:h})===a)}levelForItem(t){return t&&this.targets.find(a=>a.kind==="floor"&&a.planId===t.planId&&a.floorIds.includes(t.floorId))}scenePoint(t){if(!this.card?.isSite||!t.planId||t.planId==="main"||t.world)return t;let a=this.card.data.plans.find(d=>d.id===t.planId)?.site,h=(a?.rot??0)*Math.PI/180;return{...t,x:t.x*Math.cos(h)-t.z*Math.sin(h)+(a?.x??0),z:t.x*Math.sin(h)+t.z*Math.cos(h)+(a?.y??0)}}focusBuilding(t,a){let h=a.planId==="main"?"":a.planId+":",d=f=>h?f.startsWith(h):!f.includes(":"),p=t.controls.view.target.clone(),m=p.clone(),k=1/0,s=1/0,e=1/0,n=-1/0,c=-1/0,g=-1/0,b=this.sceneFloor(a);for(let f of t.floors)if(!b||f.floor.id===b){for(let v of f.floor.rooms)if(d(v.id))for(let[z,C]of v.points)k=Math.min(k,z),s=Math.min(s,C),n=Math.max(n,z),c=Math.max(c,C),e=Math.min(e,f.floor.elevation+f.ty),g=Math.max(g,f.floor.elevation+f.ty+f.floor.height)}if(!Number.isFinite(k))return t.fit(650,!0);p.set((k+n)/2,e+(g-e)*.45,(s+c)/2),m.set(n-k,g-e,c-s),t.controls.flyTo({target:p,radius:Math.max(4,t.distanceFor(m)*1.12)},650,!0),t.invalidate()}selectTarget(t){this.selection=t??null,t&&(this.restoreRoof(),this.roofAuto=!0,this.group=t.kind==="device"&&this.group==="heat"?"heat":["device","heat"].includes(t.kind)?t.kind:"building",this.query="")}async go(t){if(!t||!this.card)return;let a=this.card,h=this.levelForItem(t);t.kind==="room"&&!a.roomsLocked&&!a._config.floor&&((a.hsPlan??null)!==(t.planId??null)||!a._floorId||!(h?this.matchesLevel(h,a._floorId):a._floorId===this.sceneFloor(t)))&&(t=h??t),this.beforeHeat!=null&&t.kind!=="heat"&&t.kind!=="device"&&this.selectGroup("building");let d=this.card,p=++this.seq;this.selectTarget(t),this.popup="",this.drawer=!1,this.notice="",t.kind==="heat"&&this.effective.view?.thermal_mode==="off"&&this.change({view:{thermal_mode:"normal"}}),d.touch(),d.hsPlan=t.planId??null;let m=this.sceneFloor(t),k=this.sceneRoom(t),s=this.scenePoint(t);d._floorId=m??d._config.floor??null,d._roomId=t.kind==="room"?k:null,d.roomApplied=!0,d.requestUpdate(),await this.hostPanel.updateComplete,await this.updateComplete,await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete,await d.updateComplete;let e=d.view3d();await e?.updateComplete;for(let n=0;n<65&&this.isConnected&&this.seq===p;n++){let c=e?.viewer;if(c&&(!m||c.floorMap.has(m))){if(t.world){let g=c.controls.view.target.clone().set(t.x,t.y,t.z);c.controls.flyTo({target:g,radius:10,phi:.58},650),c.invalidate()}else if(t.kind==="device"||t.kind==="heat")c.focus(m,s.x,s.z,t.y??0,t.entity||null,{radius:t.kind==="heat"?5:4.4,phi:.68});else if(t.kind==="room"){let g=c.floorMap.get(m)?.floor.rooms.find(R=>R.id===k),b=g?Math.max(...g.points.map(([R,P])=>Math.hypot(R-s.x,P-s.z))):3,f=h?.anchor,v=c.controls.view.target.clone(),z=f?c.distanceFor(v.set(f.halfX*2,f.height,f.halfZ*2))*1.07:c.controls.view.radius,C=1/Math.min(1,Math.max(.5,c.camera.aspect||1)),q=v.set(s.x,c.floorMap.get(m).floor.elevation+c.floorMap.get(m).ty+.35,s.z);c.controls.flyTo({target:q,radius:Math.max(4.6*C,b*2.1*C,z*.8)},650),c.invalidate()}else if(t.kind==="floor"&&t.anchor){let g=t.anchor,b=c.floorMap.get(m),f=c.controls.view.target.clone().set(g.x,g.elevation+b.ty+g.height*.3,g.z),v=f.clone().set(g.halfX*2,g.height,g.halfZ*2),z=c.controls.view.phi;c.controls.flyTo({target:f,radius:Math.max(4,c.distanceFor(v)*1.07),phi:Math.min(.68,Math.max(.45,z))},650,!0),c.invalidate()}else d.isSite&&t.planId&&t.kind==="building"?this.focusBuilding(c,t):c.fit(650,!0);return}await new Promise(g=>setTimeout(g,80))}this.seq===p&&(this.notice="Die 3D-Ansicht ist noch nicht bereit. Bitte erneut ausw\xE4hlen.")}camera(t){let a=this.viewer;if(!a)return;this.card.touch();let h=a.controls.view;if(t==="fit"){a.fit(550,!0);return}t==="top"?a.controls.flyTo({phi:h.phi<.2?.88:.06},450,!0):a.controls.flyTo({radius:Math.min(a.controls.maxRadius,Math.max(1,h.radius*(t==="plus"?.75:1.33)))},300,!0),a.invalidate()}button(t,a,h){return i`<button
        class="tool"
        aria-label=${a}
        title=${a}
        @click=${h}
      >
        ${$(t)}
      </button>`}weather(){let t=this.pageData.widgets.find(m=>m.kind==="weather"),a=this.hass?.states?.[t?.entityId||y(this.hass)],h=a?.attributes?.temperature,d=a?.state,p=/rain|pour|hail|lightning/.test(d)?"rain":d==="sunny"?"sun":"cloud";return i`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup==="weather"}
        @click=${()=>this.toggle("weather")}
      >
        ${$(p)}<b
          >${Number.isFinite(h)?Math.round(h)+(a.attributes.temperature_unit||"\xB0"):"\u2013"}</b
        ><span>${D[d]?.[1]??"Wetter"}</span>
      </button>`}toggle(t){this.popup||(this.popupTrigger=this.renderRoot.activeElement),this.drawer=!1,this.popup=this.popup===t?"":t}filters(){let t=this.card?.hsPlan,a=this.targets.filter(d=>!t||d.planId===t),h=E(this.query).trim().split(/\s+/).filter(Boolean);return h.length?this.targets.filter(d=>{let p=d.refs??[d.entity],m=E([d.name,...p,...p.map(k=>this.hass?.states?.[k]?.attributes?.friendly_name),d.where,d.kind==="room"?"R\xE4ume":d.kind==="floor"?"Etage":H[d.kind]].join(" "));return h.every(k=>m.includes(k))}).sort((d,p)=>Number(E(p.name).startsWith(h[0]))-Number(E(d.name).startsWith(h[0]))):this.group==="building"?this.targets.filter(d=>d.kind==="building"):this.group==="heat"?this.targets.filter(d=>d.kind==="heat"||d.kind==="device"&&(d.heating||/^(climate|water_heater|valve)\./.test(d.entity)||this.hass?.states?.[d.entity]?.attributes?.device_class==="temperature"||/heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(d.entity+" "+d.name))):a.filter(d=>d.kind===this.group)}deviceSections(t){let a=new Map;for(let d of t){let p=d.roomName||"Ohne Raum",m=JSON.stringify([d.planId,d.levelName,d.roomId]);a.has(m)||a.set(m,{heading:p,where:[d.planName,d.levelName].filter(Boolean).join(" \xB7 "),items:[]}),a.get(m).items.push(d)}let h=[...a.values()].sort((d,p)=>d.where.localeCompare(p.where,"de")||d.heading.localeCompare(p.heading,"de"));return i`${h.map((d,p)=>i`<details class="device-section" ?open=${p===0||h.length<=4||d.items.some(m=>m===this.selection||this.card?._roomId===this.sceneRoom(m))}>
        <summary>${$("room")}<span><b>${d.heading}</b><small>${d.where}</small></span><em>${d.items.length}</em>${$("next")}</summary>
        <div class="device-list">${d.items.slice().sort((m,k)=>m.name.localeCompare(k.name,"de")).map(m=>this.row(m,!0))}</div>
      </details>`)}`}deviceIcon(t){let a=t.entity?.split(".")[0];return{sensor:"sensor",binary_sensor:"sensor",climate:"heat",water_heater:"heat",switch:"switch",input_boolean:"switch",cover:"cover",media_player:"media"}[a]??"device"}row(t,a=!1){let h=N(this.hass,t.entity);return i`<button
        class="result"
        data-kind=${t.kind}
        aria-current=${this.selection===t?"true":l}
        @click=${()=>this.go(t)}
      >
        <span class="glyph">${$(t.kind==="device"?this.deviceIcon(t):t.kind)}</span>
        <span class="info"><b>${t.name}</b>
          ${!a||t.kind==="building"?i`<small>${t.where}</small>`:l}
        </span>
        ${h?i`<span class="value">${h}</span>`:a?l:$("next")}
      </button>`}buildingNavigation(t){let a=this.activePlan,h=!!a&&(!this.wholeSite||!!this.card?.hsPlan),d=this.card?._floorId?this.floors.find(s=>this.matchesLevel(s,this.card.currentFloor())):null,p=d?this.targets.filter(s=>s.kind==="room"&&s.planId===d.planId&&d.floorIds.includes(s.floorId)):[],m=this.labelSettings.sidebarMode==="overview";return i`
        ${!h||m?i`<h3>Gebäude <span>${t.length}</span></h3><div class="building-list">${t.map(s=>this.row(s))}</div>`:l}
        ${h?i`
          ${!m&&(t.length>1||this.card?.isSite)?i`<label class="building-switch"><span>Gebäude wechseln</span><select aria-label="Gebäude wechseln"
            .value=${a.planId??""} @change=${s=>{let e=s.target.value;if(e==="__site"){this.home();return}this.go(t.find(n=>(n.planId??"")===e))}}>
            ${this.card?.isSite?i`<option value="__site">Gesamtes Grundstück</option>`:l}
            ${t.map(s=>i`<option value=${s.planId??""} ?selected=${s.planId===a.planId}>${s.name}</option>`)}
          </select></label>`:l}
          <h3>Etagen <span>${this.floors.length}</span></h3>
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!d} @click=${()=>this.go(a)}>${$("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map(s=>i`<button class="level-choice" data-kind="floor" aria-pressed=${d===s} @click=${()=>this.go(s)}>${$("floor")}<span>${s.name}</span></button>`)}
          </div>
          ${d?i`<h3>Räume <span>${p.length}</span></h3><div class="room-list">${p.map(s=>this.row(s,!0))}</div>`:l}
        `:l}`}get activePlan(){let t=this.targets.filter(a=>a.kind==="building");return t.find(a=>a.planId===(this.card?.hsPlan??null))??(t.length===1?t[0]:void 0)}get floors(){let t=this.activePlan;return t?this.targets.filter(a=>a.kind==="floor"&&a.planId===t.planId):[]}openInfo(t,a){if(!this.hostPanel.canEdit){if(t.tap==="energy")this.energyId=t.id,this.selectGroup("energy"),this.popup="",this.drawer=!!this.renderRoot.querySelector(".mobileSearch")?.offsetWidth,this.requestUpdate();else if(t.tap==="details"){let h=t.rows.filter(p=>p.entity&&p.type!=="icon"),d=h.find(p=>p.id===a)??h[0];d&&this.hostPanel.runAction({kind:"more-info",entityId:d.entity})}}}energyDetails(){let t=this.infoItems.filter(a=>a.tap==="energy"&&a.scene===(this.widget.planId??"main"));return t.length?(t.sort((a,h)=>+(h.id===this.energyId)-+(a.id===this.energyId)),t.map(a=>i`<section class="energy-detail" data-energy-id=${a.id}>
        <h3>${$("energy")}${a.title||"Energie"}</h3>
        ${a.rows.filter(h=>h.entity&&h.type!=="icon").map(h=>{let d=this.hass?.states?.[h.entity],p=h.label||d?.attributes?.friendly_name||h.entity,m=Pe(this.infoHistory?.[h.entity]);return i`<button class="energy-reading" ?disabled=${this.hostPanel.canEdit}
            @click=${()=>this.hostPanel.runAction({kind:"more-info",entityId:h.entity})}>
            <span>${p}</span><strong>${fe(d,this.hass?.locale?.language)}</strong>
            ${m?i`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${m} fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`:l}
          </button>`})}
      </section>`)):i`<div class="energyEmpty" role="status">${$("energy")}<strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p></div>`}toggleHeat(){this.effective.view?.thermal_mode==="focus"?(this.beforeHeat==null&&(this.beforeHeat="normal"),this.selectGroup("building")):this.selectGroup("heat")}selectGroup(t){if(t==="heat"&&(this.group!=="heat"||this.effective.view?.thermal_mode!=="focus"||this.selection)){let h=this.drawer;this.home(),this.drawer=h}this.query="",this.group=t,t==="heat"?(this.beforeHeat??=this.effective.view?.thermal_mode==="off"?"off":"normal",this.change({view:{thermal_mode:"focus",explode:!1}})):this.beforeHeat!=null&&(this.effective.view?.thermal_mode==="focus"&&this.change({view:{thermal_mode:this.beforeHeat}}),this.beforeHeat=null);let a=this.renderRoot.querySelector(".results");a&&(a.scrollTop=0)}sidebar(){let t=this.filters(),a=!!this.query.trim(),h=Object.keys(H).filter(p=>p==="building"||p==="heat"||p==="energy"||this.targets.some(m=>m.kind===p)),d=a?"Treffer":this.group==="building"?"Geb\xE4ude":this.group==="heat"?"Alle Geb\xE4ude":this.activePlan?.name??"Alle Geb\xE4ude";return i`<aside class=${this.drawer?"open":""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close","Suche schlie\xDFen",()=>this.drawer=!1)}
        </div>
        <label class="search"
          >${$("search")}<input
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
          ${h.map(p=>i`<button data-group=${p} aria-pressed=${!a&&this.group===p} @click=${()=>this.selectGroup(p)}>${$(p)}${H[p]}</button>`)}
        </div>
        <section class="results">
          ${!a&&this.group==="energy"?this.energyDetails():!a&&this.group==="building"&&t.length?this.buildingNavigation(t):i`<h3 aria-live="polite">${d} <span>${t.length}</span></h3>
              ${t.length?!a&&this.group==="device"?this.deviceSections(t):t.map(p=>this.row(p)):i`<p>${this.card?.data?.error||(this.card?.data?.building?a?"Kein Treffer. Versuche einen Raum- oder Ger\xE4tenamen.":"Keine passenden Objekte in dieser Ansicht.":"Plan wird geladen \u2026")}</p>`}`}
        </section>
        ${this.hostPanel.singleDashboard?l:i`<button class="free" @click=${()=>this.hostPanel.hsToggleOverview(this.pageData,!1)}>${$("grid")}Freies Layout${$("next")}</button>`}
      </aside>`}inspector(){let t=this.popup==="settings",a=this.effective,h=a.view??{},d=this.card?._config?.room_names??!0,p=[["room_names","Raumnamen",d],["weather","Wetter im Modell",!0],["surroundings","Umgebung",!1],["explode","Etagen auseinanderziehen",!1]],m=()=>this.popup="";return i`<div class="shade" @click=${m}></div>
        <section class=${"panel "+this.popup} role="dialog" aria-modal="true" aria-label=${t?"Ansicht":"Wettervorhersage"}>
          <div class="panelHead">
            <strong>${t?"Ansicht":"Wettervorhersage"}</strong>${this.button("close","Schlie\xDFen",m)}
          </div>
          ${t?i`<div class="prefs">
                    ${this.kiosk&&this.hostPanel.setKiosk?i`<button @click=${()=>this.hostPanel.setKiosk(!1)}>Kiosk beenden</button>`:l}
                    ${p.map(([k,s,e])=>i`<button role="switch" aria-checked=${k==="room_names"?d:h[k]??e} @click=${()=>this.change({view:{[k]:!(k==="room_names"?d:h[k]??e)}})}>${s}<i></i></button>`)}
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
                    @click=${()=>{let k={...this.hostPanel._overrides};delete k[this.widget.id],this.hostPanel._overrides=k,this.home()}}
                  >
                    ${$("reset")}Standard wiederherstellen
                  </button>`:i`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find(k=>k.kind==="weather")}
                ></homestudio-studio-weather>`}
        </section>`}openSearch(){this.drawer=!0,this.popup="",!(matchMedia("(pointer:coarse)").matches&&this.renderRoot.querySelector(".mobileSearch")?.offsetWidth)&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}key(t){t.key==="Escape"&&(this.drawer||this.popup||this.query)&&(t.stopPropagation(),this.popup?this.popup="":this.query?this.query="":this.drawer=!1)}header(t){let a=new Date(this.tick??Date.now()),h=t.showTitle||t.showGreeting,d=t.showKiosk&&(this.hostPanel.setKiosk||this.hostPanel.editing)&&![...t.buttons,...t.cameraButtons].some(m=>m.visible&&m.action==="expand"),p=t.showWeather||t.showDate||t.showClock||d;return!h&&!p?l:i`<header data-align=${t.headerAlign}>
        ${h?i`<div class="identity">${this.grip("identity")}
          <span class="logo">${$("home")}</span>
          <div>
            ${t.showGreeting?i`<span class="greeting">${t.greeting}</span>`:l}
            ${t.showTitle?i`<strong>${this.pageData.title||"\xDCbersicht"}</strong>`:l}
          </div>
        </div>`:l}
        ${p?i`<div class="context">${this.grip("context")}
          ${t.showClock||t.showDate?i`<div class="clock">
            ${t.showClock?i`<b>${a.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}</b>`:l}
            ${t.showDate?i`<span class="date">${a.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"short"})}</span>`:l}
          </div>`:l}
          ${t.showWeather?this.weather():l}
          ${d?this.button(this.kiosk?"shrink":"expand",this.kiosk?"Kiosk beenden":"Kioskmodus",()=>this.hostPanel.setKiosk?.(!this.kiosk)):l}
        </div>`:l}
      </header>`}toolbar(t,a,h=!1){let d=(h?t.cameraButtons:t.buttons).filter(e=>e.visible&&(e.action!=="expand"||this.hostPanel.setKiosk||this.hostPanel.editing));if(!d.length)return l;let p=a.view.thermal_mode==="focus",m={explode:!!a.view.explode,roof:!this.card?._floorId&&!p&&a.showRoof!==!1,heat:p,furniture:a.showFurniture!==!1,settings:this.popup==="settings",expand:!!this.kiosk},k={reset:()=>this.home(),explode:()=>{(this.card?._floorId||this.card?._roomId)&&this.home(),this.change({view:{explode:!m.explode}})},roof:()=>{let e=!!(this.card?._floorId||this.card?._roomId),n=e||!(this.viewer?.roof?.group.visible??m.roof);n&&e&&(this.activePlan?this.go(this.activePlan):this.home()),this.roofAuto=!1,this.change({showRoof:n,view:{roof_mode:"manual"}})},furniture:()=>this.change({showFurniture:!m.furniture}),heat:()=>this.toggleHeat(),settings:()=>this.toggle("settings"),search:()=>this.openSearch(),expand:()=>this.hostPanel.setKiosk?.(!this.kiosk)},s=d.map(({action:e,label:n,icon:c,showLabel:g})=>{let b=e==="expand"&&this.kiosk,f=b?"Kiosk beenden":n,v=e==="roof"&&p;return i`<button data-action=${e} aria-label=${f} ?disabled=${v}
          title=${v?"Im W\xE4rme-Fokus bleibt das Dach ausgeblendet":f}
          aria-pressed=${e in m?String(m[e]):l}
          @click=${k[e]??(()=>this.camera(e))}>
          ${$(b&&c==="expand"?"shrink":c)}
          ${g?i`<span>${f}</span>`:l}
        </button>`});return h?i`<div class="camera" ?hidden=${!!this.card?._roomId&&a.view.room_panel!==!1}>${this.grip("camera")}${s}</div>`:i`<footer class="dock" data-position=${t.dockPosition} data-direction=${t.dockDirection}
            data-align=${t.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${s}</footer>`}chromeStyle(t){let a="0 6px 22px #030b1933, 0 2px 5px #02061222",h=/^#[\da-f]{6}$/i.test(t.dockColor)?t.dockColor:"var(--hs-chrome)",d=[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),p=["start","end"].includes(t.dockAlign)?t.dockAlign:"center";return`--dock-fg:${d[0]*.299+d[1]*.587+d[2]*.114>150?"#14202b":"#eef4fb"};--dock-align:${p};--sidebar:${t.sidebarWidth}px;--header-scale:${t.headerSize/100};--header-gap:${t.headerGap}px;
        --path-alpha:${t.pathOpacity}%;--floor-pin-alpha:${t.floorPinOpacity}%;--floor-pin-size:${t.floorPinSize/100};--header-alpha:${t.headerOpacity}%;--header-blur:${t.headerGlass?"blur(12px)":"none"};
        --header-shadow:${t.headerShadow?a:"none"};--dock-shadow:${t.dockShadow?a:"none"};
        --dock-gap:${t.dockGap}px;--dock-icon:${t.dockSize}px;--dock-color:${h};
        --dock-alpha:${t.dockOpacity}%;--dock-blur:blur(${t.dockBlur}px)`}render(){let t=xe(this.pageData.chrome,this.pageData.widgets);this.labelSettings=t,this.infoItems=de(this.pageData.chrome);let a=this.effective,h=a.view??{},d=this.selection,p=this.card?._roomId&&h.room_panel!==!1,m=this.autoCutaway,k=a.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&this.targets.filter(R=>R.kind==="building").length>1;this.wholeSite=k;let s={...a,showRoof:h.roof_mode==="always"?!0:h.roof_mode==="hidden"||m?!1:a.showRoof,view:{studio_transparent:!0,surroundings:!1,...h,...this.hostPanel.canEdit?{view_only:!0}:{},studio_overview:!0,thermal_label_distances:{badges:t.thermalBadgeDistance,cards:t.thermalCardDistance,pipes:t.thermalPipeDistance},room_names:k?this.overrides?.[a.id]?.view?.room_names===!0:h.room_names!==!1,markers:k&&h.markers==null?"none":h.markers??"important"}},e=a.planId==="site",n=this.activePlan,c=this.levelForItem(d)??(this.card?._floorId&&this.floors.find(R=>this.matchesLevel(R,this.card.currentFloor()))),g=e?"Grundst\xFCck":n?.name||"Mein Zuhause",b=e&&n?.planId&&this.card?.hsPlan?n:null,f=d&&(d.kind==="device"||d.kind==="heat"),v=this.targets.filter(R=>R.kind==="building"&&R.planId&&R.anchor),z=h.thermal_mode!=="focus"&&t.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!f&&!this.card?.roomsLocked?this.targets.filter(R=>R.kind==="floor"&&R.anchor&&(!this.card?.hsPlan||R.planId===this.card.hsPlan)):[];this.anchors=k&&!f?[...v,...z]:z;let C=f&&!d.world&&this.viewer?.floorMap.get(this.sceneFloor(d));if(C){let R=this.scenePoint(d);this.anchors=[{...d,anchor:{x:R.x,y:(d.y??0)+C.floor.elevation+C.ty+.35,z:R.z},focus:!0}]}let q=t.compactEffects||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;return i`<div class="shell ${p?"room-open":""}" data-header=${t.headerMode}
        ?data-compact=${q} style=${this.chromeStyle(t)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer?i`<div class="scrim" @click=${()=>this.drawer=!1}></div>`:l}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${s}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map(R=>i`<button data-kind=${R.kind} class=${R.focus?"pin selected":R.kind==="floor"?"pin floor-pin":"pin"} @click=${()=>this.go(R)}>${$(R.focus?"mark":R.kind==="floor"?"floor":"building")}<span>${R.name}</span></button>`)}
            </div>
            <div class="info-layer">${Xe(i,l,this,this.infoItems)}</div>
            ${this.hostPanel.canEdit&&this.infoItems.some(R=>R.id===this.hostPanel._infoPlacement)?i`<div class="info-placement" @click=${this.placeInfo}><span>Position für Infokarte wählen</span></div>`:l}
          </div>
          <div class="hud">
            ${this.header(t)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${()=>this.openSearch()}>
                ${$("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${$("home")}<span>${g}</span></button>
                ${b?i`${$("next")}<button @click=${()=>this.go(b)}>${b.name}</button>`:l}
                ${c?i`${$("next")}<button @click=${()=>this.go(c)}>${c.name}</button>`:l}
                ${d&&!["building","floor"].includes(d.kind)?i`${$("next")}<button aria-current="location" @click=${()=>this.go(d)}>${d.name}</button>`:l}
              </div>
              ${this.toolbar(t,s,!0)}
            </div>
            <div class="rack">${this.toolbar(t,s)}</div>
            ${this.notice?i`<span class="notice" role="status">${this.notice}</span>`:l}
            ${f?i`<div class="focusDetail" role="status">
                    ${$(d.kind)}
                    <div class="info"><b>${d.name}</b><small>${d.where}</small></div>
                    <span class="reading"
                      >${(d.refs?.length?d.refs:[d.entity]).map(R=>N(this.hass,R)).filter(Boolean).join(" \xB7 ")}</span
                    >${this.button("close","Fokus schlie\xDFen",()=>c?this.go(c):this.home())}
                  </div>`:l}
          </div>
        </main>
        ${this.popup?this.inspector():l}
      </div>`}static styles=[ge(r),r`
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
.energy-detail h3{display:flex;gap:7px;align-items:center}
.energy-detail h3 svg{width:17px;height:17px}
.energy-detail .energy-reading{display:grid;width:100%;padding:12px;gap:6px;text-align:left;border:1px solid #ffffff1a;background:#ffffff09;margin-bottom:8px;border-radius:12px}
.energy-reading span{font-size:13px;overflow-wrap:anywhere}
.energy-reading strong{font-size:21px;font-variant-numeric:tabular-nums}
.energy-reading svg{width:100%;height:48px;color:var(--accent)}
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
.info-pin[hidden]{display:flex!important;visibility:hidden;pointer-events:none}
.info-pin:not([data-simple]):after{content:"";position:absolute;left:50%;top:100%;height:12px;border-left:1px solid var(--info-accent)}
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
`]}return customElements.define("homestudio-overview",K),customElements.define("homestudio-map",class extends K{updated(x){super.updated(x),this.toggleAttribute("separate",this.pageData.widgets.some(t=>t.kind==="settings"))}}),$}var he={"Sehr fr\xFCh":[5,25],Fr\u00FCh:[15,25],Normal:[25,30],Sp\u00E4t:[40,25],"Sehr sp\xE4t":[55,20]};function vt(o,i={}){let r=Math.max(0,Math.min(95,o.roof_fade_start??i.roof_fade_start??25)),l=o.roof_fade_range??i.roof_fade_range??30;return[r,Math.max(r+1,Math.min(100,r+l))]}function ot(o,i,r){let l=(S,I)=>Object.entries(S).map(([A,$])=>o`<option value=${A} ?selected=${I===A}>${$}</option>`),w={left:"Links",center:"Mitte",right:"Rechts"};function y(S,I,A){let $=xe(I.chrome,I.widgets),E=x=>S.edit(t=>{let a=t.pages.find(h=>h.id===I.id);a.chrome={...a.chrome,...x}}),N=(x,t)=>o`<label class="check"><input type="checkbox" data-chrome=${x}
      .checked=${$[x]} @change=${a=>E({[x]:a.target.checked})}>${t}</label>`,M=(x,t,a)=>o`<label>${t}<select data-chrome=${x}
      @change=${h=>E({[x]:h.target.value})}>${l(a,$[x])}</select></label>`,B=(x,t,a="px")=>{let[h,d]=ve[x];return o`<label class="setting-range"><span>${t}</span><span class="range-value">
        <input type="number" aria-label=${t+" ("+a+")"} min=${h} max=${d} .value=${String($[x])}
          @change=${p=>{let m=p.target.valueAsNumber;Number.isFinite(m)?E({[x]:Math.min(d,Math.max(h,m))}):p.target.value=String($[x])}}>
        ${a}</span><input type="range" aria-label=${t} data-chrome=${x} min=${h} max=${d}
          .value=${String($[x])} @input=${p=>E({[x]:p.target.valueAsNumber})}></label>`};function L(x){let t=(h,d)=>E({[x]:$[x].map((p,m)=>m===h?{...p,...d}:p)}),a=(h,d)=>{let p=$[x].slice();p.splice(h+d,0,...p.splice(h,1)),E({[x]:p})};return o`
        ${$[x].map((h,d)=>o`<details class="dock-item">
          <summary>${r(h.icon)} ${h.label}${h.visible?"":" \xB7 ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${p=>{let m=p.target.value;t(d,{action:m,...h.label===ee[h.action]?{label:ee[m]}:{},...h.icon===h.action?{icon:m}:{}})}}>${l(ee,h.action)}</select></label>
          <label>Symbol<select @change=${p=>t(d,{icon:p.target.value})}>${l(Ee,h.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${h.label} @change=${p=>t(d,{label:p.target.value.trim()||ee[h.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${h.visible} @change=${p=>t(d,{visible:p.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${h.showLabel} @change=${p=>t(d,{showLabel:p.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!d} @click=${()=>a(d,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${d===$[x].length-1} @click=${()=>a(d,1)}>↓</button>
            <button @click=${()=>E({[x]:$[x].filter((p,m)=>m!==d)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${x==="buttons"?"Schaltfl\xE4che hinzuf\xFCgen":"Kamerataste hinzuf\xFCgen"} ?disabled=${$[x].length>=12} @change=${h=>{let d=h.target.value;d&&E({[x]:[...$[x],be(d)]}),h.target.value=""}}><option value="">＋ Schaltfläche hinzufügen</option>${l(ee,"")}</select>
        <button @click=${()=>E({[x]:void 0})}>Standardschaltflächen</button>`}let H=x=>{let t=I.widgets.find(p=>p.kind==="building"),a=S.cameraElement(t)?.viewer?.thermalHooks?.nearestCardDistance?.(),h=x.currentTarget.parentElement.querySelector("[role=status]");if(!Number.isFinite(a)){h.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return}let d=Math.min(ve.thermalCardDistance[1],Math.ceil(a)+1);h.textContent="Gemessene Entfernung: "+a.toFixed(1)+" m \xB7 Sichtweite "+d+" m",E({thermalCardDistance:d})};return{info:()=>Ve(o,i,S,I),navigation:()=>o`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${M("sidebarMode","Ansicht",{context:"Kontext \xB7 Ebenen und R\xE4ume",overview:"\xDCbersicht \xB7 Alle Geb\xE4ude sichtbar"})}
        ${B("sidebarWidth","Breite der Seitenleiste")}
        ${B("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${S.navigationSettings()}</details>`,model:()=>o`<details class="studio-section prefs" open><summary>Haus & Dach</summary>
        ${B("wallTransparency","Au\xDFenwand-Transparenz","%")}
        ${B("roofTransparency","Dachtransparenz","%")}
        <small>0 % = undurchsichtig, 100 % = unsichtbar.</small>
      </details><details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${N("showFloorPins","Etagen-Hologramme anzeigen")}
        ${$.showFloorPins?o`${B("floorPinDistance","Etagen sichtbar bis","m")}${B("floorPinSize","Etagen-Gr\xF6\xDFe","%")}${B("floorPinOpacity","Etagen-Deckkraft","%")}`:i}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${B("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${B("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${H}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${B("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${N("compactEffects","Glaseffekte reduzieren")}
      </details>`,header:()=>o`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${M("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${N("showTitle","Titel anzeigen")}${N("showKiosk","Kiosktaste anzeigen")}
        ${N("showGreeting","Begr\xFC\xDFung anzeigen")}
        ${$.showGreeting?o`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${$.greeting} @change=${x=>E({greeting:x.target.value})}></label>`:i}
        ${M("headerAlign","Titelposition",w)}
        ${B("headerSize","Gr\xF6\xDFe","%")}${B("headerGap","Randabstand")}
        ${N("headerGlass","Glasfl\xE4che")}${B("headerOpacity","Deckkraft","%")}
        ${N("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${N("showWeather","Wetter anzeigen")}${N("showClock","Uhrzeit anzeigen")}${N("showDate","Datum anzeigen")}
        ${$.showWeather?o`<label>Wetterquelle<select @change=${x=>{let t=x.target.value;S.edit(a=>{let h=a.pages.find(p=>p.id===I.id),d=h.widgets.find(p=>p.kind==="weather");d?d.entityId=t:t&&h.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:t,bounds:{x:0,y:0,width:20,height:20}})})}}>${l({"":"Automatisch",...Object.fromEntries(Object.keys(S.hass.states).filter(x=>x.startsWith("weather.")).map(x=>[x,S.hass.states[x].attributes.friendly_name||x]))},I.widgets.find(x=>x.kind==="weather")?.entityId||"")}</select></label>`:i}
      </details>`,controls:()=>o`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!S.moveBars}
          @change=${x=>{S.moveBars=x.target.checked,S.requestUpdate()}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>E({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${M("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${M("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${M("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${B("dockSize","Symbolgr\xF6\xDFe")}${B("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${$.dockColor}
          @change=${x=>E({dockColor:x.target.value})}></label>
        ${B("dockOpacity","Deckkraft","%")}${B("dockBlur","Glasst\xE4rke")}${N("dockShadow","Schatten")}
        ${L("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${L("cameraButtons")}
      </details>`}[A]?.()??i}function D(S,I,A){let $=I.view??{},E=$.roof_mode??(I.showRoof===!1?"hidden":$.roof_fade===!1?"always":"auto"),[N,M]=vt($,A),B=Object.keys(he).find(t=>he[t][0]===N&&he[t][1]===M-N)??"custom";function L(t,a={}){S.editWidget(I.id,{view:{...$,...t},...a})}function H(t,a){L({roof_mode:"auto",roof_fade:!0,roof_fade_start:t,roof_fade_range:a-t},{showRoof:!0})}function K(t,a){let h=S.cameraElement(I)?.viewer,d=Math.round(h?.roofZoomPercent?.()),p=a.currentTarget.closest(".roof-settings").querySelector("[role=status]");if(!Number.isFinite(d)||h.roomId||h.floorId&&h.floors.length>1){p.textContent="Bitte zuerst die Hausansicht \xF6ffnen.";return}if(t?d>95:d<=N){p.textContent=t?"F\xFCr den Beginn etwas herauszoomen.":"F\xFCr das Ende n\xE4her heranzoomen als beim Beginn.";return}p.textContent=(t?"Beginn":"Ende")+" bei "+d+" % \xFCbernommen.",t?H(d,d>=M?Math.min(100,d+30):M):H(N,d)}let x=(t,a,h,d,p,m,k,s)=>o`<label>${a} · ${h} ${k}
      <input type="range" data-roof=${t} min=${d} max=${p} step=${m} .value=${String(h)}
        @input=${e=>s(e.target.valueAsNumber)}></label>`;return o`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${t=>{let a=t.target.value;L({roof_mode:a,roof_fade:a==="auto"},{showRoof:a!=="hidden"})}}>${l({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfl\xE4che"},E)}</select></label>
      ${E==="manual"?o`<label class="check"><input type="checkbox" .checked=${I.showRoof!==!1}
        @change=${t=>L({},{showRoof:t.target.checked})}>Beim Öffnen sichtbar</label>`:i}
      ${E==="auto"?o`
        <label>Zeitpunkt<select data-roof="preset" @change=${t=>{let a=t.target.value;if(a==="custom"){t.target.closest("details").querySelector(".roof-range").open=!0;return}let[h,d]=he[a];H(h,h+d)}}>${l({...Object.fromEntries(Object.keys(he).map(t=>[t,t])),custom:"Benutzerdefiniert"},B)}</select></label>
        <div class="fade-strip" style=${"--start:"+N+"%;--end:"+M+"%"}></div>
        <small class="muted">${N} % bis ${M} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${t=>K(!0,t)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${t=>K(!1,t)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${x("roof_fade_start","Beginn",N,0,95,1,"%",t=>H(t,Math.min(100,Math.max(t+1,M))))}
        ${x("roof_fade_end","Ende",M,N+1,100,1,"%",t=>H(N,t))}
        </details>`:i}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${$.roof_animation!==!1}
        @change=${t=>L({roof_animation:t.target.checked})}>Übergang animieren</label>
      ${$.roof_animation===!1?i:o`
        ${x("roof_duration","Dauer",$.roof_duration??600,0,3e3,50,"ms",t=>L({roof_duration:t}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${t=>L({roof_fade_only:t.target.value==="fade"})}>
          ${l({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},$.roof_fade_only?"fade":"lift")}</select></label>
        ${$.roof_fade_only?i:x("roof_lift","Anhebung",$.roof_lift??2.2,0,6,.1,"m",t=>L({roof_lift:t}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{let t={...$};for(let a of Object.keys(t))a.startsWith("roof_")&&delete t[a];S.editWidget(I.id,{view:t,showRoof:!0})}}>Hauseinstellung übernehmen</button>
    </details>`}return{chromeFields:y,roofFields:D}}var we=[["Ozean","#101827","#94e5d1"],["Salbei","#15251e","#a7e9ba"],["Graphit","#191a1d","#e6e8f0"],["Terrakotta","#301d1a","#ffb08a"],["Lavendel","#241d33","#d0afff"],["Leinen","#efeae1","#874825"]];function ye(o){return typeof o=="string"&&/^#[0-9a-f]{6}$/i.test(o)?o.toLowerCase():null}function Ce(o){return[1,3,5].map(i=>parseInt(o.slice(i,i+2),16))}function Q(o,i,r){let l=Ce(i);return"#"+Ce(o).map((w,y)=>Math.round(w+(l[y]-w)*r).toString(16).padStart(2,"0")).join("")}function at(o){let i=ye(o)??we[0][1],r=we.find(M=>M[1]===i),[l,w,y]=Ce(i).map(M=>Math.pow((M/255+.055)/1.055,2.4)),D=.2126*l+.7152*w+.0722*y>.28,S=D?"#ffffff":"#06070a",I=D?"#1e2024":"#f6f8fa",A=r?i:Q(i,S,D?.58:.56),$=r?.[2]??Q(i,D?"#08080a":"#ffffff",D?.62:.65),E=M=>Q(A,I,M),N={base:A,canvas:Q(A,S,D?.18:.12),panel:D?Q(A,S,.61):E(.046),raised:D?Q(A,S,.88):E(.083),field:D?E(.036):Q(A,S,.28),fg:I,soft:E(.7),label:E(.81),accent:$,selected:Q(A,$,D?.13:.16),line:E(.135),edge:E(.22),glow:Q(E(D?.06:.122),$,D?.035:.105),chrome:D?Q(A,S,.7):E(.028),hint:E(.6),mark:D?"#ffffff":"#13211e",scheme:D?"light":"dark",gold:D?"#774407":"#f4d492",heat:D?"#954426":"#ffc4a1"};return Object.entries(N).map(([M,B])=>"--hs-"+M+":"+B).join(";")}var te=(o,i)=>Number.isFinite(o)?o:i,ie=(o,i,r)=>Math.max(i,Math.min(r,o)),oe=o=>Math.round(o*1e4)/1e4;function ke(o,i){return{...o.responsive?.[i]??o.bounds}}function ae(o,i){return Number.isFinite(i)&&i>0?Math.round(o/i)*i:o}function se(o,i=0){let r=oe(ie(ae(te(o.width,10),i),1,100)),l=oe(ie(ae(te(o.height,10),i),1,100));return{x:oe(ie(ae(te(o.x,0),i),0,100-r)),y:oe(ie(ae(te(o.y,0),i),0,100-l)),width:r,height:l}}function nt(o,i,r,l=0){let w=se(o);return{...w,x:oe(ie(ae(w.x+te(i,0),l),0,100-w.width)),y:oe(ie(ae(w.y+te(r,0),l),0,100-w.height))}}function st(o,i,r,l=0){let w=se(o);return{...w,width:oe(ie(ae(w.width+te(i,0),l),1,100-w.x)),height:oe(ie(ae(w.height+te(r,0),l),1,100-w.y))}}function rt(o,i,r){let l=se(r);return i==="base"?{...o,bounds:l}:{...o,responsive:{...o.responsive,[i]:l}}}function Te(o,i){return!o||typeof o!="object"||!("kind"in o)?!1:o.kind==="page"?"pageId"in o&&typeof o.pageId=="string"&&i.has(o.pageId):o.kind==="more-info"||o.kind==="toggle"||o.kind==="scene"?!("entityId"in o)||typeof o.entityId!="string"||o.entityId.length>255||/\s/.test(o.entityId)||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(o.entityId)?!1:o.kind==="toggle"?/^(?:light|switch|fan|input_boolean)\./.test(o.entityId):o.kind==="scene"?o.entityId.startsWith("scene."):!0:o.kind==="navigate"?"path"in o&&typeof o.path=="string"&&o.path.length<=512&&o.path.startsWith("/")&&!o.path.startsWith("//")&&!/[\\\x00-\x20]/.test(o.path):!1}function lt(o,i={}){return o.widgets.filter(l=>l.kind==="building").length!==1?"free":i.session?i.session:o.presentation==="free"||o.presentation==="overview"?o.presentation:o.widgets.every(l=>["building","clock","weather","settings"].includes(l.kind))&&new Set(o.widgets.map(l=>l.kind)).size===o.widgets.length&&!i.embedded?"overview":"free"}function dt(o){return o.navigation?o.navigation:{position:"bottom",items:o.pages.length>1?o.pages.map(i=>({id:i.id,title:i.title,action:{kind:"page",pageId:i.id}})):[]}}function ct({LitElement:o,html:i,css:r,nothing:l,repeat:w,loadLayout:y,loadPlans:D,loadBuilding:S,errorText:I,resolveProfile:A,gaugePercent:$,parseCardConfig:E,widgetId:N,widgetTitle:M,widgetKinds:B,widgetIcons:L,viewFlags:H,looks:K,translate:x,icon:t,prefix:a="homestudio"}){let{chromeFields:h,roofFields:d}=ot(i,l,t);class p extends o{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0},_frameScale:{state:!0}};_cameraWidget="";_frameScale=.5;frameObserver;observedWorkspace;get frameSize(){return{desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device]}updateFrameScale(){let e=this.observedWorkspace;if(!e||!this.editing)return;let{width:n,height:c}=this.frameSize,g=Math.max(1,e.clientWidth-28),b=Math.max(1,e.clientHeight-28);this._frameScale=Math.min(1,g/n,b/c)}observeFrame(){if(!this.editing)return;let e=this.renderRoot.querySelector(".workspace");e!==this.observedWorkspace&&(this.frameObserver?.disconnect(),this.observedWorkspace=e,e&&(this.frameObserver=new ResizeObserver(()=>this.updateFrameScale()),this.frameObserver.observe(e))),this.updateFrameScale()}past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||(this.lastRefresh=Date.now(),this.load())};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),!document.hidden&&Date.now()-(this.lastRefresh??0)>=3e4&&this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.frameObserver?.disconnect(),this.observedWorkspace=null,this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(this.editing&&this.observeFrame(),e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),this.editing&&(e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass")))for(let n of this.page?.widgets??[])n.kind==="building"&&this.catalog(!n.planId||n.planId==="site"?"main":n.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let n=await y(this.hass);if(!this.isConnected||this._dirty&&!e)return;this._layout===null&&this.editing&&["desktop","tablet","phone"].includes(n.layout.displayLayout)&&(this._device=n.layout.displayLayout),(this._layout===null||n.revision!==this.revision||e)&&(this._layout=n.layout,this.revision=n.revision,this.hsModes={},this._overrides={},n.layout.pages.some(c=>c.id===this._page)||(this._page=n.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await D(this.hass)).plans)}catch(n){this._error=I(n)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let n=this.pending;if(!n.has(e)){n.add(e);try{let c=await S(this.hass,e);this._catalog={...this._catalog,[e]:c.building}}catch(c){this._error=I(c)}finally{n.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=I(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get singleDashboard(){return this.localName!==a+"-dashboard-card"}get page(){if(!this.singleDashboard)return this._layout?.pages.find(b=>b.id===this._page)??this._layout?.pages[0];let e=this._layout?.pages;if(!e?.length)return;let n=e.find(b=>b.id===this._layout.startPageId)??e[0],c=n.widgets.some(b=>b.kind==="building")?n:e.find(b=>b.widgets.some(f=>f.kind==="building"))??n,g=c.widgets.find(b=>b.kind==="building")??{id:"overview_building",kind:"building",title:"Grundst\xFCck",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};return{...c,widgets:[g,...["clock","weather","settings"].map(b=>c.widgets.find(f=>f.kind===b)).filter(Boolean)]}}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return A(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let n=JSON.parse(JSON.stringify(this._layout));e(n),this._layout=n,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let n=e?this.past:this.future,c=e?this.future:this.past,g=n.pop();g&&(c.push(this._layout),this._layout=g,this._dirty=!0,this._historyVersion++,g.pages.some(b=>b.id===this._page)||(this._page=g.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let n=e.currentTarget,c=e.clientX,g=this._sideWidth;n.setPointerCapture(e.pointerId);let b=v=>this._sideWidth=Math.max(280,Math.min(560,g+c-v.clientX)),f=()=>{n.removeEventListener("pointermove",b),n.removeEventListener("pointerup",f),n.removeEventListener("pointercancel",f)};n.addEventListener("pointermove",b),n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f)}editWidget(e,n){let c=this.page?.id;if(n.view||"showRoof"in n||"showFurniture"in n){let g={...this._overrides};delete g[e],this._overrides=g}this.edit(g=>{let b=g.pages.find(f=>f.id===c);if(b)if(this.singleDashboard&&!b.widgets.some(f=>f.id===e)){let f=this.page.widgets.find(v=>v.id===e);f&&b.widgets.push({...f,...n})}else b.widgets=b.widgets.map(f=>f.id===e?{...f,...n}:f)})}position(e,n){let c=this.page?.id;this.edit(g=>{let b=g.pages.find(z=>z.id===c),f=b?.widgets.find(z=>z.id===e);if(!f)return;let v=this.device==="desktop"&&!f.responsive?.desktop?"base":this.device;b.widgets=b.widgets.map(z=>z.id===e?rt(z,v,n):z),b.presentation="free",this.hsModes&&delete this.hsModes[c]})}add(e){if(!this.page||this.page.widgets.length>=80||this.singleDashboard&&(!["clock","weather"].includes(e)||this.page.widgets.some(f=>f.kind===e)))return;let n=N(),c=this.page.id,g=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},b={id:n,kind:e,title:M(e),bounds:g,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0,view:this.atelierView()}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(f=>{let v=f.pages.find(z=>z.id===c);v?.widgets.push(b),v?.chrome&&e==="weather"&&(v.chrome.showWeather=!0),v?.chrome&&e==="clock"&&(v.chrome.showClock=v.chrome.showDate=!0),v&&!this.singleDashboard&&v.presentation!=="overview"&&(v.presentation="free")}),this._selected=n,this._inspectorTab="element"}atelierView(){return{theme:"studio_atelier",studio_transparent:!0,explode:!1,surroundings:!1,floor_thumbs:!1,controls:!1,weather:!1,markers:"important",quality:"auto",floor_stack:"stacked"}}starter(){if(!this.page||this.page.widgets.length)return;let e=this.page.id,n=N(),c=(f,v,z,C)=>({x:f,y:v,width:z,height:C}),g=(f,v,z,C,q={})=>({id:N(),kind:f,title:v,bounds:z,responsive:{phone:C},...q}),b=[g("building","Haus",c(28,0,72,100),c(0,15,100,67),{id:n,planId:"main",transparent:!0,showRoof:!0,showFurniture:!0,view:this.atelierView()}),g("clock","Uhr",c(0,0,28,30),c(0,0,50,15)),g("weather","Wetter",c(0,30,28,35),c(50,0,50,15)),g("settings","Haussteuerung",c(0,65,28,35),c(0,82,100,18),{targetWidgetId:n})];this.edit(f=>{let v=f.pages.find(z=>z.id===e);v.presentation="free",v.widgets=b}),this._selected=n,this._inspectorTab="element"}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=N();this.edit(n=>n.pages.push({id:e,title:"Neue Seite",presentation:"free",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(n=>{n.pages=n.pages.filter(c=>c.id!==e),n.startPageId===e&&(n.startPageId=n.pages[0].id);for(let c of n.pages)for(let g of c.widgets)g.targetPageId===e&&(g.targetPageId=n.startPageId),g.action?.kind==="page"&&g.action.pageId===e&&(g.action={kind:"page",pageId:n.startPageId});n.navigation&&(n.navigation.items=n.navigation.items.filter(c=>c.action.kind!=="page"||c.action.pageId!==e))}),this._page=this._layout.startPageId,this._selected=""}begin(e,n,c){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let g=this.renderRoot.querySelector(".canvas");g&&(this._selected=n.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:n.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:g.getBoundingClientRect(),bounds:{...ke(n,this.device)},resize:c},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let n=this.drag;if(!n||n.pointer!==e.pointerId||!n.rect.width||!n.rect.height)return;let c=(e.clientX-n.x)/n.rect.width*100,g=(e.clientY-n.y)/n.rect.height*100,b=this._snap?2:0;this.position(n.id,n.resize?st(n.bounds,c,g,b):nt(n.bounds,c,g,b))};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(e){return"homestudio.overview."+this.localName+"."+e.id}get hsColor(){return ye(this._layout?.background)||"#101827"}hsSetColor(e){let n=ye(e);this.canEdit&&this.localName===a+"-dashboard-editor"&&n&&n!==this.hsColor&&this.edit(c=>c.background=n)}hsChooseColor(){if(!this.canEdit||this.localName!==a+"-dashboard-editor")return l;let e=this.hsColor;return i`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${we.map(([n,c,g])=>i`<button class="hs-sample" aria-pressed=${e===c} @click=${()=>this.hsSetColor(c)}><span class="hs-paint" style=${"background:"+c+";color:"+g}><i></i></span>${n}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${e.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${e} @change=${n=>this.hsSetColor(n.target.value)}></label></section>`}hsFreeHeader(e){return i`<header class="hs-top"><div class="hs-title"><strong>${e.title||"\xDCbersicht"}</strong></div>
        ${e.widgets.filter(n=>n.kind==="building").length===1?i`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${()=>this.hsToggleOverview(e,!0)}>${t("building")}<span>Hausansicht</span></button>`:l}
        ${this.setKiosk||this.editing?i`<button aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${()=>this.setKiosk?.(!this.kioskActive)}>${t(this.kioskActive?"shrink":"expand")}</button>`:l}
      </header>`}hsFreeWidget(e){if(!this.hsSingle()||this.canEdit&&e.kind==="building")return this.showWidget(e);let n=()=>this.renderRoot.querySelector("homestudio-map");if(e.kind==="building")return i`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;if(e.kind==="settings"){let c=this.page.widgets.find(C=>C.kind==="building"),g=this.effectiveWidget(c),b=(C,q,R,P)=>i`<button ?disabled=${this.canEdit} aria-label=${C} title=${C} aria-pressed=${R==null?l:String(R)} @click=${P}>${t(q)}<span>${C}</span></button>`,f=C=>this.updateView(c,C),v=g.view?.thermal_mode==="focus",z=n()?.autoCutaway?!1:g.showRoof!==!1;return i`<div class="hs-controls"><div class="hs-caption">${e.showTitle!==!1?e.title&&e.title!=="settings"?e.title:"3D-Steuerung":""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${()=>n()?.home()}>${t("reset")}</button></div><div class="hs-tiles">
        ${b("Dach","roof",z,()=>{let C=n();C&&(C.roofAuto=!1),f({showRoof:!z})})}
        ${b("M\xF6bel","furniture",g.showFurniture!==!1,()=>f({showFurniture:g.showFurniture===!1}))}
        ${b("W\xE4rme","heat",v,()=>n()?.toggleHeat())}
        ${b("Ansicht","settings",null,()=>n()?.toggle("settings"))}
        </div></div>`}return e.kind==="weather"?i`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${()=>n()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${e}></homestudio-studio-weather></button>`:this.showWidget(e)}hsSingle(){return this.page?.widgets.filter(e=>e.kind==="building").length===1}hsAutoStack(e){return e.presentation!=="free"&&e.presentation!=="overview"&&this.hsSingle()&&e.widgets.every(n=>["building","clock","weather","settings"].includes(n.kind)&&!n.responsive?.phone)&&e.widgets.length===new Set(e.widgets.map(n=>n.kind)).size}hsUseOverview(e){if(!e)return!1;if(this.singleDashboard)return!0;let n=this.hsModes?.[e.id];if(!n&&!this.editing&&(!e.presentation||e.presentation==="auto"))try{n=localStorage.getItem(this.hsOverviewKey(e))}catch{}return lt(e,{embedded:this.localName===a+"-dashboard-card",session:n==="free"||n==="overview"?n:void 0})==="overview"}hsToggleOverview(e,n){if(this.canEdit||this.singleDashboard)return;let c=n?"overview":"free";if((this.hsModes??={})[e.id]=c,!this.editing&&(!e.presentation||e.presentation==="auto"))try{localStorage.setItem(this.hsOverviewKey(e),c)}catch{}this.requestUpdate()}setPresentation(e,n){this.hsModes&&delete this.hsModes[e],this.edit(c=>{c.pages.find(g=>g.id===e).presentation=n})}widgetAction(e){return e.action??{kind:"page",pageId:e.targetPageId??this._layout.startPageId}}runAction(e){if(!(this.canEdit||!Te(e,new Set(this._layout.pages.map(n=>n.id))))){if(e.kind==="page"){if(this.singleDashboard){this.renderRoot.querySelector("homestudio-overview")?.home();return}this._page=e.pageId,this._selected=""}else if(e.kind==="more-info")this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entityId},bubbles:!0,composed:!0}));else if(e.kind==="navigate")history.pushState(null,"",e.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(e.kind==="toggle"||e.kind==="scene"){let n=this.hass?.states[e.entityId];if(!n||n.state==="unavailable"||e.kind==="toggle"&&n.state==="unknown"){this._error="Diese Entit\xE4t ist momentan nicht verf\xFCgbar.";return}let c=e.entityId.split(".")[0];try{Promise.resolve(this.hass.callService(c,e.kind==="toggle"?"toggle":"turn_on",{entity_id:e.entityId})).catch(g=>this._error=I(g))}catch(g){this._error=I(g)}}}}actionPressed(e){return e?.kind==="toggle"?this.hass?.states[e.entityId]?.state==="on":!1}actionFields(e,n){let c=Object.keys(this.hass?.states??{}).filter(z=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(z)).sort(),g=c.filter(z=>/^(?:light|switch|fan|input_boolean)\./.test(z)),b=c.filter(z=>z.startsWith("scene.")),f=z=>z==="toggle"?g:z==="scene"?b:c,v=z=>{Te(z,new Set(this._layout.pages.map(C=>C.id)))?(this._error="",n(z)):(this._error="Bitte eine g\xFCltige Zielseite, Entit\xE4t oder einen lokalen HA-Pfad eingeben.",this.requestUpdate())};return i`<label>Aktion<select aria-label="Aktion" .value=${e.kind} @change=${z=>{let C=z.target.value;C==="page"&&v({kind:C,pageId:this.singleDashboard?this.page.id:this._layout.startPageId}),["more-info","toggle","scene"].includes(C)&&f(C).length&&v({kind:C,entityId:f(C)[0]}),C==="navigate"&&v({kind:C,path:"/lovelace"})}}><option value="page">${this.singleDashboard?"Zur Grundst\xFCcks\xFCbersicht":"Dashboard-Seite \xF6ffnen"}</option><option value="more-info" ?disabled=${!c.length&&e.kind!=="more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!g.length&&e.kind!=="toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!b.length&&e.kind!=="scene"}>Szene starten</option></select></label>
    ${e.kind==="page"?this.singleDashboard?l:i`<label>Zielseite<select aria-label="Zielseite" .value=${e.pageId} @change=${z=>v({kind:"page",pageId:z.target.value})}>${this._layout.pages.map(z=>i`<option value=${z.id} ?selected=${z.id===e.pageId}>${z.title}</option>`)}</select></label>`:["more-info","toggle","scene"].includes(e.kind)?i`<label>Entität<select aria-label="Entität" .value=${e.entityId} @change=${z=>v({kind:e.kind,entityId:z.target.value})}>${[...new Set([e.entityId,...f(e.kind)])].map(z=>i`<option value=${z} ?selected=${z===e.entityId}>${this.hass?.states[z]?.attributes.friendly_name??z} · ${z}</option>`)}</select></label>`:i`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${e.path} @change=${z=>v({kind:"navigate",path:z.target.value.trim()})}></label>`}`}navStyle(e){return e?`position:absolute;z-index:3;left:${e.x}%;top:${e.y}%;translate:-${e.x}% -${e.y}%`:""}moveNavigation(e){if(!e.isPrimary||e.button!==0||!this.canEdit)return;let n=e.currentTarget,c=n.parentElement,g=c.parentElement.getBoundingClientRect(),b=c.getBoundingClientRect(),f=e.clientX-b.x,v=e.clientY-b.y,z=(q,R)=>Math.round(1e4*Math.max(0,Math.min(1,q/Math.max(1,R))))/100,C;n.setPointerCapture(e.pointerId),n.onpointermove=q=>{let R=c.getBoundingClientRect();C={x:z(q.clientX-f-g.x,g.width-R.width),y:z(q.clientY-v-g.y,g.height-R.height)},c.style.cssText=this.navStyle(C)},n.onlostpointercapture=q=>{n.onpointermove=n.onlostpointercapture=null,C&&this.edit(R=>{let P=R.pages.find(u=>u.id===this.page.id);P.chrome??={},P.chrome.positions={...P.chrome.positions,navigation:C}})}}renderNavigation(e){return e.items.length?i`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?i`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:l}${e.items.map(n=>{let c=n.action.kind==="page"&&n.action.pageId===this.page?.id;return i`<button class=${c||this.actionPressed(n.action)?"active":""} aria-current=${c?"page":l} aria-pressed=${n.action.kind==="toggle"?String(this.actionPressed(n.action)):l} aria-label=${n.title} ?disabled=${this.canEdit} @click=${()=>this.runAction(n.action)}>${n.icon?i`<ha-icon icon=${n.icon}></ha-icon>`:l}<span>${n.title}</span></button>`})}</nav>`:l}navigationSettings(){let e=this._layout.navigation,n=b=>this.edit(f=>b(f.navigation)),c=(b,f)=>n(v=>{v.items=v.items.map(z=>z.id===b?{...z,...f}:z)}),g=(b,f)=>n(v=>{let z=b+f;z>=0&&z<v.items.length&&([v.items[b],v.items[z]]=[v.items[z],v.items[b]])});return i`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${e?"custom":"auto"} @change=${b=>this.edit(f=>{b.target.value==="auto"?delete f.navigation:f.navigation={position:"bottom",items:this.singleDashboard?[]:f.pages.slice(0,12).map(v=>({id:v.id,title:v.title,action:{kind:"page",pageId:v.id}}))}})}><option value="auto">${this.singleDashboard?"Keine zus\xE4tzliche Leiste":"Automatisch \xB7 alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${e?i`<label>Position<select aria-label="Position der Navigation" .value=${e.position} @change=${b=>n(f=>f.position=b.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([b,f])=>i`<option value=${b} ?selected=${b===e.position}>${f}</option>`)}</select></label>
      ${e.items.map((b,f)=>i`<details class="nav-item"><summary>${b.title}</summary><label>Titel<input maxlength="120" .value=${b.title} @change=${v=>c(b.id,{title:v.target.value.trim()||"Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${b.icon??""} @change=${v=>c(b.id,{icon:v.target.value.trim()})}></label>${this.actionFields(b.action,v=>c(b.id,{action:v}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${f===0} @click=${()=>g(f,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${f===e.items.length-1} @click=${()=>g(f,1)}>↓</button><button class="danger" @click=${()=>n(v=>v.items=v.items.filter(z=>z.id!==b.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${e.items.length>=12} @click=${()=>n(b=>b.items.push({id:N(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>`:l}</section>`}effectiveWidget(e){let n=this._overrides[e.id];return n?{...e,...n,view:{...e.view,...n.view}}:e}updateView(e,n){let c=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...c,...n,view:{...c?.view,...n.view}}}}themeOptions(e){let n=!e.planId||e.planId==="site"?"main":e.planId,c=this._catalog[n]?.settings.styles_custom??[],g=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...K.map(b=>[b.id,b.name??x(this.hass,`style_${b.id}`)]),...c.map(b=>[b.id,b.name])]);for(let b of[e.view?.theme,e.view?.zoom_style])b&&!g.has(b)&&g.set(b,b);return[...g.entries()]}settingsWidget(e){let n=this.page?.widgets.find(v=>v.id===e.targetWidgetId&&v.kind==="building")??this.page?.widgets.find(v=>v.kind==="building");if(!n)return i`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let c=this.effectiveWidget(n),g=c.view??{},b=v=>this.updateView(n,{view:v}),f=(v,z,C)=>i`<button class=${z?"active":""} ?disabled=${this.canEdit} @click=${C}>${v}</button>`;return i`<div class="control-card"><b>${e.title}</b>
      <div class="add">${f("Dach",c.showRoof!==!1,()=>this.updateView(n,{showRoof:c.showRoof===!1}))}${f("M\xF6bel",c.showFurniture!==!1,()=>this.updateView(n,{showFurniture:c.showFurniture===!1}))}
      ${f("Wetter",g.weather!==!1,()=>b({weather:g.weather===!1}))}
      ${f("W\xE4rme-Fokus",g.thermal_mode==="focus",()=>{let v=this.renderRoot.querySelector("homestudio-overview");v?.widget?.id===n.id?v.toggleHeat():b({thermal_mode:g.thermal_mode==="focus"?"normal":"focus"})})}
      ${f("W\xE4rme sichtbar",g.thermal_mode!=="off",()=>b({thermal_mode:g.thermal_mode==="off"?"normal":"off"}))}
      ${f("Namen",g.room_names!==!1,()=>b({room_names:g.room_names===!1}))}
      ${f("Umgebung",g.surroundings!==!1,()=>b({surroundings:g.surroundings===!1}))}
      ${f("Etagen",g.explode===!0,()=>b({explode:!g.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let v={...this._overrides};delete v[n.id],this._overrides=v}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let n=(e.entities??[]).filter(Boolean);return n.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:n,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:n,show_header_toggle:!1}:null}showWidget(e){let n=e.entityId?this.hass?.states[e.entityId]:void 0,c=n?.state??"\u2013",g=String(n?.attributes.unit_of_measurement??""),b=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?i`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(f=>f.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:i`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return i`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind==="toggle"?String(this.actionPressed(this.widgetAction(e))):l} ?disabled=${this.canEdit} @click=${()=>this.runAction(this.widgetAction(e))}>${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:l}<span>${b||"Weiter"}</span></button>`;if(e.kind==="clock"){let f=new Date(this._time);return i`<div class="studio-clock"><div class="clock-digits">${f.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${f.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return i`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let f=Number(c),v=e.min??0,z=e.max??100,C=$(f,v,z);return i`<div class="widget-content">${e.showTitle!==!1?i`<small>${b}</small>`:l}<div class="gauge" style=${"--gauge:"+C+"%"}><div class="widget-value">${c} ${g}</div></div><div class="gauge-range">${v} · ${z}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let f=this.cardConfig(e);return this.canEdit?i`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${b}</b><small>${f?String(f.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:f?i`<homestudio-studio-native .hass=${this.hass} .config=${f}></homestudio-studio-native>`:i`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?i`<div class="widget-content">${e.icon?i`<ha-icon icon=${e.icon}></ha-icon>`:l}${e.showTitle!==!1?i`<small>${b}</small>`:l}<div class="widget-value">${c} ${g}</div></div>`:i`<div class="widget-content">${e.showTitle!==!1?i`<small>${b}</small>`:l}<span class="widget-text">${e.text??""}</span></div>`}dashboardSettings(e,n,c){let g=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & W\xE4rme","cube-outline"],["info","Infokarten","card-text-outline"],["controls","Bedienung","gesture-tap-button"]],b=this.singleDashboard?g:g.slice(0,2),f=b.some(([v])=>v===this._settingsCategory)?this._settingsCategory:"general";return i`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${b.map(([v,z,C])=>i`<button data-settings-category=${v} aria-pressed=${f===v} @click=${()=>{this._settingsCategory=v,this.requestUpdate()}}><ha-icon icon=${"mdi:"+C}></ha-icon><span>${z}</span></button>`)}
    </div>
    ${f==="general"?i`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${e.title} maxlength="120" @change=${v=>this.edit(z=>{z.pages.find(C=>C.id===e.id).title=v.target.value||"Seite"})}></label>
      <label>Ansicht in Home Assistant<select .value=${n.displayLayout??"tablet"} @change=${v=>this.edit(z=>z.displayLayout=v.target.value)}>${["tablet","desktop","phone","auto"].map(v=>i`<option value=${v} ?selected=${v===(n.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${n.kiosk===!0} @change=${v=>this.edit(z=>z.kiosk=v.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:this.singleDashboard?i`${h(this,e,f)}${f==="model"&&c?i`
        <button class="model-link" @click=${()=>{this._selected=c.id,this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${d(this,c,this._catalog[c.planId==="site"?"main":c.planId]?.settings)}`:l}`:this.navigationSettings()}`}cameraElement(e){return this.singleDashboard?this.renderRoot.querySelector("homestudio-overview")?.card?.view3d():Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(c=>c.dataset.widgetId===e.id)?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let n=this.cameraElement(e),c=n?.currentView?.();if(!c||![c.theta,c.phi,c.radius,c.target?.x,c.target?.y,c.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let g=n.floorId??null;if(n.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===n.roomId)||e.floorId&&g!==e.floorId||!e.floorId&&g&&n.building?.floors.length>1&&!e.roomIds?.length){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:c,start_floor:g}}),this._error="",this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return i`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let n=(u,_,T)=>i`<label>${u}<input .value=${_} @change=${W=>T(W.target.value)}></label>`,c=(u,_,T,W)=>i`<label>${u}<select .value=${_} @change=${O=>W(O.target.value)}>${T.map(([O,j])=>i`<option value=${O} ?selected=${O===_}>${j}</option>`)}</select></label>`,g=u=>this.editWidget(e.id,u),b=ke(e,this.device),f=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],v=e.view??{},z=e.appearance??{},C=u=>g({view:{...v,...u}}),q=u=>g({appearance:{...z,...u}}),R=(u,_,T)=>i`<label class="check"><input type="checkbox" .checked=${_} @change=${W=>T(W.target.checked)}>${u}</label>`,P=(u,_,T,W,O,j)=>i`<label>${u} · ${_}<input type="range" min=${T} max=${W} step=${O} .value=${String(_)} @change=${F=>j(Number(F.target.value))}></label>`;return i`<h3>${M(e.kind)}</h3>
      ${n("Titel",e.title,u=>g({title:u.slice(0,120)}))}
      ${e.kind==="text"?n("Text",e.text??"",u=>g({text:u.slice(0,2e3)})):l}
      ${R("Titel anzeigen",e.showTitle!==!1,u=>g({showTitle:u}))}
      ${e.kind==="sensor"?n("Icon (mdi:...)",e.icon??"",u=>g({icon:u.slice(0,100)})):l}
      ${e.kind==="gauge"?i`<div class="numbers">${n("Minimum",String(e.min??0),u=>{let _=Number(u);Number.isFinite(_)&&g({min:_})})}${n("Maximum",String(e.max??100),u=>{let _=Number(u);Number.isFinite(_)&&g({max:_})})}</div>`:l}
      ${e.kind==="entities"||e.kind==="chart"?i`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${u=>g({entities:u.target.value.split(/[\n,]+/).map(_=>_.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${u=>{let _=u.target.value;_&&g({entities:[...new Set([...e.entities??[],_])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(u=>i`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name??u} · ${u}</option>`)}</select></label>`:l}
      ${e.kind==="ha-card"?i`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${u=>{try{g({cardConfig:E(u.target.value)}),this._error=""}catch(_){this._error=I(_)}}}></textarea></label><div class="add"><button @click=${()=>g({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(u=>u.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>g({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>g({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>g({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:l}
      ${e.kind==="settings"?i`${c("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(u=>u.kind==="building").map(u=>[u.id,u.title])],u=>g({targetWidgetId:u||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:l}
      ${e.kind==="navigation"?i`${n("Icon (mdi:...)",e.icon??"",u=>g({icon:u.slice(0,100)}))}${this.actionFields(this.widgetAction(e),u=>g({action:u,targetPageId:void 0}))}`:l}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?i`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${u=>g({entityId:u.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(u=>e.kind!=="weather"||u.startsWith("weather.")).sort().map(u=>i`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name??u}</option>`)}</datalist>`:l}
      ${e.kind==="building"?i`${c("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(u=>u.id!=="main").map(u=>[u.id,u.name??u.id]),["site","Gesamtes Grundst\xFCck"]],u=>g({planId:u,floorId:void 0,roomIds:[],view:{...v,start_view:null,start_floor:null}}))}
        ${f&&e.planId!=="site"?i`${c("Etage",e.floorId??"",[["","Alle Etagen"],...f.floors.map(u=>[u.id,u.name])],u=>g({floorId:u||void 0,roomIds:[],view:{...v,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${u=>g({roomIds:Array.from(u.target.selectedOptions,_=>_.value),view:{...v,start_view:null,start_floor:null}})}>${f.floors.filter(u=>!e.floorId||u.id===e.floorId).flatMap(u=>u.rooms.map(_=>i`<option value=${_.id} ?selected=${e.roomIds?.includes(_.id)}>${_.name} · ${u.name}</option>`))}</select></label>`:l}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${u=>g({showFurniture:u.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${R("Haus freistellen (Himmel und Raster ausblenden)",v.studio_transparent===!0,u=>{g({transparent:u?!0:e.transparent,view:{...v,studio_transparent:u}})})}
<label>Automatisch zur Startansicht zurück</label>
${c("Nach Inaktivit\xE4t",String(v.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],u=>C({idle_return:Number(u)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${v.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?i`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="",this._error=""}}>Abbrechen</button>`:i`<button class="primary" @click=${()=>{this._cameraWidget=e.id,this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!v.start_view} @click=${()=>{C({start_view:null,start_floor:null}),this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${c("Stil",v.theme??"neon",this.themeOptions(e),u=>C({theme:u}))}
      ${c("Stil beim Zoomen",v.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([u])=>u!=="auto"&&u!=="house")],u=>C({zoom_style:u}))}
      ${c("W\xE4rmedarstellung",v.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],u=>C({thermal_mode:u}))}
      ${c("Qualit\xE4t",v.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],u=>C({quality:u}))}
      ${c("W\xE4nde",v.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],u=>C({walls:u}))}
      ${c("Etagenansicht",v.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],u=>C({floor_stack:u}))}
      ${c("Ger\xE4tesymbole",v.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],u=>C({markers:u}))}
      ${c("Raumwerte",v.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],u=>C({heatmap:u}))}
      ${c("Wetterentit\xE4t",v.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(u=>u.startsWith("weather.")).map(u=>[u,u])],u=>C({weather_entity:u}))}
      <label>Akzentfarbe<input type="color" .value=${v.accent??"#37e0ff"} @change=${u=>C({accent:u.target.value})}></label>
      ${H.filter(([u])=>u!=="roof_fade").map(([u,_,T])=>R(_,typeof v[u]=="boolean"?!!v[u]:T,W=>C({[u]:W})))}
      </details>${d(this,e,f?.settings)}
      `:l}
      ${this.singleDashboard?l:i`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${u=>g({transparent:u.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${z.background??"#182535"} @change=${u=>q({background:u.target.value})}></label><label>Schriftfarbe<input type="color" .value=${z.color??"#e4eefb"} @change=${u=>q({color:u.target.value})}></label></div>
      ${P("Ecken",z.radius??20,0,40,1,u=>q({radius:u}))}
      ${P("Schriftfaktor",z.fontScale??1,.5,2.5,.1,u=>q({fontScale:u}))}
      ${P("Hintergrund-Deckkraft",z.opacity??.85,0,1,.05,u=>q({opacity:u}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(u=>i`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[u]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(b[u]*10)/10)} @change=${_=>{let T=_.target.valueAsNumber;Number.isFinite(T)&&this.position(e.id,{...b,[u]:T})}}></label>`)}</div>
      ${this.device!=="desktop"||e.responsive?.desktop?i`<button @click=${()=>{let u={...e.responsive};delete u[this.device],g({responsive:u})}}>Desktop-Position übernehmen</button>`:l}
      <div class="add"><button @click=${()=>this.position(e.id,{...b,x:(100-b.width)/2,y:(100-b.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let u=N(),_=this.page.id,T=JSON.parse(JSON.stringify(e));if(T.id=u,T.bounds=se({...T.bounds,x:T.bounds.x+2,y:T.bounds.y+2}),T.responsive)for(let W of Object.keys(T.responsive)){let O=T.responsive[W];O&&(T.responsive[W]=se({...O,x:O.x+2,y:O.y+2}))}this.edit(W=>W.pages.find(O=>O.id===_)?.widgets.push(T)),this._selected=u}}>Duplizieren</button><button @click=${()=>{let u=this.page.id;this.edit(_=>{let T=_.pages.find(O=>O.id===u).widgets,W=T.findIndex(O=>O.id===e.id);T.push(...T.splice(W,1))})}}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard&&e.kind==="building"} @click=${()=>{let u=this.page.id;this.edit(_=>{let T=_.pages.find(W=>W.id===u);T.widgets=T.widgets.filter(W=>W.id!==e.id),T.chrome&&e.kind==="weather"&&(T.chrome.showWeather=!1),T.chrome&&e.kind==="clock"&&(T.chrome.showClock=T.chrome.showDate=!1)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,n=this.page;if(!e||!n)return i`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let c=this.canEdit,g=this.singleDashboard||!c&&this.hsUseOverview(n),b=!g,f=n.widgets.find(P=>P.kind==="building"),v=dt(e),z=this.singleDashboard?{...v,items:(e.navigation?.items??[]).filter(P=>P.action.kind!=="page"||P.action.pageId===n.id)}:v,C=this.frameSize,q=this._frameScale,R=this.editing?`width:${C.width*q}px;height:${C.height*q}px;--frame-width:${C.width}px;--frame-height:${C.height}px;--frame-scale:${q}`:"";return i`<div class="root ${c?"editing":""}" style=${at(this.hsColor)}>
      ${this.editing?i`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview?i`<select aria-label="Vorschauformat" .value=${this._device} @change=${P=>this._device=P.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>`:l}<button @click=${()=>{this._preview=!this._preview,this.hsModes={}}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:l}
      ${this._error?i`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:l}
      ${c?i`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><span class="spacer"></span>${["desktop","tablet","phone"].map(P=>i`<button class=${P===this._device?"active":""} @click=${()=>this._device=P}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[P]}</button>`)}</div>`:l}
      <main>
        <div class="workspace ${this.editing?c?"design":"preview-mode":""}">
          <div class="frame-scaler" style=${R}>
          <div class="display-frame ${this.editing?this.device:""} ${b?"free-view":""}">
            ${b?this.hsFreeHeader(n):l}
            <div class="display-body nav-${z.position}">
          <div class="canvas ${b&&this.hsAutoStack(n)&&!c?"stacked":""} ${b&&c&&this._grid?"grid-on":""}" @pointerdown=${()=>{b&&c&&(this._selected="",this._inspectorTab="cards")}}>
            ${g?i`<homestudio-overview .moving=${!!this.moveBars&&this.canEdit} .hostPanel=${this} .pageData=${n} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:w(n.widgets,P=>P.id,P=>{let u=ke(P,this.device);return i`<article class=${"widget widget-"+P.kind+" "+(P.transparent?"transparent ":"")+(c&&P.id===this._selected?"selected":"")} style=${`left:calc(${u.x}% + var(--hs-gap,0px));top:calc(${u.y}% + var(--hs-gap,0px));width:calc(${u.width}% - 2 * var(--hs-gap,0px));height:calc(${u.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${P.appearance?.background??"var(--hs-panel)"} ${Math.round((P.appearance?.opacity??1)*100)}%,transparent);--studio-fg:${P.appearance?.color??"var(--hs-fg)"};--studio-radius:${P.appearance?.radius??20}px;--studio-font:${P.appearance?.fontScale??1}`} @pointerdown=${_=>{c&&(_.stopPropagation(),this._selected=P.id,this._inspectorTab="element")}}>
              ${this.hsFreeWidget(P)}
              ${c?i`<button class="drag" aria-label="Element verschieben" @pointerdown=${_=>this.begin(_,P,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${P.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${_=>this.begin(_,P,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:l}
            </article>`})}
            ${c&&!n.widgets.length?i`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:l}
          </div>
          ${this.renderNavigation(z)}
          </div>
          </div>
          </div>
        </div>
        ${c?i`<div class="side-grip" @pointerdown=${P=>this.resizeSide(P)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Dashboard"]].map(([P,u])=>i`<button class=${this._inspectorTab===P?"active":""} @click=${()=>this._inspectorTab=P}>${u}</button>`)}</div>${this._inspectorTab==="page"?this.dashboardSettings(n,e,f):this._inspectorTab==="cards"?i`<h3>Kartenbibliothek</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${B.filter(([P])=>!this.singleDashboard||["clock","weather"].includes(P)&&!n.widgets.some(u=>u.kind===P)).map(([P,u])=>i`<button @click=${()=>this.add(P)}><ha-icon icon=${"mdi:"+L[P]}></ha-icon><span>${u}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${n.widgets.map(P=>i`<button class="layer-row" @click=${()=>{this._selected=P.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+L[P.kind]}></ha-icon>${P.title}</button>`)} `:this.inspector()}</aside>`:l}
      </main>
    </div>`}static styles=[ge(r),r`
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
    .info-editor{padding:0}
    .info-preview{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;min-height:110px;padding:16px 8px;border:1px solid #3a5064;border-radius:14px;background:radial-gradient(ellipse at 12% 0,#8e7968,transparent 72%),linear-gradient(132deg,#546475,#24394a)}
    .info-editor .info-form{display:grid;gap:12px;min-width:0}
    .info-editor .info-form[hidden]{display:none}
    .info-editor .info-row{background:#101b2a;padding:12px;border-radius:12px}
    .info-editor .info-row summary{cursor:pointer}
    .info-editor .info-pair,.info-editor .info-adds,.info-editor .info-tabs,.info-editor .info-icons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    .info-editor .info-tabs{grid-template-columns:repeat(3,minmax(0,1fr));margin:12px 0}
    .info-editor .info-icons{grid-template-columns:repeat(6,minmax(0,1fr))}
    .info-editor .info-icons button,.info-editor .info-tabs button{display:grid;place-items:center;min-height:36px;padding:4px;font-size:12px}
    .info-editor button[aria-pressed=true]{background:#26485a;color:#b7f3ed;border-color:#78cecd}
    .info-editor ha-icon{--mdc-icon-size:18px}
    .info-editor .info-placement-note{padding:8px 0;font-size:13px}
    .info-editor .info-placement-note button{padding:5px}
    .info-editor .info-preview-card{margin:0}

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

   `]}customElements.get(a+"-dashboard-editor")||customElements.define(a+"-dashboard-editor",p);class m extends p{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===!0||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(e){this._kioskOverride=e,this.requestUpdate()}_kioskKey=e=>{e.key==="Escape"&&this.kioskActive&&this.setKiosk(!1)};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._kioskKey),this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey),super.disconnectedCallback()}updated(e){super.updated(e),this.syncKiosk()}syncKiosk(){let e=this.kioskActive;Object.assign(this.style,{position:e?"fixed":"",inset:e?"0":"",zIndex:e?"2147483000":"",width:e?"100vw":"",height:e?CSS.supports("height","100dvh")?"100dvh":"100vh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:e?"var(--primary-background-color, #101827)":""})}}customElements.get(a+"-dashboard-panel")||customElements.define(a+"-dashboard-panel",m);class k extends p{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}}customElements.get(a+"-dashboard-card")||customElements.define(a+"-dashboard-card",k)}function ht(o,i){let r=(i.angle+(o.rotation??0))*Math.PI/180,l=o.diameter/2+.1;return{x:o.x+Math.sin(r)*l,z:o.z+Math.cos(r)*l,y:o.y+o.height*i.height/100+(o.kind==="solar_thermal"?Math.cos(i.angle*Math.PI/180)*l*Math.tan((o.pitch??0)*Math.PI/180):0),port:o.id+":"+i.id}}function pt(o,i){if(!o.length)return null;let r=o.slice(1).map((w,y)=>Math.hypot(w.x-o[y].x,w.y-o[y].y,w.z-o[y].z)),l=Math.min(1,Math.max(0,Number.isFinite(i)?i:0))*r.reduce((w,y)=>w+y,0);for(let w=0;w<r.length;w++){let y=r[w];if(y>1e-9&&l<=y+1e-9){let D=o[w],S=o[w+1],I=Math.min(1,l/y);return{x:D.x+(S.x-D.x)*I,y:D.y+(S.y-D.y)*I,z:D.z+(S.z-D.z)*I,dx:(S.x-D.x)/y,dy:(S.y-D.y)/y,dz:(S.z-D.z)/y}}l-=y}return{...o[o.length-1],dx:0,dy:1,dz:0}}var xt=o=>JSON.stringify([o.plan,o.floor,o.tank,o.port]);function ut(o,i){let r={ports:[],tanks:[],rooms:[],local:[]},l=[{id:"main",building:o,site:{on:!0,x:0,y:0,rot:0}},...i.filter(w=>w.site?.on&&w.building)];for(let w of l){if(!w.building||!w.site)continue;let y=w.site,D=y.rot*Math.PI/180,S=Math.cos(D),I=Math.sin(D),A=($,E)=>({x:$*S-E*I+y.x,z:$*I+E*S+y.y});for(let $ of w.building.floors){for(let N of $.rooms??[])r.rooms.push({plan:w.id,floor:$.id,name:N.name,points:N.points.map(([M,B])=>A(M,B))});let E=new Map;for(let N of $.thermal?.tanks??[]){let M={...A(N.x,N.z),plan:w.id,floor:$.id,floorName:$.name,tank:N.id,name:N.name,kind:N.kind??"storage",diameter:N.diameter,elevation:$.elevation,y:$.elevation+N.y,ports:[]};for(let B of N.ports??[]){let L={plan:w.id,floor:$.id,tank:N.id,port:B.id},H=ht(N,B),K=H.y,x={...A(H.x,H.z),y:$.elevation+K},t={ref:L,key:xt(L),point:x,role:B.role,name:B.name,tankName:N.name,floorName:$.name,height:B.height,angle:((B.angle+(N.rotation??0)-y.rot)%360+360)%360,localHeight:K};r.ports.push(t),M.ports.push(t),E.set(N.id+":"+B.id,x)}r.tanks.push(M)}for(let N of $.thermal?.pipes??[])r.local.push({role:N.role,points:N.points.map(M=>(M.port?E.get(M.port):void 0)??{...A(M.x,M.z),y:$.elevation+M.y})})}}return r}function ni(o){let i,r=Ae({...o,icon:l=>i(l)});i=it({...o,weatherNames:r.weatherNames,hsHeatCatalog:ut,hsPipeAt:pt}),ct({...o,...r,icon:i,prefix:"hs3d"})}export{ni as registerDashboard};
