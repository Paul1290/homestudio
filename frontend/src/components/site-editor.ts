// ⚙ → Floor plans → Property: where the other buildings stand beside the main one. A view from above with every
// building's outline; drag one to move it, turn it in steps, tick whether it stands on the property at all (a
// holiday flat far away does not). The main plan stays where it is: the others are placed around it.
import { css, html, LitElement, svg } from "lit";
import { fetchBuilding, MAIN_PLAN, updatePlan, type PlanEntry, type PlanSite } from "../api.ts";
import { translate, type I18nKey } from "../i18n.ts";
import { normalizeBuilding, type Building, type Vec2 } from "../model.ts";
import { placePoint } from "../site.ts";
import { generateWalls } from "../geometry/walls.ts";
import { controls, tokens } from "../styles.ts";
import type { HomeAssistant } from "../types.ts";
import { planIcon, planLabel } from "./plan-picker.ts";

type SiteBox = [number, number, number, number];
type SiteWallSnap = { dx: number; dy: number; line: [Vec2, Vec2] };
export function siteWallSnap(moving: readonly [Vec2, Vec2][], fixed: readonly [Vec2, Vec2][], tolerance: number): SiteWallSnap | null {
  let best: SiteWallSnap | null = null, score = Infinity;
  for (const a of moving) for (const b of fixed) {
    const dx=a[1][0]-a[0][0], dy=a[1][1]-a[0][1], len=Math.hypot(dx,dy);
    const ex=b[1][0]-b[0][0], ey=b[1][1]-b[0][1], other=Math.hypot(ex,ey);
    if(len<.15||other<.15)continue;
    const ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
    if((ux*ex+uy*ey)/other>-.999999)continue;
    const project=(p: Vec2)=>(p[0]-a[0][0])*ux+(p[1]-a[0][1])*uy;
    const q0=project(b[0]),q1=project(b[1]);
    const gap=(b[0][0]-a[0][0])*nx+(b[0][1]-a[0][1])*ny;
    if(Math.abs(gap)>tolerance||Math.min(len,Math.max(q0,q1))-Math.max(0,Math.min(q0,q1))<.15)continue;
    const offsets=[q0,q1,q0-len,q1-len].sort((x,y)=>Math.abs(x)-Math.abs(y));
    let along=Math.abs(offsets[0])<tolerance*.65?offsets[0]:0;
    let lo=Math.max(along,Math.min(q0,q1)),hi=Math.min(along+len,Math.max(q0,q1));
    if(hi-lo<.15){along=0;lo=Math.max(0,Math.min(q0,q1));hi=Math.min(len,Math.max(q0,q1));}
    const rank=Math.abs(gap)+Math.abs(along)*.12;
    if(rank>=score)continue;
    score=rank;
    const point=(v: number): Vec2=>[a[0][0]+ux*v+nx*gap,a[0][1]+uy*v+ny*gap];
    best={dx:nx*gap+ux*along,dy:ny*gap+uy*along,line:[point(lo),point(hi)]};
  }
  return best;
}
const NOWHERE: PlanSite = { on: false, x: 0, y: 0, rot: 0 };

