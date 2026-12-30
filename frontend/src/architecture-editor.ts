// Editor additions are shared with the shipped HomeStudio editor. The hook preserves the
// customised heat, energy, dashboard and property tools rather than replacing the editor.
import { orderQuad, quadSize, stretchFrom, warpQuad } from "./backdrop-tools.ts";

type P = [number, number];
export function bearingPoint(start: P, metres: number, degrees: number): P {
  const a = degrees * Math.PI / 180;
  return [Math.round((start[0] + metres * Math.cos(a)) * 10000) / 10000, Math.round((start[1] + metres * Math.sin(a)) * 10000) / 10000];
}
export function measurePoints(points: P[]): {length: number; angle?: number} {
  if (points.length < 2) return {length:0};
  const [a,b,c] = points;
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if (!c) return {length};
  const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]];
  const d=Math.hypot(...u)*Math.hypot(...v);
  return {length,angle:d>1e-8?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/d)))*180/Math.PI:undefined};
}
type Editor = any;
type Tag = (s:TemplateStringsArray,...values:any[])=>any;
const round=(n:number)=>Math.round(n*1000)/1000;
const validColor=(s:any)=>typeof s==="string"&&/^#[0-9a-f]{6}$/i.test(s);
type EditorDeps={html:Tag;svg:Tag;storeImage:(h:any,id:string,data:string)=>Promise<any>;uid:(s:string)=>string;prefix:string;viewTag:string;mainUrl:string};
export function installArchitectureEditor(C:any,{html,svg,storeImage,uid,prefix,viewTag,mainUrl}:EditorDeps) {
  const p=C.prototype;
  if(p.__hs37Installed)return;
  p.__hs37Installed=true;
  const state=new WeakMap<Editor,any>();
  const S=(e:Editor)=>{let s=state.get(e);if(!s){s={measure:null,points:[],angle:45,quad:null,first:null,check:null};state.set(e,s)}return s};
  const de=(e:Editor,a:string,b:string)=>String(e.hass?.language??"de").startsWith("de")?a:b;
  const btn=(_e:Editor,label:string,click:()=>void,disabled=false)=>html`<button class="${prefix}-btn" type="button" ?disabled=${disabled} @click=${click}>${label}</button>`;
  const wrap=(name:string,f:(e:Editor,old:Function,args:any[])=>any)=>{const old=p[name];if(typeof old==="function")p[name]=function(this:Editor,...args:any[]){return f(this,old,args)}};
  function resetTools(e:Editor){const s=S(e);s.measure=null;s.points=[];s.quad=null;e._bgRuler=null;e._bgMap=null;e._bgLevel=null;e._bgEdit=false;e.requestUpdate()}
  function setMeasure(e:Editor,mode:string){resetTools(e);const s=S(e);s.measure=mode;s.floor=e._floorId;e.requestUpdate()}
  wrap("renderMeasureForm",(e,old,a)=>{
    const s=S(e),m=measurePoints(s.points);
    return html`${old.apply(e,a)}<section><h3>${de(e,"Messen & Winkel","Measure & angles")}</h3>
      <div class="${prefix}-actions">${btn(e,de(e,"Strecke messen","Measure distance"),()=>setMeasure(e,"distance"))}${btn(e,de(e,"Winkel messen","Measure angle"),()=>setMeasure(e,"angle"))}</div>
      ${s.measure?html`<p class="${prefix}-sub">${de(e,"Punkte im Plan anklicken","Click points on the plan")} (${s.points.length}/${s.measure==="angle"?3:2})</p>
      ${s.points.length>=2?html`<p><strong>${e.m(m.length)}${m.angle===undefined?"":" · "+m.angle.toFixed(2)+"°"}</strong></p>`:null}
      ${btn(e,de(e,"Beenden","Finish"),()=>resetTools(e))}`:null}
      ${e.isAdmin?html`<div class="${prefix}-form"><label class="${prefix}-field">${de(e,"Richtung (° ab rechts, im Uhrzeigersinn)","Direction (° clockwise from right)")}<input type="number" step="0.1" .value=${String(s.angle)} @input=${(v:any)=>s.angle=Number(v.target.value)} /></label>
       ${btn(e,de(e,"Wand mit Winkel hinzufügen","Add wall at angle"),()=>{if(!Number.isFinite(s.angle)||!(e._measureLen>0)||!e._draft.length)return;const next=bearingPoint(e._draft.at(-1),e._measureLen,s.angle);if(e._draft.length>=3&&Math.hypot(next[0]-e._draft[0][0],next[1]-e._draft[0][1])<.01)e.closeDraft();else e._draft=[...e._draft,next]},!e._draft.length)}</div>`:null}</section>`;
  });
  wrap("onPointerDown",(e,old,a)=>{
    const ev=a[0],s=S(e);
    if(e.heatStudio)return old.apply(e,a);
    if((s.measure||s.quad)&&s.floor===e._floorId&&ev.button===0&&!e.spaceHeld&&e.floor){
      const pts=s.quad??s.points, max=s.quad?4:s.measure==="angle"?3:2;
      if(pts.length<max){pts.push(e.toWorld(...e.localPoint(ev)));s.pointer=ev.pointerId;ev.preventDefault();e.requestUpdate();return}
    }
    return old.apply(e,a);
  });
  wrap("onPointerUp",(e,old,a)=>{const s=S(e);if(s.pointer===a[0].pointerId){s.pointer=null;return}return old.apply(e,a)});
  wrap("renderBackground",(e,old,a)=>{
    const s=S(e),pts=s.floor===e._floorId?(s.quad??s.points):[];
    if(!pts?.length)return old.apply(e,a);
    const pp=(s.quad&&pts.length===4?orderQuad(pts):pts).map((q:P)=>e.toScreen(q));
    return svg`${old.apply(e,a)}<g pointer-events="none" stroke="#29b6f6" stroke-width="2" fill="none"><polyline points=${pp.map((q:P)=>q.join(",")).join(" ")+(s.quad&&pp.length===4?" "+pp[0].join(","):"")}/>${pp.map((q:P)=>svg`<circle cx=${q[0]} cy=${q[1]} r="5" fill="#29b6f6"/>`)}</g>`;
  });
  wrap("setTool",(e,old,a)=>{const s=S(e);s.measure=null;s.points=[];s.quad=null;return old.apply(e,a)});
  async function pixels(url:string){const img=new Image();img.src=url;await img.decode();const c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext("2d")!;ctx.drawImage(img,0,0);return {img,c,ctx}}
  async function replace(e:Editor,c:HTMLCanvasElement,bg:any,floor:string,center:P,width:number,rotation:number){
    const data=c.toDataURL("image/jpeg",.85),id=uid("img");
    await storeImage(e.hass,id,data);
    if(e._floorId!==floor||e.floor?.background?.image_id!==bg.image_id)return;
    const aspect=c.height/c.width;e._images={...e._images,[id]:{url:data,aspect}};
    e.updateFloor({background:{...bg,image_id:id,width:round(width),x:round(center[0]-width/2),z:round(center[1]-width*aspect/2),rotation}});
    const s=S(e);s.first=s.check=s.quad=null;e.requestUpdate();
  }
  wrap("applyBgRuler",(e,old,a)=>{
    const s=S(e),bg=e.floor?.background,img=bg&&e._images[bg.image_id],pts=e._bgRuler,real=a[0];
    if(!bg||!img||pts?.length!==2||!(real>0))return old.apply(e,a);
    const q=pts.map((v:P)=>e.bgLocal(bg,v,img.aspect)),d:[number,number]=[(q[1][0]-q[0][0])/bg.width,(q[1][1]-q[0][1])/(bg.width*img.aspect)];
    if(s.first?.image===bg.image_id&&s.first.floor===e._floorId){
      const m=(v:any)=>({d:[v.d[0]*bg.width,v.d[1]*bg.width*img.aspect] as P,real:v.real});
      s.check=stretchFrom(m(s.first),m({d,real}));s.checked=true;e._bgRuler=null;e._bgRulerLen=0;e.requestUpdate();return;
    }
    s.first={image:bg.image_id,floor:e._floorId,d,real};s.check=null;s.checked=false;return old.apply(e,a);
  });
  async function applyStretch(e:Editor){
    const s=S(e),bg=e.floor?.background,img=bg&&e._images[bg.image_id],floor=e._floorId,check=s.check;
    if(!e.isAdmin||!bg||!img||!check||s.first?.floor!==floor||s.first.image!==bg.image_id)return;
    const {img:el}=await pixels(img.url),w=bg.width*check.a,h=bg.width*img.aspect*check.b;
    if(!Number.isFinite(w+h)||w<.01||h<.01||w>2000||h>2000)return;
    const k=Math.min(1,2048/Math.max(el.width,el.width*h/w)),c=document.createElement("canvas");c.width=Math.max(8,Math.round(el.width*k));c.height=Math.max(8,Math.round(el.width*h/w*k));c.getContext("2d")!.drawImage(el,0,0,c.width,c.height);
    await replace(e,c,bg,floor,[bg.x+bg.width/2,bg.z+bg.width*img.aspect/2],w,bg.rotation??0);
  }
  async function applyQuad(e:Editor){
    const s=S(e),bg=e.floor?.background,img=bg&&e._images[bg.image_id],floor=e._floorId,pts=s.quad;
    if(!e.isAdmin||!img||!bg||pts?.length!==4||s.floor!==floor)return;
    const {img:el,ctx}=await pixels(img.url),ppm=el.naturalWidth/bg.width;
    const q=orderQuad(pts.map((v:P)=>e.bgLocal(bg,v,img.aspect).map((x:number)=>x*ppm) as P));
    const cross=q.map((v:P,i:number)=>{const a=q[(i+1)%4],b=q[(i+2)%4];return (a[0]-v[0])*(b[1]-a[1])-(a[1]-v[1])*(b[0]-a[0])});
    if(cross.some(v=>v<=1e-4)||q.some(v=>v[0]<-1||v[1]<-1||v[0]>el.naturalWidth+1||v[1]>el.naturalHeight+1))throw Error(de(e,"Bitte vier gültige Bildecken markieren.","Choose four valid picture corners."));
    const [w,h]=quadSize(q);if(w<8||h<8)return;
    const k=Math.min(1,2048/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);
    const out=warpQuad(ctx.getImageData(0,0,el.naturalWidth,el.naturalHeight),q,c.width,c.height),im=c.getContext("2d")!.createImageData(c.width,c.height);im.data.set(out);c.getContext("2d")!.putImageData(im,0,0);
    await replace(e,c,bg,floor,[pts.reduce((n:number,v:P)=>n+v[0],0)/4,pts.reduce((n:number,v:P)=>n+v[1],0)/4],w/ppm,0);
  }
  const run=(e:Editor,fn:()=>Promise<unknown>)=>{const s=S(e);if(s.busy)return;s.busy=true;s.error="";e.requestUpdate();fn().catch(err=>s.error=String(err?.message??err)).finally(()=>{s.busy=false;e.requestUpdate()})};
  wrap("renderBackgroundForm",(e,old,a)=>{
    const s=S(e),bg=a[0]?.background;
    return html`${old.apply(e,a)}${e._bgOpen&&bg&&e.isAdmin?html`<section><h3>${de(e,"Bildkalibrierung","Picture calibration")}</h3>
      <p class="${prefix}-sub">${de(e,"Zwei möglichst rechtwinklige Strecken mit dem vorhandenen Lineal messen. Oder vier Bildecken entzerren.","Measure two near-perpendicular lines with the existing ruler, or rectify four image corners.")}</p>
      ${s.first?.image===bg.image_id?html`<p>${s.check?de(e,"Abweichung: ","Distortion: ")+(s.check.off*100).toFixed(1)+" %":s.checked?de(e,"Messungen zu ähnlich oder widersprüchlich.","Measurements too similar or inconsistent."):de(e,"Erste Strecke gespeichert. Jetzt zweite messen.","First line recorded. Measure second line.")}</p>
      ${s.check?btn(e,de(e,"Proportionen korrigieren","Correct proportions"),()=>run(e,()=>applyStretch(e)),s.busy):null}${btn(e,de(e,"Messung zurücksetzen","Reset measurements"),()=>{s.first=s.check=null;s.checked=false;e.requestUpdate()})}`:null}
      ${btn(e,de(e,"Foto entzerren","Rectify photo"),()=>{resetTools(e);s.quad=[];s.floor=e._floorId;e.requestUpdate()})}
      ${s.quad?html`<p>${s.quad.length}/4 ${de(e,"Ecken","corners")}</p>${btn(e,de(e,"Entzerren","Rectify"),()=>run(e,()=>applyQuad(e)),s.busy||s.quad.length!==4)}${btn(e,de(e,"Abbrechen","Cancel"),()=>resetTools(e))}`:null}
      ${s.error?html`<p role="alert">${s.error}</p>`:null}</section>`:null}`;
  });
  // The existing uploader performs all storage and document updates. Clipboard/drop only call it.
  wrap("connectedCallback",(e,old,a)=>{const r=old.apply(e,a),s=S(e);
    const allowed=(ev:any)=>e.isAdmin&&e.floor&&e.getClientRects().length&&e._bgOpen&&!/^(INPUT|TEXTAREA|SELECT)$/.test(ev.composedPath()[0]?.tagName??"")&&!ev.composedPath()[0]?.isContentEditable;
    const picture=(d:any)=>Array.from(d?.files??[]).find((f:any)=>/^image\/(png|jpeg|webp)$/.test(f.type));
    const take=(ev:any,d:any)=>{const f=allowed(ev)&&picture(d);if(!f)return;ev.preventDefault();if(e.floor.background&&!window.confirm(de(e,"Grundrissbild ersetzen?","Replace floor-plan picture?")))return;resetTools(e);s.first=s.check=null;run(e,()=>e.uploadBackground({target:{files:[f],value:""}}))};
    s.paste=(ev:any)=>take(ev,ev.clipboardData);s.drop=(ev:any)=>take(ev,ev.dataTransfer);s.over=(ev:any)=>{if(allowed(ev)&&Array.from(ev.dataTransfer?.items??[]).some((i:any)=>i.kind==="file"&&i.type.startsWith("image/")))ev.preventDefault()};
    e.addEventListener("paste",s.paste);e.addEventListener("drop",s.drop);e.addEventListener("dragover",s.over);return r;
  });
  function sync(e:Editor){const s=S(e);if(!s.win||s.win.closed){s.win=s.view=null;return}const v=s.view;if(!v)return;
    Object.assign(v,{hass:e.hass,building:e._doc,floorId:e.houseTool?null:e._floorId,roomId:null,wallMode:e.houseTool?"auto":e._wall3d,theme:e._style3d,packs:e.packs,quality:"auto",floorStack:e.houseTool?"stacked":"single",keepRoof:e._tool==="roof"||e._tool==="energy",roomLabels:e._names3d,weather:false,markerMode:"important",heatMode:"none",furnish:false,alerts:false,scenes:false,flows:false});
  }
  function pop(e:Editor){const s=S(e);if(s.win&&!s.win.closed){s.win.focus();return}const win=window.open("","homestudio-live-3d","popup,width=1100,height=800");if(!win){s.popError=true;e.requestUpdate();return}
    try{
      const doc=win.document;doc.title="HomeStudio · Live 3D";doc.body.replaceChildren();
      doc.body.style.cssText="margin:0;background:#101827;height:100vh;overflow:hidden;color:white;font:16px system-ui";
      const note=doc.createElement("p");note.textContent=de(e,"Live-Ansicht lädt …","Loading live view …");note.style.padding="16px";doc.body.append(note);
      s.win=win;s.view=null;s.popError=false;
      // The module is loaded in the new window's own realm: Lit styles and WebGL
      // canvases cannot safely be adopted from another document.
      const script=doc.createElement("script");script.type="module";script.src=mainUrl;
      script.onload=()=>{void win.customElements.whenDefined(viewTag).then(()=>{if(win.closed||s.win!==win)return;const v=doc.createElement(viewTag);v.style.cssText="display:block;width:100%;height:100%";doc.body.replaceChildren(v);s.view=v;sync(e)})};
      script.onerror=()=>{note.textContent=de(e,"Live-Ansicht konnte nicht geladen werden.","Unable to load live view.")};
      doc.head.append(script);win.focus()
    }catch{win.close();s.popError=true;e.requestUpdate()}
  }
  wrap("render3dBar",(e,old,a)=>html`${old.apply(e,a)}<div style="position:absolute;top:10px;right:10px;z-index:5;display:flex;gap:6px;align-items:center">${btn(e,de(e,"Live 3D ↗","Live 3D ↗"),()=>pop(e))}${S(e).popError?html`<span>${de(e,"Popup erlauben","Allow popups")}</span>`:null}</div>`);
  wrap("updated",(e,old,a)=>{const r=old.apply(e,a);const s=S(e);if(s.win&&!s.win.closed){clearTimeout(s.timer);s.timer=setTimeout(()=>sync(e),120)}return r});
  wrap("disconnectedCallback",(e,old,a)=>{const s=S(e);clearTimeout(s.timer);if(s.win&&!s.win.closed)s.win.close();e.removeEventListener("paste",s.paste);e.removeEventListener("drop",s.drop);e.removeEventListener("dragover",s.over);state.delete(e);return old.apply(e,a)});
  const colorForm=(e:Editor,color:any,change:(v:string|null)=>void)=>html`<section><h3>${de(e,"Dachfarbe","Roof colour")}</h3><div class="${prefix}-actions"><input aria-label=${de(e,"Dachfarbe","Roof colour")} type="color" ?disabled=${!e.isAdmin} .value=${validColor(color)?color:"#63686f"} @change=${(v:any)=>change(v.target.value)}>${btn(e,de(e,"Standard","Default"),()=>change(null),!e.isAdmin)}</div></section>`;
  wrap("renderRoomForm",(e,old,a)=>html`${old.apply(e,a)}<section><h3>${de(e,"Bodenfarbe","Floor colour")}</h3><div class="${prefix}-actions"><input aria-label=${de(e,"Bodenfarbe","Floor colour")} type="color" ?disabled=${!e.isAdmin} .value=${validColor(a[0].floor_color)?a[0].floor_color:"#b3885f"} @change=${(v:any)=>{if(e.isAdmin)e.updateRoom({floor_color:v.target.value})}}>${btn(e,de(e,"Materialfarbe","Material colour"),()=>{if(e.isAdmin)e.updateRoom({floor_color:null})},!e.isAdmin)}</div><p class="${prefix}-sub">${de(e,"Im natürlichen Stil bleibt die Materialstruktur erhalten.","In natural styles the material pattern is preserved.")}</p></section>`);
  wrap("renderRoofBasics",(e,old,a)=>html`${old.apply(e,a)}${colorForm(e,e._doc.settings.roof.color,v=>{if(e.isAdmin)e.change((doc:any)=>doc.settings.roof.color=v)})}`);
  wrap("renderRoofSectionForm",(e,old,a)=>html`${old.apply(e,a)}${colorForm(e,a[0].color,v=>{if(e.isAdmin)e.updateRoofSection({color:v})})}`);
  wrap("renderOpeningForm",(e,old,a)=>{const o=a[0];return html`${old.apply(e,a)}${o.type==="window"?html`<section><h3>${de(e,"Festverglasung","Fixed glazing")}</h3><div class="${prefix}-actions">
    ${btn(e,de(e,"Dreiecksfenster","Triangular window"),()=>e.updateOpening({style:"triangle",leaves:1,sill_board:"none"}),!e.isAdmin)}
    ${btn(e,de(e,"Glaswand","Glass wall"),()=>e.updateOpening({style:"glass_wall",sill:0,leaves:1}),!e.isAdmin)}</div>
    ${o.style==="triangle"?html`<p class="${prefix}-sub">${de(e,"Festes Giebelfenster; Höhe und Breite oben einstellen.","Fixed gable window; set height and width above.")}</p>`:null}</section>`:null}`});
}
