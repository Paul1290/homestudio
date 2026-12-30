// Room heating configuration and plan preview from the existing HomeStudio implementation.
import {normalizeRoomHeating,heatingLoops} from "../floor-heating-geometry.js";
export function floorHeatingEditorMethods({html:m,svg:T,nothing:w,bounds}){return {
renderHeatingOverlay(e){let t=this._doc.settings.homestudio_heating,n=["#ff782e","#48c9f0","#c194ff","#8bd66d","#ffd15c","#ff6ba8","#62e1c4","#d5a676","#7895ff","#e8e8ec","#cae66a","#f09191"];return T`<g class="hs3d-heating-overlay" pointer-events="none">${e.rooms.map(i=>{let s=normalizeRoomHeating(i.heating??{mode:t?.mode??"surface",entity:t?.entities[i.id]??null});if(i.outdoor||s.mode!=="loops")return w;let o=heatingLoops(i.points,s);return T`<g>${o.circuits.map((r,l)=>r.shapes.map(c=>T`<polygon points=${c.map(d=>this.toScreen(d).join(",")).join(" ")} fill=${o.circuits.length===1?s.color:n[l%n.length]} opacity=${s.brightness} stroke="none"/>`))}</g>`})}</g>`},
renderHomeStudioHeating(e){let t=this._doc.settings.homestudio_heating,n=normalizeRoomHeating(e.heating??{mode:t?.mode??"surface",entity:t?.entities[e.id]??null}),i=b=>{if(this.isAdmin&&!this._doc.settings.lock_plan)this.updateRoom({heating:normalizeRoomHeating({...n,...b})})},s=bounds(e.points),o=Math.max(.1,s.x1-s.x0),r=Math.max(.1,s.z1-s.z0),l=Math.max(o,r)*.07,c=b=>b.map(_=>_.join(",")).join(" "),d=n.mode==="loops"?heatingLoops(e.points,n):{circuits:[],splits:[]},h=n.circuitCount??1,p=["#ff782e","#48c9f0","#c194ff","#8bd66d","#ffd15c","#ff6ba8","#62e1c4","#d5a676","#7895ff","#e8e8ec","#cae66a","#f09191"],u=b=>h===1?n.color:p[b%p.length],g=(b,_)=>{if(!Number.isFinite(_))return;let v=[...d.splits],y=(v[b-1]??0)+.001,$=(v[b+1]??1)-.001;y>$||(v[b]=Math.max(y,Math.min($,_/100)),i({circuitSplits:v}))},f=(b,_,v,y,$,S)=>m`
      <label class="hs3d-field">${b}
        <input type="number" min=${y} max=${$} step=${S} .value=${String(Math.round(n[_]*v*100)/100)} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)}
          @change=${E=>{let k=E.target.valueAsNumber;Number.isFinite(k)&&i({[_]:k/v})}} />
      </label>`;return m`<details class="hs3d-points" ?open=${!!n.entity}>
      <summary>Fußbodenheizung</summary>
      <div class="hs3d-form">
        ${this.entitySelect("Heizungsentit\xE4t",n.entity,void 0,this.entityOptions(b=>/^(climate|switch|binary_sensor|sensor|input_boolean)\./.test(b)),b=>i({entity:b==="none"?null:b}))}
        <label class="hs3d-field hs3d-wide">Darstellung
          <select .value=${n.mode} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({mode:b.target.value})}>
            <option value="off">Aus</option><option value="surface">Fläche</option><option value="loops">Schleifen</option>
          </select>
        </label>
        ${n.mode==="loops"?m`
          <label class="hs3d-field hs3d-wide">Verlegeart
 <select .value=${n.pattern} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({pattern:b.target.value})}><option value="spiral">Schnecke · gegenläufig</option><option value="meander">Schlangenform</option></select>
 </label>
 ${n.pattern==="spiral"?m`<label class="hs3d-field hs3d-wide">Anschlussseite
 <select .value=${n.startSide} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({startSide:b.target.value})}><option value="top">Oben</option><option value="right">Rechts</option><option value="bottom">Unten</option><option value="left">Links</option></select>
 </label>
 ${f("Wandabstand (cm)","edgeGap",100,2,60,1)}
 ${f("Kurvenradius (cm)","bendRadius",100,2,30,1)}`:w}
 ${f("Rohrabstand (cm)","spacing",100,8,60,1)}
          ${f("Rohrdicke (mm)","width",1e3,5,Math.min(60,n.spacing*1e3/3),1)}
          ${h>1?m`<label class="hs3d-field hs3d-wide">Trennabstand Heizkreise (cm)
            <input type="number" min="0" max="80" step="5" .value=${String(Math.round((n.circuitGap??.3)*100))} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)}
              @change=${b=>{let _=b.target.valueAsNumber;Number.isFinite(_)&&i({circuitGap:_/100})}}/>
          </label>`:w}
          <label class="hs3d-field hs3d-wide">Teilungsrichtung (Standard)
            <select .value=${n.direction} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({direction:b.target.value})}>
              <option value="horizontal">Horizontal · oben / unten</option><option value="vertical">Vertikal · links / rechts</option>
            </select>
          </label>
          <label class="hs3d-field hs3d-wide">Anzahl Heizkreise
            <input type="number" min="1" max="12" step="1" .value=${String(h)} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)}
              @change=${b=>{let _=b.target.valueAsNumber;Number.isFinite(_)&&i({circuitCount:_,circuitSplits:null})}}/>
          </label>
          ${h>1?m`
            <label class="hs3d-field hs3d-wide">Aufteilung
              <select .value=${n.circuitSplits?"manual":"auto"} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({circuitSplits:b.target.value==="manual"?d.splits:null})}>
                <option value="auto">Automatisch · ähnliche Rohrlängen</option><option value="manual">Manuell · Grenzen verschieben</option>
              </select>
            </label>
            ${n.circuitSplits?d.splits.map((b,_)=>m`<label class="hs3d-field hs3d-wide">Grenze ${_+1} / ${_+2} · ${(b*100).toFixed(1)} %
              <input type="range" min=${((d.splits[_-1]??0)+.001)*100} max=${((d.splits[_+1]??1)-.001)*100} step="0.1" .value=${String(b*100)} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${v=>g(_,v.target.valueAsNumber)}/>
            </label>`):w}
            <p class="hs3d-sub hs3d-wide">Die Teilungsrichtung bestimmt die Schnittlinie. Horizontal trennt oben/unten, vertikal links/rechts. Jede weitere Grenze teilt die verbleibende Fläche.</p>
          `:w}`:w}
        ${n.mode!=="off"?m`
          <label class="hs3d-field">Farbe<input type="color" .value=${n.color} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${b=>i({color:b.target.value})}/></label>
          ${f("Leuchtst\xE4rke (%)","brightness",100,5,100,5)}
        `:w}
        <div class="hs3d-wide" style="border:1px solid var(--divider-color,#46566b);border-radius:8px;overflow:hidden;padding:8px;background:#111b2b">
          <div style="font-size:12px;color:#c3d2e6;margin-bottom:5px">2D-Vorschau · Heizung aktiv</div>${d.circuits.some(c=>c.fallback)?m`<p class="hs3d-sub">Für diese Teilfläche konnte keine durchgehende Konturschnecke berechnet werden. Ersatzdarstellung: Schlangenform.</p>`:w}
          <svg viewBox=${[s.x0-l,s.z0-l,o+2*l,r+2*l].join(" ")} style="display:block;width:100%;height:160px" role="img" aria-label="Fußbodenheizung Vorschau">
            <polygon points=${c(e.points)} fill="#22364d" stroke="#71859d" stroke-width=${Math.max(o,r)*.006}/>
            ${n.mode==="surface"?T`<polygon points=${c(e.points)} fill=${n.color} opacity=${n.brightness*.5}/>`:w}
            ${d.circuits.map((b,_)=>b.shapes.map(v=>T`<polygon points=${c(v)} fill=${u(_)} opacity=${n.brightness}/>`))}
            ${h>1?(d.boundaries??[]).flatMap(segments=>segments.map(([a,b])=>T`<line x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} stroke="#b7c9dc" stroke-dasharray="4 4" vector-effect="non-scaling-stroke" stroke-width="1"/>`)):w}
          </svg>
        </div>
        ${n.mode==="loops"&&h>1?m`<div class="hs3d-wide">
          ${d.circuits.map((b,_)=>m`<div style="padding:6px 0;border-bottom:1px solid var(--divider-color,#46566b)">
            <b style="color:${u(_)}">● Heizkreis ${_+1}</b> · ca. ${Math.round(b.length)} m
            ${b.shapes.length?w:m`<p class="hs3d-sub">Kein Platz für Rohre – Abstand oder Grenze anpassen.</p>`}
            ${_<h-1?m`<label class="hs3d-field hs3d-wide">Teilungsrichtung Grenze ${_+1} / ${_+2}
              <select .value=${n.circuitDirections?.[_]??""} ?disabled=${(!this.isAdmin||this._doc.settings.lock_plan)} @change=${ev=>{let dirs=Array.from({length:h},(v,j)=>n.circuitDirections?.[j]??null);dirs[_]=ev.target.value||null;i({circuitDirections:dirs})}}>
                <option value="">Raumstandard / automatisch</option><option value="horizontal">Horizontal · oben / unten</option><option value="vertical">Vertikal · links / rechts</option>
              </select>
            </label>`:w}
            ${this.entitySelect("Eigene Entit\xE4t (optional)",n.circuitEntities?.[_]??null,n.entity??null,this.entityOptions(v=>/^(climate|switch|binary_sensor|sensor|input_boolean)\./.test(v)),v=>{let y=Array.from({length:h},($,S)=>n.circuitEntities?.[S]??null);y[_]=v==="none"?null:v,i({circuitEntities:y})})}
          </div>`)}
        </div>`:w}
      </div>
      <p class="hs3d-sub">Die Vorschau zeigt die aktive Heizung unabhängig vom aktuellen Zustand. Änderungen werden mit dem Raum gespeichert.</p>
    </details>`}
};}