export class Fp3dSiteEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    plans: { attribute: false },
    _buildings: { state: true },
    _drag: { state: true },
    _sel: { state: true },
    _camera: { state: true }, _snap: { state: true }, _snapLine: { state: true },
  };

  declare hass: HomeAssistant;
  declare plans: PlanEntry[];
  private declare _buildings: Map<string, Building>;
  /** A building being dragged: its plan and where it stands now (saved when let go). */
  private declare _drag: { plan: string; site: PlanSite; from: Vec2; start: PlanSite; id: number } | null;
  private declare _sel: string | null;
  private declare _camera: SiteBox | null;
  private declare _snap: boolean;
  private declare _snapLine: [Vec2, Vec2] | null;
  private _pan: { id: number; x: number; y: number; box: SiteBox; scale: number } | null = null;
  private asked = new Set<string>();

  constructor() {
    super();
    this.plans = [];
    this._buildings = new Map();
    this._drag = null;
    this._sel = null;
    this._camera = null; this._snap = true; this._snapLine = null;
  }

  private t(key: I18nKey, vars?: Record<string, string | number>): string {
    return translate(this.hass, key, vars);
  }

  protected willUpdate(): void {
    for (const p of this.plans) {
      if (this.asked.has(p.id) || !this.hass) continue;
      this.asked.add(p.id);
      void fetchBuilding(this.hass, p.id).then(
        (res) => (this._buildings = new Map(this._buildings).set(p.id, normalizeBuilding(res.building))),
        () => undefined,
      );
    }
  }

  private siteOf(p: PlanEntry): PlanSite {
    if (this._drag?.plan === p.id) return this._drag.site;
    if (p.id === MAIN_PLAN) return { on: true, x: 0, y: 0, rot: 0 };
    return p.site ?? NOWHERE;
  }

  /** The outline of a plan where it stands: its rooms of every floor. */
  private shapes(p: PlanEntry): Vec2[][] {
    const b = this._buildings.get(p.id);
    if (!b) return [];
    const site = this.siteOf(p);
    return b.floors.flatMap((f) => [...f.rooms.map((r) => r.points), ...(p.id === MAIN_PLAN ? (f.outdoor ?? []).map((a) => a.points) : [])]).map((pts) => pts.map((q) => placePoint(q, site)));
  }

  private async save(plan: string, site: PlanSite): Promise<void> {
    await updatePlan(this.hass, plan, { site });
    this.dispatchEvent(new CustomEvent("plans-changed", { bubbles: true, composed: true }));
  }

  /** A newly placed building stands right of everything there is. */
  private firstPlace(p: PlanEntry): PlanSite {
    const xs = this.plans.filter((q) => q.id !== p.id && this.siteOf(q).on).flatMap((q) => this.shapes(q).flat().map((v) => v[0]));
    return { on: true, x: Math.ceil((xs.length ? Math.max(...xs) : 0) + 3), y: 0, rot: 0 };
  }

  private toPlan(e: MouseEvent): Vec2 | null {
    const svgEl = this.renderRoot.querySelector("svg");
    const m = svgEl?.getScreenCTM();
    if (!svgEl || !m) return null;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [pt.x, pt.y];
  }

