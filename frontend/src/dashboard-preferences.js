import { renderInfoSettings } from "./dashboard-info.js";
import { dashboardChrome, dockActions, dockButton, dockIcons, chromeRanges } from "./dashboard-chrome.js";

export const roofPresets = {
  "Sehr früh": [5,25], "Früh":[15,25], "Normal":[25,30], "Spät":[40,25], "Sehr spät":[55,20],
};
export function roofInterval(view, defaults = {}) {
  const start = Math.max(0, Math.min(95, view.roof_fade_start ?? defaults.roof_fade_start ?? 25));
  const span = view.roof_fade_range ?? defaults.roof_fade_range ?? 30;
  return [start, Math.max(start + 1, Math.min(100, start + span))];
}

// Keep the panel's Lit instance, history and save/revision checks.
export function dashboardPreferences(html, nothing, icon) {
  const choices = (labels,selected) => Object.entries(labels).map(([key,label]) =>
    html`<option value=${key} ?selected=${selected===key}>${label}</option>`);
  const sides = {left:"Links",center:"Mitte",right:"Rechts"};
  function chromeFields(host,page,category) {
    const ui=dashboardChrome(page.chrome,page.widgets);
    const set = patch => host.edit(layout=>{
      const target=layout.pages.find(p=>p.id===page.id);
      target.chrome={...target.chrome,...patch};
    });
    const check=(key,label)=>html`<label class="check"><input type="checkbox" data-chrome=${key}
      .checked=${ui[key]} @change=${e=>set({[key]:e.target.checked})}>${label}</label>`;
    const select=(key,label,labels)=>html`<label>${label}<select data-chrome=${key}
      @change=${e=>set({[key]:e.target.value})}>${choices(labels,ui[key])}</select></label>`;
    const range=(key,label,unit="px")=>{
      const [min,max]=chromeRanges[key];
      return html`<label class="setting-range"><span>${label}</span><span class="range-value">
        <input type="number" aria-label=${label+" ("+unit+")"} min=${min} max=${max} .value=${String(ui[key])}
          @change=${e=>{const value=e.target.valueAsNumber;if(Number.isFinite(value))set({[key]:Math.min(max,Math.max(min,value))});else e.target.value=String(ui[key]);}}>
        ${unit}</span><input type="range" aria-label=${label} data-chrome=${key} min=${min} max=${max}
          .value=${String(ui[key])} @input=${e=>set({[key]:e.target.valueAsNumber})}></label>`;
    };
    function buttonFields(key) {
      const update=(index,patch)=>set({[key]:ui[key].map((b,i)=>i===index?{...b,...patch}:b)});
      const move=(index,offset)=>{
        const buttons=ui[key].slice();
        buttons.splice(index+offset,0,...buttons.splice(index,1));
        set({[key]:buttons});
      };
      return html`
        ${ui[key].map((b,i)=>html`<details class="dock-item">
          <summary>${icon(b.icon)} ${b.label}${b.visible?"":" · ausgeblendet"}</summary>
          <label>Aktion<select aria-label="Modellaktion" @change=${e=>{
            const action=e.target.value;
            update(i,{action,...(b.label===dockActions[b.action]?{label:dockActions[action]}:{}),...(b.icon===b.action?{icon:action}:{})});
          }}>${choices(dockActions,b.action)}</select></label>
          <label>Symbol<select @change=${e=>update(i,{icon:e.target.value})}>${choices(dockIcons,b.icon)}</select></label>
          <label>Beschriftung<input maxlength="40" .value=${b.label} @change=${e=>update(i,{label:e.target.value.trim()||dockActions[b.action]})}></label>
          <label class="check"><input type="checkbox" .checked=${b.visible} @change=${e=>update(i,{visible:e.target.checked})}>Sichtbar</label>
          <label class="check"><input type="checkbox" .checked=${b.showLabel} @change=${e=>update(i,{showLabel:e.target.checked})}>Text anzeigen</label>
          <div class="button-order">
            <button aria-label="Nach vorne" ?disabled=${!i} @click=${()=>move(i,-1)}>↑</button>
            <button aria-label="Nach hinten" ?disabled=${i===ui[key].length-1} @click=${()=>move(i,1)}>↓</button>
            <button @click=${()=>set({[key]:ui[key].filter((_,j)=>j!==i)})}>Entfernen</button>
          </div>
        </details>`)}
        <select aria-label=${key==="buttons"?"Schaltfläche hinzufügen":"Kamerataste hinzufügen"} ?disabled=${ui[key].length>=12} @change=${e=>{
          const action=e.target.value;
          if(action) set({[key]:[...ui[key],dockButton(action)]});
          e.target.value="";
        }}><option value="">＋ Schaltfläche hinzufügen</option>${choices(dockActions,"")}</select>
        <button @click=${()=>set({[key]:undefined})}>Standardschaltflächen</button>`;
    }
    const captureDistance=e=>{
      const widget=page.widgets.find(w=>w.kind==="building");
      const distance=host.cameraElement(widget)?.viewer?.thermalHooks?.nearestCardDistance?.();
      const status=e.currentTarget.parentElement.querySelector("[role=status]");
      if(!Number.isFinite(distance)){status.textContent="Bitte einen Speicher mit Infokarte in die Sicht der Kamera bringen.";return;}
      const value=Math.min(chromeRanges.thermalCardDistance[1],Math.ceil(distance)+1);
      status.textContent="Gemessene Entfernung: "+distance.toFixed(1)+" m · Sichtweite "+value+" m";
      set({thermalCardDistance:value});
    };
    const sections={
      info:()=>renderInfoSettings(html,nothing,host,page),
      navigation:()=>html`<details class="studio-section prefs" open><summary>Navigation & Seitenleiste</summary>
        ${check("showHomeStatus","Lichtstatus und vorhandene Tür- und Fensterkontakte")}
        ${check("showWaste","Müllabfuhr in Home anzeigen")}
        ${ui.showWaste?html`<hs3d-waste-settings .hass=${host.hass} .sources=${ui.wasteSources} .dates=${ui.wasteDates} @dates-change=${e=>set({wasteDates:e.detail})} @sources-change=${e=>set({wasteSources:e.detail})}></hs3d-waste-settings>`:nothing}
        ${range("sidebarWidth","Breite der Seitenleiste")}
        ${range("pathOpacity","Pfad-Deckkraft","%")}
      </details><details class="studio-section prefs"><summary>Zusätzliche Navigationsleiste</summary>${host.navigationSettings()}</details>`,
      model:()=>html`<details class="studio-section prefs" open><summary>Haus & Dach</summary>
        ${range("wallTransparency","Außenwand-Transparenz","%")}
        ${range("roofTransparency","Dachtransparenz","%")}
        <small>0 % = undurchsichtig, 100 % = unsichtbar.</small>
      </details><details class="studio-section prefs" open><summary>3D-Beschriftungen</summary>
        ${check("showFloorPins","Etagen-Hologramme anzeigen")}
        ${ui.showFloorPins?html`${range("floorPinDistance","Etagen sichtbar bis","m")}${range("floorPinSize","Etagen-Größe","%")}${range("floorPinOpacity","Etagen-Deckkraft","%")}`:nothing}
        <div class="settings-subgroup">
          <h4>Wärme-Hologramme</h4>
          ${range("thermalBadgeDistance","Speicher-Temperaturen","m")}
          ${range("thermalCardDistance","Speicher-Infokarten","m")}
          <button @click=${captureDistance}>Entfernung in Vorschau übernehmen</button>
          <small role="status" aria-live="polite"></small>
          ${range("thermalPipeDistance","Messpunkte an Leitungen","m")}
          <small>Maximaler Abstand von der Kamera zum Objekt. 0 m bedeutet aus. Wände verdecken weiterhin Anzeigen.</small>
        </div>
      </details><details class="studio-section prefs"><summary>Performance</summary>
        ${check("compactEffects","Glaseffekte reduzieren")}
      </details>`,
      header:()=>html`<details class="studio-section prefs" open><summary>Kopfbereich</summary>
        ${select("headerMode","Darstellung",{floating:"Schwebend",classic:"Eigene Zeile"})}
        ${check("showTitle","Titel anzeigen")}${check("showKiosk","Kiosktaste anzeigen")}
        ${check("showGreeting","Begrüßung anzeigen")}
        ${ui.showGreeting?html`<label>Begrüßung<input maxlength="120" data-chrome="greeting"
          .value=${ui.greeting} @change=${e=>set({greeting:e.target.value})}></label>`:nothing}
        ${select("headerAlign","Titelposition",sides)}
        ${range("headerSize","Größe","%")}${range("headerGap","Randabstand")}
        ${check("headerGlass","Glasfläche")}${range("headerOpacity","Deckkraft","%")}
        ${check("headerShadow","Schatten")}
      </details>
      <details class="studio-section prefs"><summary>Wetter & Uhrzeit</summary>
        ${check("showWeather","Wetter anzeigen")}${check("showClock","Uhrzeit anzeigen")}${check("showDate","Datum anzeigen")}
        ${ui.showWeather ? html`<label>Wetterquelle<select @change=${ev=>{
          const id=ev.target.value;
          host.edit(layout=>{
            const target=layout.pages.find(p=>p.id===page.id);
            const widget=target.widgets.find(w=>w.kind==="weather");
            if(widget) widget.entityId=id;
            else if(id) target.widgets.push({kind:"weather",id:"weather_"+Date.now(),title:"Wetter",entityId:id,bounds:{x:0,y:0,width:20,height:20}});
          });
        }}>${choices({"":"Automatisch",...Object.fromEntries(Object.keys(host.hass.states).filter(id=>id.startsWith("weather.")).map(id=>[id,host.hass.states[id].attributes.friendly_name||id]))},page.widgets.find(w=>w.kind==="weather")?.entityId||"")}</select></label>`:nothing}
      </details>`,
      controls:()=>html`<details class="studio-section prefs" open><summary>Leisten verschieben</summary>
        <label class="check"><input type="checkbox" data-move-bars .checked=${!!host.moveBars}
          @change=${e=>{host.moveBars=e.target.checked;host.requestUpdate();}}>Griffe in der Vorschau anzeigen</label>
        <small>Leisten am Griff ziehen und das Dashboard speichern.</small>
        <button @click=${()=>set({positions:{}})}>Positionen zurücksetzen</button>
      </details>
      <details class="studio-section prefs"><summary>Bedienleiste</summary>
        ${select("dockPosition","Position",{bottom:"Unten",top:"Oben",left:"Links",right:"Rechts"})}
        ${select("dockDirection","Anordnung",{horizontal:"Waagerecht",vertical:"Senkrecht"})}
        ${select("dockAlign","Ausrichtung",{start:"Anfang",center:"Mitte",end:"Ende"})}
        ${range("dockSize","Symbolgröße")}${range("dockGap","Abstand")}
        <label>Hintergrund<input type="color" data-chrome="dockColor" .value=${ui.dockColor}
          @change=${e=>set({dockColor:e.target.value})}></label>
        ${range("dockOpacity","Deckkraft","%")}${range("dockBlur","Glasstärke")}${check("dockShadow","Schatten")}
        ${buttonFields("buttons")}
      </details>
      <details class="studio-section prefs"><summary>Kameratasten</summary>
        ${buttonFields("cameraButtons")}
      </details>`
    };
    return sections[category]?.()??nothing;
  }

  function roofFields(host,widget,defaults) {
    const view=widget.view??{};
    const mode=view.roof_mode ?? (widget.showRoof===false?"hidden":view.roof_fade===false?"always":"auto");
    const [start,end]=roofInterval(view,defaults);
    const preset=Object.keys(roofPresets).find(k=>roofPresets[k][0]===start&&roofPresets[k][1]===end-start)??"custom";
    function change(patch,extra={}) {
      host.editWidget(widget.id,{view:{...view,...patch},...extra});
    }
    function interval(a,b) {
      change({roof_mode:"auto",roof_fade:true,roof_fade_start:a,roof_fade_range:b-a},{showRoof:true});
    }
    function capture(first,ev) {
      const v=host.cameraElement(widget)?.viewer;
      const zoom=Math.round(v?.roofZoomPercent?.());
      const status=ev.currentTarget.closest(".roof-settings").querySelector("[role=status]");
      if(!Number.isFinite(zoom)||v.roomId||v.floorId&&v.floors.length>1){
        status.textContent="Bitte zuerst die Hausansicht öffnen.";
        return;
      }
      if(first?zoom>95:zoom<=start){
        status.textContent=first?"Für den Beginn etwas herauszoomen.":"Für das Ende näher heranzoomen als beim Beginn.";
        return;
      }
      status.textContent=(first?"Beginn":"Ende")+" bei "+zoom+" % übernommen.";
      if(first) interval(zoom,zoom>=end?Math.min(100,zoom+30):end);
      else interval(start,zoom);
    }
    const slider=(key,label,val,min,max,step,unit,save)=>html`<label>${label} · ${val} ${unit}
      <input type="range" data-roof=${key} min=${min} max=${max} step=${step} .value=${String(val)}
        @input=${e=>save(e.target.valueAsNumber)}></label>`;
    return html`<details class="studio-section prefs roof-settings"><summary>Dachanimation</summary>
      <label>Dachverhalten<select data-roof="roof_mode" @change=${ev=>{
        const value=ev.target.value;
        change({roof_mode:value,roof_fade:value==="auto"},{showRoof:value!=="hidden"});
      }}>${choices({auto:"Beim Heranzoomen",always:"Immer sichtbar",hidden:"Immer ausgeblendet",manual:"Manuell per Schaltfläche"},mode)}</select></label>
      ${mode==="manual"?html`<label class="check"><input type="checkbox" .checked=${widget.showRoof!==false}
        @change=${e=>change({},{showRoof:e.target.checked})}>Beim Öffnen sichtbar</label>`:nothing}
      ${mode==="auto"?html`
        <label>Zeitpunkt<select data-roof="preset" @change=${e=>{
          const key=e.target.value;
          if(key==="custom"){e.target.closest("details").querySelector(".roof-range").open=true;return;}
          const [a,span]=roofPresets[key];interval(a,a+span);
        }}>${choices({...Object.fromEntries(Object.keys(roofPresets).map(k=>[k,k])),custom:"Benutzerdefiniert"},preset)}</select></label>
        <div class="fade-strip" style=${"--start:"+start+"%;--end:"+end+"%"}></div>
        <small class="muted">${start} % bis ${end} % · Je höher der Wert, desto näher kannst du ans Haus heranzoomen.</small>
        <button data-capture="start" @click=${e=>capture(true,e)}>Ausblendung hier beginnen</button>
        <button data-capture="end" @click=${e=>capture(false,e)}>Dach hier vollständig ausblenden</button>
        <small role="status" aria-live="polite"></small>
        <details class="roof-range"><summary>Zoombereich anpassen</summary>
        ${slider("roof_fade_start","Beginn",start,0,95,1,"%",a=>interval(a,Math.min(100,Math.max(a+1,end))))}
        ${slider("roof_fade_end","Ende",end,start+1,100,1,"%",b=>interval(start,b))}
        </details>`:nothing}
      <label class="check"><input type="checkbox" data-roof="roof_animation" .checked=${view.roof_animation!==false}
        @change=${e=>change({roof_animation:e.target.checked})}>Übergang animieren</label>
      ${view.roof_animation===false?nothing:html`
        ${slider("roof_duration","Dauer",view.roof_duration??600,0,3000,50,"ms",v=>change({roof_duration:v}))}
        <label>Bewegung<select data-roof="roof_fade_only" @change=${e=>change({roof_fade_only:e.target.value==="fade"})}>
          ${choices({lift:"Anheben und ausblenden",fade:"Nur ausblenden"},view.roof_fade_only?"fade":"lift")}</select></label>
        ${view.roof_fade_only?nothing:slider("roof_lift","Anhebung",view.roof_lift??2.2,0,6,0.1,"m",v=>change({roof_lift:v}))}`}
      <small class="muted">Im Wärme-Fokus bleibt das Dach ausgeblendet.</small>
      <button @click=${()=>{
        const next={...view};
        for(const key of Object.keys(next)) if(key.startsWith("roof_")) delete next[key];
        host.editWidget(widget.id,{view:next,showRoof:true});
      }}>Hauseinstellung übernehmen</button>
    </details>`;
  }
  return {chromeFields,roofFields};
}