private fitBox(): SiteBox {
  const pts=this.plans.filter(p=>this.siteOf(p).on).flatMap(p=>this.shapes(p).flat());
  if(!pts.length)return [-10,-10,20,20];
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  return [Math.min(...xs)-4,Math.min(...ys)-4,Math.max(...xs)-Math.min(...xs)+8,Math.max(...ys)-Math.min(...ys)+8];
}
private currentBox(): SiteBox{return this._camera??this.fitBox()}
private wallFaces(p: PlanEntry, site: PlanSite): [Vec2, Vec2][] {
  const b=this._buildings.get(p.id);
  if(!b)return [];
  const f=[...b.floors].filter(f=>f.rooms.some(r=>r.points.length>=3&&!r.outdoor)).sort((a,b)=>Math.abs(a.elevation)-Math.abs(b.elevation))[0];
  if(!f)return [];
  const walls=generateWalls(f.rooms.filter(r=>!r.outdoor),{exterior:b.settings.wall_exterior,interior:b.settings.wall_interior},f.walls??[]).walls;
  return walls.filter(w=>w.exterior&&w.right>0).flatMap(w=>{
    const dx=w.b[0]-w.a[0],dy=w.b[1]-w.a[1],l=Math.hypot(dx,dy);
    if(l<.15)return [];
    const face=(q: Vec2): Vec2=>placePoint([q[0]+dy/l*w.right,q[1]-dx/l*w.right],site);
    return [[face(w.a),face(w.b)] as [Vec2, Vec2]];
  });
}
private zoom(factor: number, anchor?: Vec2): void {
  if(this._drag||this._pan)return;
  const b=this.currentBox(),fit=this.fitBox();
  const scale=Math.max(fit[2]/30,Math.min(fit[2]*4,b[2]*factor))/b[2];
  const p=anchor??[b[0]+b[2]/2,b[1]+b[3]/2];
  this._camera=[p[0]+(b[0]-p[0])*scale,p[1]+(b[1]-p[1])*scale,b[2]*scale,b[3]*scale];
}
private onWheel(e: WheelEvent): void {
  e.preventDefault();
  this.zoom(Math.exp(Math.max(-300,Math.min(300,e.deltaY))*.0025),this.toPlan(e)??undefined);
}
private panDown(e: PointerEvent): void {
  if(this._drag||this._pan||e.button!==0&&e.button!==1)return;
  e.preventDefault();
  const svgEl=this.renderRoot.querySelector("svg"),m=svgEl?.getScreenCTM();
  if(!svgEl||!m)return;
  const b=this.currentBox();
  this._camera=[...b];
  this._pan={id:e.pointerId,x:e.clientX,y:e.clientY,box:[...b],scale:Math.hypot(m.a,m.b)};
  svgEl.setPointerCapture?.(e.pointerId);
}
private onDown(e: PointerEvent, p: PlanEntry): void {
  if(p.id===MAIN_PLAN||e.button===1||e.shiftKey){this.panDown(e);return}
  if(e.button!==0||this._drag||this._pan)return;
  const at=this.toPlan(e);if(!at)return;
  e.stopPropagation();e.preventDefault();
  const svgEl=this.renderRoot.querySelector("svg");
  svgEl?.setPointerCapture?.(e.pointerId);
  this._camera=[...this.currentBox()];
  const site=this.siteOf(p);
  this._sel=p.id;this._drag={plan:p.id,site,from:at,start:site,id:e.pointerId};
  this._snapLine=null;
}
private onMove(e: PointerEvent): void {
  if(this._pan?.id===e.pointerId){
    const p=this._pan;
    this._camera=[p.box[0]-(e.clientX-p.x)/p.scale,p.box[1]-(e.clientY-p.y)/p.scale,p.box[2],p.box[3]];
    return;
  }
  const d=this._drag,at=d?this.toPlan(e):null;
  if(!d||!at||d.id!==e.pointerId)return;
  const round=(v: number)=>Math.round(v*1000)/1000;
  let site={...d.start,x:Math.round((d.start.x+at[0]-d.from[0])*20)/20,y:Math.round((d.start.y+at[1]-d.from[1])*20)/20};
  this._snapLine=null;
  if(this._snap&&!e.altKey){
    const plan=this.plans.find(p=>p.id===d.plan);
    const m=this.renderRoot.querySelector("svg")?.getScreenCTM();
    const tolerance=Math.min(.65,12/Math.max(1,m?Math.hypot(m.a,m.b):1));
    if(plan){
      const fixed=this.plans.filter(p=>p.id!==d.plan&&this.siteOf(p).on).flatMap(p=>this.wallFaces(p,this.siteOf(p)));
      const hit=siteWallSnap(this.wallFaces(plan,site),fixed,tolerance);
      if(hit){site={...site,x:round(site.x+hit.dx),y:round(site.y+hit.dy)};this._snapLine=hit.line;}
    }
  }
  this._drag={...d,site};
}
private onUp(e: PointerEvent,cancel=false): void {
  if(this._pan?.id===e.pointerId){this._pan=null;return}
  const d=this._drag;
  if(!d||d.id!==e.pointerId)return;
  this._drag=null;this._snapLine=null;
  if(!cancel&&(d.site.x!==d.start.x||d.site.y!==d.start.y))void this.save(d.plan,d.site);
}

  protected render() {
    const shown = this.plans.filter((p) => this.siteOf(p).on);
    const box = this.currentBox();
    return html`<p class="fp3d-hint">${this.t("site_intro")}</p>
<div class="fp3d-site-tools">
      <button type="button" class="fp3d-btn" title="Herauszoomen" aria-label="Herauszoomen" @click=${()=>this.zoom(1.3)}>−</button>
      <button type="button" class="fp3d-btn" title="Hineinzoomen" aria-label="Hineinzoomen" @click=${()=>this.zoom(1/1.3)}>+</button>
      <button type="button" class="fp3d-btn" @click=${()=>{this._camera=null}}>Alles anzeigen</button>
      <label class="fp3d-site-on"><input type="checkbox" .checked=${this._snap} @change=${(e: Event)=>this._snap=(e.target as HTMLInputElement).checked}> Wände einrasten</label>
      <small>Freie Fläche ziehen · Mausrad: Zoom · Alt: frei platzieren</small>
    </div>
      <svg viewBox=${box.join(" ")} @wheel=${(e: WheelEvent)=>this.onWheel(e)} @pointerdown=${(e: PointerEvent)=>this.panDown(e)} @pointermove=${(e: PointerEvent)=>this.onMove(e)} @pointerup=${(e: PointerEvent)=>this.onUp(e)} @pointercancel=${(e: PointerEvent)=>this.onUp(e,true)} @lostpointercapture=${(e: PointerEvent)=>this.onUp(e,true)}>
        ${shown.map((p) => {
          const shapes = this.shapes(p);
          const all = shapes.flat();
          const cx = all.length ? all.reduce((a, v) => a + v[0], 0) / all.length : 0;
          const cz = all.length ? all.reduce((a, v) => a + v[1], 0) / all.length : 0;
          return svg`<g class=${`b ${p.id === MAIN_PLAN ? "main" : ""} ${p.id === this._sel ? "sel" : ""}`} @pointerdown=${(e: PointerEvent) => this.onDown(e, p)}>
            ${shapes.map((s) => svg`<polygon points=${s.map((v) => v.join(",")).join(" ")}></polygon>`)}
            <text x=${cx} y=${cz} font-size=${Math.max(0.6, box[2] / 45)}>${planIcon(p)} ${planLabel(this.hass, this.plans, p.id)}</text>
          </g>`;
        })}
${this._snapLine?svg`<line x1=${this._snapLine[0][0]} y1=${this._snapLine[0][1]} x2=${this._snapLine[1][0]} y2=${this._snapLine[1][1]} stroke="#5dffb0" stroke-width="4" vector-effect="non-scaling-stroke" pointer-events="none"/>`:""}
      </svg>
      <ul class="fp3d-site-list">
        ${this.plans
          .filter((p) => p.id !== MAIN_PLAN)
          .map((p) => {
            const site = this.siteOf(p);
            return html`<li class=${p.id === this._sel ? "sel" : ""}>
              <label class="fp3d-site-on"
                ><input
                  type="checkbox"
                  .checked=${site.on}
                  @change=${(e: Event) => {
                    const on = (e.target as HTMLInputElement).checked;
                    this._sel = p.id;
                    void this.save(p.id, on ? (p.site ? { ...p.site, on: true } : this.firstPlace(p)) : { ...site, on: false });
                  }}
                />${planIcon(p)} ${planLabel(this.hass, this.plans, p.id)}</label
              >
              ${site.on
                ? html`<span class="fp3d-site-turn">
                    <button class="fp3d-btn" title=${this.t("site_turn_left")} @click=${() => void this.save(p.id, { ...site, rot: (site.rot + 345) % 360 })}>↺</button>
                    <span>${Math.round(site.rot)}°</span>
                    <button class="fp3d-btn" title=${this.t("site_turn_right")} @click=${() => void this.save(p.id, { ...site, rot: (site.rot + 15) % 360 })}>↻</button>
                    <button class="fp3d-btn" title=${this.t("site_turn_90")} @click=${() => void this.save(p.id, { ...site, rot: (site.rot + 90) % 360 })}>90°</button>
                  </span>`
                : html`<span class="fp3d-muted">${this.t("site_elsewhere")}</span>`}
            </li>`;
          })}
      </ul>`;
  }

  static styles = [
    tokens,
    controls,
    css`
      :host {
        display: grid;
        gap: 8px;
      }
      .fp3d-hint,
      .fp3d-muted {
        margin: 0;
        color: var(--fp3d-muted);
        font-size: 13px;
      }
      svg {
        width: 100%;
        height: clamp(320px, 52vh, 640px);
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        touch-action: none;
      }
      .b polygon {
        fill: rgba(127, 127, 127, 0.15);
        stroke: var(--fp3d-muted);
        stroke-width: 0.08;
      }
      .b:not(.main) {
        cursor: grab;
      }
      .b:not(.main) polygon {
        fill: rgba(0, 229, 255, 0.12);
        stroke: var(--fp3d-accent);
      }
      .b.sel polygon {
        fill: rgba(0, 229, 255, 0.3);
        stroke-width: 0.14;
      }
      text {
        fill: var(--fp3d-text);
        text-anchor: middle;
        dominant-baseline: middle;
        pointer-events: none;
      }
.fp3d-site-tools { display:flex; flex-wrap:wrap; align-items:center; gap:7px; }
      .fp3d-site-tools small { flex-basis:100%; color:var(--fp3d-muted); font-size:12px; }
      svg { cursor: grab; }
      svg:active { cursor: grabbing; }
      .b polygon { vector-effect: non-scaling-stroke; stroke-width: 1; }
      .b.sel polygon { stroke-width: 2; }
      .fp3d-site-list {
        display: grid;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .fp3d-site-list li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border: 1px solid var(--fp3d-line);
        border-radius: 10px;
      }
      .fp3d-site-list li.sel {
        border-color: var(--fp3d-accent);
      }
      .fp3d-site-on {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .fp3d-site-turn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
    `,
  ];
}

if (!customElements.get("fp3d-site-editor")) customElements.define("fp3d-site-editor", Fp3dSiteEditor);
