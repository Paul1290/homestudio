import {infoCardStyles} from "./dashboard-info-layout.js";
import { dashboardPreferences } from "./dashboard-preferences.js";
// Maintained dashboard implementation, migrated from the 0.3.40 release bundle.
// The narrow dependency bridge in frontend/sync-dashboard-runtime.mjs keeps this
// component independent of the still-migrating main bundle. Alias names below
// preserve the existing Lit templates while the other legacy modules are ported.
import { DASHBOARD_PRESETS as hs40Presets, dashboardColor as hs40Color, dashboardPalette as hs40Palette } from "./dashboard-palette.ts";
import { effectiveBounds, moveBounds, normaliseBounds, resizeBounds, withProfileBounds, isDashboardAction, dashboardPresentation, dashboardNavigation } from "./dashboard-layout.ts";

export function defineDashboardRuntime({
  LitElement: ne, html: f, css: se, nothing: y, repeat: am,
  loadLayout: B_, loadPlans: Zo, loadBuilding: hn, errorText: gr,
  resolveProfile: dm, gaugePercent: cm, parseCardConfig: hm,
  widgetId: Ya, widgetTitle: pm, widgetKinds: mm, widgetIcons: um,
  viewFlags: N_, looks: Rn, translate: P, icon: hs40Icon, prefix = "homestudio",
}) {
const {chromeFields,roofFields}=dashboardPreferences(f,y,hs40Icon);
class DashboardStudio extends ne {
  static properties = { hass: { attribute: false }, editing: { type: Boolean }, _layout: { state: true }, _page: { state: true }, _selected: { state: true }, _device: { state: true }, _actual: { state: true }, _preview: { state: true }, _dirty: { state: true }, _busy: { state: true }, _error: { state: true }, _plans: { state: true }, _catalog: { state: true }, _time: { state: true }, _overrides: { state: true }, _inspectorTab: { state: true }, _snap: { state: true }, _grid: { state: true }, _sideWidth: { state: true }, _historyVersion: { state: true }, _cameraWidget: { state: true }, _frameScale: { state: true } };
  _cameraWidget = "";
  _frameScale = 0.5;
  frameObserver;
  observedWorkspace;
  get frameSize() {
    return {desktop:{width:1440,height:810},tablet:{width:1280,height:800},phone:{width:390,height:844}}[this.device];
  }
  updateFrameScale() {
    const workspace = this.observedWorkspace;
    if (!workspace || !this.editing) return;
    const {width,height} = this.frameSize;
    const availableWidth = Math.max(1, workspace.clientWidth - 28);
    const availableHeight = Math.max(1, workspace.clientHeight - 28);
    this._frameScale = Math.min(1, availableWidth / width, availableHeight / height);
  }
  observeFrame() {
    if (!this.editing) return;
    const workspace = this.renderRoot.querySelector(".workspace");
    if (workspace !== this.observedWorkspace) {
      this.frameObserver?.disconnect();
      this.observedWorkspace = workspace;
      if (workspace) {
        this.frameObserver = new ResizeObserver(() => this.updateFrameScale());
        this.frameObserver.observe(workspace);
      }
    }
    this.updateFrameScale();
  }
  past = [];
  future = [];
  revision = 0;
  loading = false;
  observer;
  timer;
  drag = null;
  constructor() {
    super(), this.editing = false, this._layout = null, this._page = "", this._selected = "", this._device = "tablet", this._actual = "tablet", this._preview = false, this._dirty = false, this._busy = false, this._error = "", this._plans = [], this._catalog = {}, this._time = Date.now(), this._overrides = {}, this._inspectorTab = "cards", this._snap = true, this._grid = true, this._sideWidth = 350, this._historyVersion = 0;
  }
  refreshDisplay = () => {
    if (!this.editing) {
      this.lastRefresh = Date.now();
      this.load();
    }
  };
  connectedCallback() {
    super.connectedCallback(), this.observer = new ResizeObserver(() => {
      let e = this.clientWidth;
      e > 0 && (this._actual = e < 650 ? "phone" : e < 1200 ? "tablet" : "desktop");
    }), this.observer.observe(this), this.timer = window.setInterval(() => {
      this._time = Date.now();
      if (!document.hidden && Date.now() - (this.lastRefresh ?? 0) >= 30000) this.refreshDisplay();
    }, 5e3), window.addEventListener("focus", this.refreshDisplay), window.addEventListener("homestudio-dashboard-saved", this.refreshDisplay), this.hass && this.refreshDisplay();
  }
  disconnectedCallback() {
    this.frameObserver?.disconnect();
    this.observedWorkspace = null;
    this.observer?.disconnect(), window.clearInterval(this.timer), window.removeEventListener("focus", this.refreshDisplay), window.removeEventListener("homestudio-dashboard-saved", this.refreshDisplay), super.disconnectedCallback();
  }
  updated(e) {
    if (this.editing) this.observeFrame();
    if (e.has("hass") && this.hass && !this._layout && !this.loading && !this._error && this.load(), this.editing && (e.has("_selected") || e.has("_layout") || e.has("_page") || e.has("hass"))) for (let t of this.page?.widgets ?? []) t.kind === "building" && this.catalog(!t.planId || t.planId === "site" ? "main" : t.planId);
  }
  async load(e = false) {
    if (!(!this.hass || this.loading || this._busy || !e && this._dirty)) {
      this.loading = true;
      try {
        let t = await B_(this.hass);
        if (!this.isConnected || this._dirty && !e) return;
        if (this._layout === null && this.editing && ["desktop","tablet","phone"].includes(t.layout.displayLayout)) this._device = t.layout.displayLayout;
        (this._layout === null || t.revision !== this.revision || e) && (this._layout = t.layout, this.revision = t.revision, this.hsModes = {}, this._overrides = {}, t.layout.pages.some((n) => n.id === this._page) || (this._page = t.layout.startPageId), this._selected = "", this._dirty = false), this._error = "", this.editing && !this._plans.length && (this._plans = (await Zo(this.hass)).plans);
      } catch (t) {
        this._error = gr(t);
      } finally {
        this.loading = false;
      }
    }
  }
  async catalog(e) {
    if (this._catalog[e] || !this.hass) return;
    let t = this.pending;
    if (!t.has(e)) {
      t.add(e);
      try {
        let n = await hn(this.hass, e);
        this._catalog = { ...this._catalog, [e]: n.building };
      } catch (n) {
        this._error = gr(n);
      } finally {
        t.delete(e);
      }
    }
  }
  pending = /* @__PURE__ */ new Set();
  async save() {
    if (!(!this.hass?.user?.is_admin || !this._layout || this._busy)) {
      this._busy = true, this._error = "";
      try {
        let e = await this.hass.callWS({ type: "homestudio/dashboard/save", layout: this._layout, base_revision: this.revision });
        this.revision = e.revision, this._layout = e.layout, this._dirty = false, window.dispatchEvent(new Event("homestudio-dashboard-saved"));
      } catch (e) {
        this._error = gr(e);
      } finally {
        this._busy = false;
      }
    }
  }
  get hasUnsavedChanges() {
    return this._dirty || this._busy;
  }
  get singleDashboard() { return this.localName !== prefix + "-dashboard-card"; }
  get page() {
    if (!this.singleDashboard) return this._layout?.pages.find(e=>e.id===this._page) ?? this._layout?.pages[0];
    const pages=this._layout?.pages;
    if(!pages?.length) return undefined;
    const start=pages.find(p=>p.id===this._layout.startPageId) ?? pages[0];
    // Preserve legacy pages and widgets in storage; only one house overview is active.
    const selected=start.widgets.some(w=>w.kind==="building")?start:pages.find(p=>p.widgets.some(w=>w.kind==="building"))??start;
    const building=selected.widgets.find(w=>w.kind==="building") ?? {id:"overview_building",kind:"building",title:"Grundstück",planId:"site",bounds:{x:0,y:0,width:100,height:100},view:this.atelierView()};
    return {...selected,widgets:[building,...["clock","weather","settings"].map(kind=>selected.widgets.find(w=>w.kind===kind)).filter(Boolean)]};
  }
  get widget() {
    return this.page?.widgets.find((e) => e.id === this._selected);
  }
  get editHome(){
    return this.canEdit&&this._inspectorTab==="page"&&this._settingsCategory==="info"&&this._editingHome;
  }
  get canEdit() {
    return this.editing && !!this.hass?.user?.is_admin && !this._preview;
  }
  get device() {
    if (this.editing) return this._device;
    let e = new URLSearchParams(location.search).get("layout");
    return dm(this._layout?.displayLayout, this._actual, e);
  }
  edit(e) {
    if (!this.canEdit || this._busy || !this._layout) return;
    this.drag || (this.past.push(this._layout), this.past.length > 60 && this.past.shift(), this.future = [], this._historyVersion++);
    let t = JSON.parse(JSON.stringify(this._layout));
    e(t), this._layout = t, this._dirty = true;
  }
  history(e) {
    if (!this._layout || this._busy) return;
    let t = e ? this.past : this.future, n = e ? this.future : this.past, i = t.pop();
    i && (n.push(this._layout), this._layout = i, this._dirty = true, this._historyVersion++, i.pages.some((r) => r.id === this._page) || (this._page = i.startPageId), this._selected = "");
  }
  resizeSide(e) {
    e.preventDefault();
    let t = e.currentTarget, n = e.clientX, i = this._sideWidth;
    t.setPointerCapture(e.pointerId);
    let r = (a) => this._sideWidth = Math.max(280, Math.min(560, i + n - a.clientX)), s = () => {
      t.removeEventListener("pointermove", r), t.removeEventListener("pointerup", s), t.removeEventListener("pointercancel", s);
    };
    t.addEventListener("pointermove", r), t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s);
  }
  editWidget(e, t) {
    let n = this.page?.id;
    if (t.view || "showRoof" in t || "showFurniture" in t) {
      const next = {...this._overrides};
      delete next[e];
      this._overrides = next;
    }
    this.edit((i) => {
      let r = i.pages.find((s) => s.id === n);
      if (!r) return;
      if (this.singleDashboard && !r.widgets.some(w=>w.id===e)) {
        const virtual=this.page.widgets.find(w=>w.id===e);
        if (virtual) r.widgets.push({...virtual,...t});
      } else r.widgets = r.widgets.map(s=>s.id===e?{...s,...t}:s);
    });
  }
  position(id, bounds) {
    const pageId = this.page?.id;
    this.edit(layout => {
      const page = layout.pages.find(p => p.id === pageId);
      const widget = page?.widgets.find(w => w.id === id);
      if (!widget) return;
      const profile = this.device === "desktop" && !widget.responsive?.desktop ? "base" : this.device;
      page.widgets = page.widgets.map(w => w.id === id ? withProfileBounds(w, profile, bounds) : w);
      // A manually positioned page must actually use its saved positions.
      page.presentation = "free";
      this.hsModes && delete this.hsModes[pageId];
    });
  }
  add(e) {
    if (!this.page || this.page.widgets.length >= 80 || this.singleDashboard && (!["clock","weather"].includes(e)||this.page.widgets.some(w=>w.kind===e))) return;
    let t = Ya(), n = this.page.id, i = e === "building" ? { x: 22, y: 3, width: 75, height: 82 } : e === "navigation" ? { x: 25, y: 87, width: 25, height: 10 } : { x: 3, y: 3 + this.page.widgets.length * 13 % 70, width: 18, height: 12 }, r = { id: t, kind: e, title: pm(e), bounds: i, transparent: e === "building", ...e === "building" ? { planId: "main", showRoof: true, showFurniture: true, view: this.atelierView() } : {}, ...e === "text" ? { text: "Eigener Text" } : {}, ...e === "navigation" ? { targetPageId: this._layout.startPageId } : {} };
    this.edit(layout => {
      const page = layout.pages.find(p => p.id === n);
      page?.widgets.push(r);
      if(page?.chrome && e==="weather") page.chrome.showWeather=true;
      if(page?.chrome && e==="clock") page.chrome.showClock=page.chrome.showDate=true;
      if (page && !this.singleDashboard && page.presentation !== "overview") page.presentation = "free";
    }), this._selected = t, this._inspectorTab = "element";
  }
  atelierView() {
    // New cards only: existing saved house styles/cameras are never overwritten.
    return {theme:"studio_atelier", studio_transparent:true, explode:false, surroundings:false,
      floor_thumbs:false, controls:false, weather:false, markers:"important", quality:"auto", floor_stack:"stacked"};
  }
  starter() {
    if (!this.page || this.page.widgets.length) return;
    const id = this.page.id, buildingId = Ya();
    const box = (x,y,width,height) => ({x,y,width,height});
    const widget = (kind,title,bounds,phone,other={})=>({id:Ya(),kind,title,bounds,responsive:{phone},...other});
    const widgets = [
      widget("building","Haus",box(28,0,72,100),box(0,15,100,67),{
        id:buildingId, planId:"main", transparent:true, showRoof:true, showFurniture:true,view:this.atelierView(),
      }),
      widget("clock","Uhr",box(0,0,28,30),box(0,0,50,15)),
      widget("weather","Wetter",box(0,30,28,35),box(50,0,50,15)),
      widget("settings","Haussteuerung",box(0,65,28,35),box(0,82,100,18),{targetWidgetId:buildingId}),
    ];
    this.edit(layout => {
      const page = layout.pages.find(p => p.id === id);
      page.presentation = "free";
      page.widgets = widgets;
    });
    this._selected = buildingId;
    this._inspectorTab = "element";
  }
  pageAdd() {
    if (!this._layout || this._layout.pages.length >= 20) return;
    let e = Ya();
    this.edit((t) => t.pages.push({ id: e, title: "Neue Seite", presentation: "free", widgets: [] })), this._page = e, this._selected = "";
  }
  pageDelete() {
    if (!this.page || !this._layout || this._layout.pages.length <= 1) return;
    let e = this.page.id;
    this.edit((t) => {
      t.pages = t.pages.filter((n) => n.id !== e), t.startPageId === e && (t.startPageId = t.pages[0].id);
      for (const page of t.pages) for (const widget of page.widgets) {
        if (widget.targetPageId === e) widget.targetPageId = t.startPageId;
        if (widget.action?.kind === "page" && widget.action.pageId === e) widget.action = { kind:"page", pageId: t.startPageId };
      }
      if (t.navigation) t.navigation.items = t.navigation.items.filter(item => item.action.kind !== "page" || item.action.pageId !== e);
    }), this._page = this._layout.startPageId, this._selected = "";
  }
  begin(e, t, n) {
    if (!this.canEdit || e.button !== 0 || this._busy) return;
    e.stopPropagation(), e.preventDefault();
    let i = this.renderRoot.querySelector(".canvas");
    i && (this._selected = t.id, this._inspectorTab = "element", this._layout && (this.past.push(this._layout), this.past.length > 60 && this.past.shift(), this.future = [], this._historyVersion++), this.drag = { id: t.id, pointer: e.pointerId, x: e.clientX, y: e.clientY, rect: i.getBoundingClientRect(), bounds: { ...effectiveBounds(t, this.device) }, resize: n }, e.currentTarget.setPointerCapture(e.pointerId));
  }
  move = (event) => {
    const drag = this.drag;
    if (!drag || drag.pointer !== event.pointerId || !drag.rect.width || !drag.rect.height) return;
    const dx = (event.clientX - drag.x) / drag.rect.width * 100;
    const dy = (event.clientY - drag.y) / drag.rect.height * 100;
    const step = this._snap ? 2 : 0;
    this.position(drag.id, drag.resize ? resizeBounds(drag.bounds, dx, dy, step) : moveBounds(drag.bounds, dx, dy, step));
  };
  end = (e) => {
    this.drag?.pointer === e.pointerId && (this.drag = null);
  };
  hsOverviewKey(page) {
    return "homestudio.overview." + this.localName + "." + page.id;
  }
  get hsColor() {
    return hs40Color(this._layout?.background) || "#101827";
  }
  hsSetColor(value) {
    const color = hs40Color(value);
    if (this.canEdit && this.localName === prefix + "-dashboard-editor" && color && color !== this.hsColor) this.edit((l) => l.background = color);
  }
  hsChooseColor() {
    if (!this.canEdit || this.localName !== prefix + "-dashboard-editor") return y;
    const current = this.hsColor;
    return f`<section class="hs-schemes"><h3>Dashboard-Farben</h3><p>Für alle Seiten und Geräte. Mit „Speichern“ übernehmen.</p><div class="hs-choices">${hs40Presets.map(([label, seed, accent]) => f`<button class="hs-sample" aria-pressed=${current === seed} @click=${() => this.hsSetColor(seed)}><span class="hs-paint" style=${"background:" + seed + ";color:" + accent}><i></i></span>${label}</button>`)}</div>
      <label class="hs-custom">Eigene Farbe <span>${current.toUpperCase()}</span><input aria-label="Eigene Farbe" type="color" .value=${current} @change=${(e) => this.hsSetColor(e.target.value)}></label></section>`;
  }
  hsFreeHeader(page) {
    return f`<header class="hs-top"><div class="hs-title"><strong>${page.title || "Übersicht"}</strong></div>
        ${page.widgets.filter(w => w.kind === "building").length === 1 ? f`<button class="hs-open-overview" aria-label="Interaktive Hausansicht" title="Interaktive Hausansicht" ?disabled=${this.canEdit} @click=${() => this.hsToggleOverview(page, true)}>${hs40Icon("building")}<span>Hausansicht</span></button>` : y}
        ${this.setKiosk || this.editing ? f`<button aria-label=${this.kioskActive ? "Kioskmodus verlassen" : "Kioskmodus starten"} title="Vollbild" ?disabled=${this.editing} @click=${() => this.setKiosk?.(!this.kioskActive)}>${hs40Icon(this.kioskActive ? "shrink" : "expand")}</button>` : y}
      </header>`;
  }
  hsFreeWidget(w) {
    if (!this.hsSingle() || this.canEdit && w.kind === "building") return this.showWidget(w);
    const map = () => this.renderRoot.querySelector("homestudio-map");
    if (w.kind === "building") return f`<homestudio-map embedded .hostPanel=${this} .pageData=${this.page} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-map>`;
    if (w.kind === "settings") {
      const source = this.page.widgets.find((a) => a.kind === "building"), building = this.effectiveWidget(source);
      const tile = (name, id, pressed, fn) => f`<button ?disabled=${this.canEdit} aria-label=${name} title=${name} aria-pressed=${pressed == null ? y : String(pressed)} @click=${fn}>${hs40Icon(id)}<span>${name}</span></button>`;
      const set = (patch) => this.updateView(source, patch);
      const heat = building.view?.thermal_mode === "focus";
      const roof = map()?.autoCutaway ? false : building.showRoof !== false;
      return f`<div class="hs-controls"><div class="hs-caption">${w.showTitle !== false ? w.title && w.title !== "settings" ? w.title : "3D-Steuerung" : ""}<button ?disabled=${this.canEdit} aria-label="Übersicht" title="Gesamtansicht" @click=${() => map()?.home()}>${hs40Icon("reset")}</button></div><div class="hs-tiles">
        ${tile("Dach", "roof", roof, () => {
        const m = map();
        if (m) m.roofAuto = false;
        set({ showRoof: !roof });
      })}
        ${tile("M\xF6bel", "furniture", building.showFurniture !== false, () => set({ showFurniture: building.showFurniture === false }))}
        ${tile("W\xE4rme", "heat", heat, () => map()?.toggleHeat())}
        ${tile("Ansicht", "settings", null, () => map()?.toggle("settings"))}
        </div></div>`;
    }
    if (w.kind === "weather") return f`<button class="hs-weather" ?disabled=${this.canEdit} aria-label="Wettervorhersage" @click=${() => map()?.toggle("weather")}><homestudio-studio-weather compact .hass=${this.hass} .widget=${w}></homestudio-studio-weather></button>`;
    return this.showWidget(w);
  }
  hsSingle() {
    return this.page?.widgets.filter((w) => w.kind === "building").length === 1;
  }
  hsAutoStack(page) {
    // Preserve automatic phone stacking only for old/automatic pages, never
    // for an explicitly designed free layout.
    return page.presentation !== "free" && page.presentation !== "overview" && this.hsSingle() &&
      page.widgets.every(w => ["building", "clock", "weather", "settings"].includes(w.kind) && !w.responsive?.phone) &&
      page.widgets.length === new Set(page.widgets.map(w => w.kind)).size;
  }
  hsUseOverview(page) {
    if (!page) return false;
    if (this.singleDashboard) return true;
    let mode = this.hsModes?.[page.id];
    // Read existing local preferences only for legacy pages on the live panel.
    // A saved presentation choice must be authoritative.
    if (!mode && !this.editing && (!page.presentation || page.presentation === "auto")) {
      try { mode = localStorage.getItem(this.hsOverviewKey(page)); } catch {}
    }
    return dashboardPresentation(page, {
      embedded: this.localName === prefix + "-dashboard-card",
      session: mode === "free" || mode === "overview" ? mode : undefined,
    }) === "overview";
  }
  hsToggleOverview(page, on) {
    if (this.canEdit || this.singleDashboard) return;
    const mode = on ? "overview" : "free";
    (this.hsModes ??= {})[page.id] = mode;
    if (!this.editing && (!page.presentation || page.presentation === "auto")) {
      try { localStorage.setItem(this.hsOverviewKey(page), mode); } catch {}
    }
    this.requestUpdate();
  }
  setPresentation(pageId, presentation) {
    if (this.hsModes) delete this.hsModes[pageId];
    this.edit(layout => { layout.pages.find(p => p.id === pageId).presentation = presentation; });
  }
  widgetAction(widget) {
    return widget.action ?? { kind: "page", pageId: widget.targetPageId ?? this._layout.startPageId };
  }
  runAction(action) {
    if (this.canEdit || !isDashboardAction(action, new Set(this._layout.pages.map(p => p.id)))) return;
    if (action.kind === "page") {
      if (this.singleDashboard) { this.renderRoot.querySelector("homestudio-overview")?.home(); return; }
      this._page = action.pageId;
      this._selected = "";
    } else if (action.kind === "more-info") {
      this.dispatchEvent(new CustomEvent("hass-more-info", {detail:{entityId:action.entityId}, bubbles:true, composed:true}));
    } else if (action.kind === "navigate") {
      history.pushState(null, "", action.path);
      window.dispatchEvent(new CustomEvent("location-changed", {detail:{replace:false}}));
    } else if (action.kind === "toggle" || action.kind === "scene") {
      const entity = this.hass?.states[action.entityId];
      if (!entity || entity.state === "unavailable" || action.kind === "toggle" && entity.state === "unknown") {
        this._error = "Diese Entität ist momentan nicht verfügbar.";
        return;
      }
      // Only the explicit, validated entity domain is allowed. Never accept
      // arbitrary service strings or execute a configured action at startup.
      const domain = action.entityId.split(".")[0];
      try {
        Promise.resolve(this.hass.callService(domain, action.kind === "toggle" ? "toggle" : "turn_on", {entity_id:action.entityId}))
          .catch(error => this._error = gr(error));
      } catch (error) { this._error = gr(error); }
    }
  }
  actionPressed(action) {
    return action?.kind === "toggle" ? this.hass?.states[action.entityId]?.state === "on" : false;
  }
  actionFields(action, onChange) {
    const entities = Object.keys(this.hass?.states ?? {}).filter(id => /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id)).sort();
    const toggles = entities.filter(id=>/^(?:light|switch|fan|input_boolean)\./.test(id));
    const scenes = entities.filter(id=>id.startsWith("scene."));
    const targets = kind => kind === "toggle" ? toggles : kind === "scene" ? scenes : entities;
    const valid = next => {
      if (isDashboardAction(next, new Set(this._layout.pages.map(p => p.id)))) {
        this._error = "";
        onChange(next);
      } else {
        this._error = "Bitte eine gültige Zielseite, Entität oder einen lokalen HA-Pfad eingeben.";
        this.requestUpdate();
      }
    };
    return f`<label>Aktion<select aria-label="Aktion" .value=${action.kind} @change=${event => {
      const kind = event.target.value;
      if (kind === "page") valid({kind, pageId:this.singleDashboard?this.page.id:this._layout.startPageId});
      if (["more-info","toggle","scene"].includes(kind) && targets(kind).length) valid({kind, entityId:targets(kind)[0]});
      if (kind === "navigate") valid({kind, path:"/lovelace"});
    }}><option value="page">${this.singleDashboard?"Zur Grundstücksübersicht":"Dashboard-Seite öffnen"}</option><option value="more-info" ?disabled=${!entities.length && action.kind !== "more-info"}>Entitätsdetails öffnen</option><option value="navigate">HA-Seite öffnen</option><option value="toggle" ?disabled=${!toggles.length && action.kind !== "toggle"}>Gerät ein-/ausschalten</option><option value="scene" ?disabled=${!scenes.length && action.kind !== "scene"}>Szene starten</option></select></label>
    ${action.kind === "page" ? this.singleDashboard ? y : f`<label>Zielseite<select aria-label="Zielseite" .value=${action.pageId} @change=${e => valid({kind:"page", pageId:e.target.value})}>${this._layout.pages.map(page => f`<option value=${page.id} ?selected=${page.id === action.pageId}>${page.title}</option>`)}</select></label>` : ["more-info","toggle","scene"].includes(action.kind) ? f`<label>Entität<select aria-label="Entität" .value=${action.entityId} @change=${e => valid({kind:action.kind, entityId:e.target.value})}>${[...new Set([action.entityId, ...targets(action.kind)])].map(id => f`<option value=${id} ?selected=${id === action.entityId}>${this.hass?.states[id]?.attributes.friendly_name ?? id} · ${id}</option>`)}</select></label>` : f`<label>HA-Pfad<input aria-label="HA-Pfad" maxlength="512" placeholder="/lovelace/energie" .value=${action.path} @change=${e => valid({kind:"navigate", path:e.target.value.trim()})}></label>`}`;
  }
  navStyle(pos) {
    // Park a left-hand navigation rail in its own column when its floating
    // position would cover the sidebar. Retain its vertical offset.
    if(pos&&this.singleDashboard&&this._layout?.navigation?.position==="left"&&pos.x<25){
      return `position:relative;align-self:flex-start;top:${pos.y}%;translate:0 -${pos.y}%`;
    }
    return pos ? `position:absolute;z-index:3;left:${pos.x}%;top:${pos.y}%;translate:-${pos.x}% -${pos.y}%` : "";
  }
  moveNavigation(e) {
    if(!e.isPrimary || e.button!==0 || !this.canEdit)return;
    const handle=e.currentTarget,nav=handle.parentElement,area=nav.parentElement.getBoundingClientRect();
    const start=nav.getBoundingClientRect(),dx=e.clientX-start.x,dy=e.clientY-start.y;
    const percent=(offset,size)=>Math.round(10000*Math.max(0,Math.min(1,offset/Math.max(1,size))))/100;
    let pos;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove=event=>{
      const box=nav.getBoundingClientRect();
      pos={x:percent(event.clientX-dx-area.x,area.width-box.width),y:percent(event.clientY-dy-area.y,area.height-box.height)};
      nav.style.cssText=this.navStyle(pos);
    };
    handle.onlostpointercapture=event=>{
      handle.onpointermove=handle.onlostpointercapture=null;
      if(pos)this.edit(layout=>{
        const page=layout.pages.find(p=>p.id===this.page.id);
        page.chrome??={};
        page.chrome.positions={...page.chrome.positions,navigation:pos};
      });
    };
  }
  renderNavigation(navigation) {
    if (!navigation.items.length) return y;
    return f`<nav class="dashboard-nav" aria-label="Dashboard-Navigation" style=${this.navStyle(this.page?.chrome?.positions?.navigation)}>
      ${this.canEdit&&this.moveBars?f`<button style="cursor:grab;touch-action:none" aria-label="Navigation verschieben" @pointerdown=${this.moveNavigation}>⠿</button>`:y}${navigation.items.map(item => {
      const active = item.action.kind === "page" && item.action.pageId === this.page?.id;
      return f`<button class=${active || this.actionPressed(item.action) ? "active" : ""} aria-current=${active ? "page" : y} aria-pressed=${item.action.kind === "toggle" ? String(this.actionPressed(item.action)) : y} aria-label=${item.title} ?disabled=${this.canEdit} @click=${() => this.runAction(item.action)}>${item.icon ? f`<ha-icon icon=${item.icon}></ha-icon>` : y}<span>${item.title}</span></button>`;
    })}</nav>`;
  }
  navigationSettings() {
    const navigation = this._layout.navigation;
    const update = fn => this.edit(layout => fn(layout.navigation));
    const setItem = (id, patch) => update(nav => {nav.items = nav.items.map(item => item.id === id ? {...item, ...patch} : item);});
    const moveItem = (index, direction) => update(nav => {
      const next = index + direction;
      if (next >= 0 && next < nav.items.length) [nav.items[index], nav.items[next]] = [nav.items[next], nav.items[index]];
    });
    return f`<section class="studio-section nav-settings"><h3>Navigation</h3>
      <label>Leiste<select aria-label="Navigationsmodus" .value=${navigation ? "custom" : "auto"} @change=${e => this.edit(layout => {
      if (e.target.value === "auto") delete layout.navigation;
      else layout.navigation = {position:"bottom", items:this.singleDashboard?[]:layout.pages.slice(0,12).map(page => ({id:page.id,title:page.title,action:{kind:"page",pageId:page.id}}))};
    })}><option value="auto">${this.singleDashboard?"Keine zusätzliche Leiste":"Automatisch · alle Seiten unten"}</option><option value="custom">Eigene Navigationsleiste</option></select></label>
      ${navigation ? f`<label>Position<select aria-label="Position der Navigation" .value=${navigation.position} @change=${e => update(nav => nav.position = e.target.value)}>${[["top","Oben"],["bottom","Unten"],["left","Links"],["right","Rechts"]].map(([value,label]) => f`<option value=${value} ?selected=${value === navigation.position}>${label}</option>`)}</select></label>
      ${navigation.items.map((item,index) => f`<details class="nav-item"><summary>${item.title}</summary><label>Titel<input maxlength="120" .value=${item.title} @change=${e => setItem(item.id,{title:e.target.value.trim() || "Navigation"})}></label><label>Icon (mdi:...)<input maxlength="100" .value=${item.icon ?? ""} @change=${e => setItem(item.id,{icon:e.target.value.trim()})}></label>${this.actionFields(item.action, action => setItem(item.id,{action}))}
      <div class="nav-item-actions"><button aria-label="Nach oben" ?disabled=${index===0} @click=${()=>moveItem(index,-1)}>↑</button><button aria-label="Nach unten" ?disabled=${index===navigation.items.length-1} @click=${()=>moveItem(index,1)}>↓</button><button class="danger" @click=${()=>update(nav=>nav.items=nav.items.filter(i=>i.id!==item.id))}>Entfernen</button></div></details>`)}
      <button ?disabled=${navigation.items.length>=12} @click=${()=>update(nav=>nav.items.push({id:Ya(),title:"Neuer Button",action:{kind:"page",pageId:this.singleDashboard?this.page.id:this._layout.startPageId}}))}>＋ Button hinzufügen</button>
      <small class="muted">Leere Liste blendet die Navigation aus. Änderungen gelten für alle Geräte.</small>` : y}</section>`;
  }
  effectiveWidget(e) {
    let t = this._overrides[e.id];
    return t ? { ...e, ...t, view: { ...e.view, ...t.view } } : e;
  }
  updateView(e, t) {
    let n = this._overrides[e.id];
    this._overrides = { ...this._overrides, [e.id]: { ...n, ...t, view: { ...n?.view, ...t.view } } };
  }
  themeOptions(e) {
    let t = !e.planId || e.planId === "site" ? "main" : e.planId, n = this._catalog[t]?.settings.styles_custom ?? [], i = new Map([["auto", "Tag / Nacht"], ["house", "Haus-Einstellung"], ...Rn.map((r) => [r.id, r.name ?? P(this.hass, `style_${r.id}`)]), ...n.map((r) => [r.id, r.name])]);
    for (let r of [e.view?.theme, e.view?.zoom_style]) r && !i.has(r) && i.set(r, r);
    return [...i.entries()];
  }
  settingsWidget(e) {
    let t = this.page?.widgets.find((a) => a.id === e.targetWidgetId && a.kind === "building") ?? this.page?.widgets.find((a) => a.kind === "building");
    if (!t) return f`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;
    let n = this.effectiveWidget(t), i = n.view ?? {}, r = (a) => this.updateView(t, { view: a }), s = (a, l, d) => f`<button class=${l ? "active" : ""} ?disabled=${this.canEdit} @click=${d}>${a}</button>`;
    return f`<div class="control-card"><b>${e.title}</b>
      <div class="add">${s("Dach", n.showRoof !== false, () => this.updateView(t, { showRoof: n.showRoof === false }))}${s("M\xF6bel", n.showFurniture !== false, () => this.updateView(t, { showFurniture: n.showFurniture === false }))}
      ${s("Wetter", i.weather !== false, () => r({ weather: i.weather === false }))}
      ${s("W\xE4rme-Fokus", i.thermal_mode === "focus", () => {
        const overview=this.renderRoot.querySelector("homestudio-overview");
        if(overview?.widget?.id===t.id)overview.toggleHeat();
        else r({ thermal_mode: i.thermal_mode === "focus" ? "normal" : "focus" });
      })}
      ${s("W\xE4rme sichtbar", i.thermal_mode !== "off", () => r({ thermal_mode: i.thermal_mode === "off" ? "normal" : "off" }))}
      ${s("Namen", i.room_names !== false, () => r({ room_names: i.room_names === false }))}
      ${s("Umgebung", i.surroundings !== false, () => r({ surroundings: i.surroundings === false }))}
      ${s("Etagen", i.explode === true, () => r({ explode: !i.explode }))}</div>
      <button ?disabled=${this.canEdit} @click=${() => {
      let a = { ...this._overrides };
      delete a[t.id], this._overrides = a;
    }}>Standard wiederherstellen</button></div>`;
  }
  cardConfig(e) {
    if (e.kind === "ha-card") return e.cardConfig ?? null;
    let t = (e.entities ?? []).filter(Boolean);
    return t.length ? e.kind === "chart" ? { type: "history-graph", title: e.showTitle === false ? void 0 : e.title, entities: t, hours_to_show: 24 } : { type: "entities", title: e.showTitle === false ? void 0 : e.title, entities: t, show_header_toggle: false } : null;
  }
  showWidget(e) {
    let t = e.entityId ? this.hass?.states[e.entityId] : void 0, n = t?.state ?? "\u2013", i = String(t?.attributes.unit_of_measurement ?? ""), r = e.title;
    if (e.kind === "building") return this.canEdit && !(this._cameraWidget === e.id && this._selected === e.id) ? f`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId === "site" ? "Gesamtes Grundst\xFCck" : this._plans.find((s) => s.id === e.planId)?.name ?? "Haus"}</span><small>Live in der Vorschau</small></div>` : f`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit ? { ...e, view: { ...e.view, idle_return: 0 } } : this.effectiveWidget(e)}></homestudio-studio-building>`;
    if (e.kind === "navigation") return f`<button class="nav-widget" aria-pressed=${this.widgetAction(e).kind === "toggle" ? String(this.actionPressed(this.widgetAction(e))) : y} ?disabled=${this.canEdit} @click=${() => this.runAction(this.widgetAction(e))}>${e.icon ? f`<ha-icon icon=${e.icon}></ha-icon>` : y}<span>${r || "Weiter"}</span></button>`;
    if (e.kind === "clock") {
      let s = new Date(this._time);
      return f`<div class="studio-clock"><div class="clock-digits">${s.toLocaleTimeString(this.hass?.language || "de", { hour: "2-digit", minute: "2-digit" })}</div><span class="clock-date">${s.toLocaleDateString(this.hass?.language || "de", { weekday: "long", day: "numeric", month: "long" })}</span></div>`;
    }
    if (e.kind === "weather") return f`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;
    if (e.kind === "settings") return this.settingsWidget(e);
    if (e.kind === "gauge") {
      let s = Number(n), a = e.min ?? 0, l = e.max ?? 100, d = cm(s, a, l);
      return f`<div class="widget-content">${e.showTitle !== false ? f`<small>${r}</small>` : y}<div class="gauge" style=${"--gauge:" + d + "%"}><div class="widget-value">${n} ${i}</div></div><div class="gauge-range">${a} · ${l}</div></div>`;
    }
    if (e.kind === "ha-card" || e.kind === "entities" || e.kind === "chart") {
      let s = this.cardConfig(e);
      return this.canEdit ? f`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${r}</b><small>${s ? String(s.type) : "Karte konfigurieren"} · Live in der Vorschau</small></div>` : s ? f`<homestudio-studio-native .hass=${this.hass} .config=${s}></homestudio-studio-native>` : f`<div class="widget-content">Karte noch nicht konfiguriert</div>`;
    }
    return e.kind === "sensor" ? f`<div class="widget-content">${e.icon ? f`<ha-icon icon=${e.icon}></ha-icon>` : y}${e.showTitle !== false ? f`<small>${r}</small>` : y}<div class="widget-value">${n} ${i}</div></div>` : f`<div class="widget-content">${e.showTitle !== false ? f`<small>${r}</small>` : y}<span class="widget-text">${e.text ?? ""}</span></div>`;
  }
  dashboardSettings(page,layout,building) {
    const categories=[["general","Allgemein","cog-outline"],["navigation","Navigation","dock-left"],["header","Kopfbereich","page-layout-header"],["model","3D & Wärme","cube-outline"],["info","Karten","card-text-outline"],["controls","Bedienung","gesture-tap-button"]];
    const available=this.singleDashboard?categories:categories.slice(0,2);
    const category=available.some(([key])=>key===this._settingsCategory)?this._settingsCategory:"general";
    const categoryChange=key=>{
      this._settingsCategory=key;this._infoPlacement=null;
      const over=this.renderRoot.querySelector("homestudio-overview");
      if(key==="info"&&this._editingHome)over?.selectGroup("home");
      over?.requestUpdate();this.requestUpdate();
    };
    if(category==="info")return f`<button class="info-back" @click=${()=>categoryChange("general")}>‹ Dashboard</button>
      ${chromeFields(this,page,category)}`;
    return f`<div class="settings-categories" role="group" aria-label="Dashboard-Einstellungen">
      ${available.map(([key,label,icon])=>f`<button data-settings-category=${key} aria-pressed=${category===key} @click=${()=>categoryChange(key)}><ha-icon icon=${"mdi:"+icon}></ha-icon><span>${label}</span></button>`)}
    </div>
    ${category==="general"?f`<section class="studio-section general-settings"><h3>Dashboard</h3>
      <label>Name<input .value=${page.title} maxlength="120" @change=${i=>this.edit(r=>{r.pages.find(p=>p.id===page.id).title=i.target.value||"Seite";})}></label>
      <label>Ansicht in Home Assistant<select .value=${layout.displayLayout??"tablet"} @change=${i=>this.edit(r=>r.displayLayout=i.target.value)}>${["tablet","desktop","phone","auto"].map(i=>f`<option value=${i} ?selected=${i===(layout.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[i]}</option>`)}</select></label>
      <label class="check"><input type="checkbox" .checked=${layout.kiosk===true} @change=${ev=>this.edit(r=>r.kiosk=ev.target.checked)}> Kioskmodus</label>
      <small class="muted">Vollbild verlassen per Escape oder Kiosktaste.</small>
    </section>${this.hsChooseColor()}`:
      this.singleDashboard?f`${chromeFields(this,page,category)}${category==="model"&&building?f`
        <button class="model-link" @click=${()=>{this._selected=building.id;this._inspectorTab="element"}}>Gebäude, Räume & 3D-Modell konfigurieren →</button>
        ${roofFields(this,building,this._catalog[building.planId==="site"?"main":building.planId]?.settings)}`:y}`:this.navigationSettings()}`;
  }
  cameraElement(e) {
    if(this.singleDashboard) return this.renderRoot.querySelector("homestudio-overview")?.card?.view3d();
    let host = Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find((v) => v.dataset.widgetId === e.id);
    return host?.shadowRoot?.querySelector("homestudio-card")?.view3d?.() ?? null;
  }
  captureCamera(e) {
    let v = this.cameraElement(e), pose = v?.currentView?.();
    if (!pose || ![pose.theta, pose.phi, pose.radius, pose.target?.x, pose.target?.y, pose.target?.z].every(Number.isFinite)) {
      this._error = "3D-Ansicht ist noch nicht bereit.";
      return;
    }
    let floor = v.floorId ?? null;
    if (v.roomId && !(e.roomIds?.length === 1 && e.roomIds[0] === v.roomId) || e.floorId && floor !== e.floorId || !e.floorId && floor && v.building?.floors.length > 1 && !e.roomIds?.length) {
      this._error = "Bitte zur eingestellten Startetage bzw. Hausansicht zur\xFCckkehren.";
      return;
    }
    this.editWidget(e.id, { view: { ...e.view, start_view: pose, start_floor: floor } });
    this._error = "";
    this._cameraWidget = "";
  }
  inspector() {
    let e = this.widget;
    if (!e) return f`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;
    let t = (u, b, _) => f`<label>${u}<input .value=${b} @change=${(m) => _(m.target.value)}></label>`, n = (u, b, _, m) => f`<label>${u}<select .value=${b} @change=${(v) => m(v.target.value)}>${_.map(([v, k]) => f`<option value=${v} ?selected=${v === b}>${k}</option>`)}</select></label>`, i = (u) => this.editWidget(e.id, u), r = effectiveBounds(e, this.device), s = this._catalog[!e.planId || e.planId === "site" ? "main" : e.planId], a = e.view ?? {}, l = e.appearance ?? {}, d = (u) => i({ view: { ...a, ...u } }), c = (u) => i({ appearance: { ...l, ...u } }), h = (u, b, _) => f`<label class="check"><input type="checkbox" .checked=${b} @change=${(m) => _(m.target.checked)}>${u}</label>`, p = (u, b, _, m, v, k) => f`<label>${u} · ${b}<input type="range" min=${_} max=${m} step=${v} .value=${String(b)} @change=${(w) => k(Number(w.target.value))}></label>`;
    return f`<h3>${pm(e.kind)}</h3>
      ${t("Titel", e.title, (u) => i({ title: u.slice(0, 120) }))}
      ${e.kind === "text" ? t("Text", e.text ?? "", (u) => i({ text: u.slice(0, 2e3) })) : y}
      ${h("Titel anzeigen", e.showTitle !== false, (u) => i({ showTitle: u }))}
      ${e.kind === "sensor" ? t("Icon (mdi:...)", e.icon ?? "", (u) => i({ icon: u.slice(0, 100) })) : y}
      ${e.kind === "gauge" ? f`<div class="numbers">${t("Minimum", String(e.min ?? 0), (u) => {
      let b = Number(u);
      Number.isFinite(b) && i({ min: b });
    })}${t("Maximum", String(e.max ?? 100), (u) => {
      let b = Number(u);
      Number.isFinite(b) && i({ max: b });
    })}</div>` : y}
      ${e.kind === "entities" || e.kind === "chart" ? f`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities ?? []).join(`
`)} @change=${(u) => i({ entities: u.target.value.split(/[\n,]+/).map((b) => b.trim()).filter(Boolean).slice(0, 30) })}></textarea></label><label>Entität hinzufügen<select @change=${(u) => {
      let b = u.target.value;
      b && i({ entities: [.../* @__PURE__ */ new Set([...e.entities ?? [], b])].slice(0, 30) });
    }}><option value="">Auswählen …</option>${Object.keys(this.hass?.states ?? {}).sort().map((u) => f`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name ?? u} · ${u}</option>`)}</select></label>` : y}
      ${e.kind === "ha-card" ? f`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig ?? { type: "entities", entities: [] }, null, 2)} @change=${(u) => {
      try {
        i({ cardConfig: hm(u.target.value) }), this._error = "";
      } catch (b) {
        this._error = gr(b);
      }
    }}></textarea></label><div class="add"><button @click=${() => i({ cardConfig: { type: "weather-forecast", entity: Object.keys(this.hass?.states ?? {}).find((u) => u.startsWith("weather.")) ?? "weather.home", show_forecast: true, forecast_type: "daily" } })}>Wettervorhersage</button><button @click=${() => i({ cardConfig: { type: "entities", entities: [] } })}>Entitäten</button><button @click=${() => i({ cardConfig: { type: "markdown", content: "## Eigene Karte" } })}>Markdown</button><button @click=${() => i({ cardConfig: { type: "button", entity: "light.example" } })}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>` : y}
      ${e.kind === "settings" ? f`${n("3D-Zielkarte", e.targetWidgetId ?? "", [["", "Erste 3D-Karte"], ...(this.page?.widgets ?? []).filter((u) => u.kind === "building").map((u) => [u.id, u.title])], (u) => i({ targetWidgetId: u || void 0 }))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>` : y}
      ${e.kind === "navigation" ? f`${t("Icon (mdi:...)",e.icon ?? "",value=>i({icon:value.slice(0,100)}))}${this.actionFields(this.widgetAction(e),action=>i({action,targetPageId:undefined}))}` : y}
      ${e.kind === "sensor" || e.kind === "weather" || e.kind === "gauge" ? f`<label>Entität<input list="studio-entities" .value=${e.entityId ?? ""} @change=${(u) => i({ entityId: u.target.value.trim() })}></label><datalist id="studio-entities">${Object.keys(this.hass?.states ?? {}).filter((u) => e.kind !== "weather" || u.startsWith("weather.")).sort().map((u) => f`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name ?? u}</option>`)}</datalist>` : y}
      ${e.kind === "building" ? f`${n("Geb\xE4ude", e.planId ?? "main", [["main", "Haus"], ...this._plans.filter((u) => u.id !== "main").map((u) => [u.id, u.name ?? u.id]), ["site", "Gesamtes Grundst\xFCck"]], (u) => i({ planId: u, floorId: void 0, roomIds: [], view: { ...a, start_view: null, start_floor: null } }))}
        ${s && e.planId !== "site" ? f`${n("Etage", e.floorId ?? "", [["", "Alle Etagen"], ...s.floors.map((u) => [u.id, u.name])], (u) => i({ floorId: u || void 0, roomIds: [], view: { ...a, start_view: null, start_floor: null } }))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${(u) => i({ roomIds: Array.from(u.target.selectedOptions, (b) => b.value), view: { ...a, start_view: null, start_floor: null } })}>${s.floors.filter((u) => !e.floorId || u.id === e.floorId).flatMap((u) => u.rooms.map((b) => f`<option value=${b.id} ?selected=${e.roomIds?.includes(b.id)}>${b.name} · ${u.name}</option>`))}</select></label>` : y}

        <label class="check"><input type="checkbox" .checked=${e.showFurniture !== false} @change=${(u) => i({ showFurniture: u.target.checked })}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${h("Haus freistellen (Himmel und Raster ausblenden)", a.studio_transparent === true, (u) => {
      i({ transparent: u ? true : e.transparent, view: { ...a, studio_transparent: u } });
    })}
<label>Automatisch zur Startansicht zurück</label>
${n("Nach Inaktivit\xE4t", String(a.idle_return ?? 300), [["0", "Nie"], ["30", "30 Sekunden"], ["60", "1 Minute"], ["120", "2 Minuten"], ["300", "5 Minuten"], ["600", "10 Minuten"], ["900", "15 Minuten"], ["1800", "30 Minuten"]], (u) => d({ idle_return: Number(u) }))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${a.start_view ? "Eigene Startperspektive gespeichert" : "Automatische Startperspektive"}</span></div>
${this._cameraWidget === e.id ? f`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${() => this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${() => {
      this._cameraWidget = "";
      this._error = "";
    }}>Abbrechen</button>` : f`<button class="primary" @click=${() => {
      this._cameraWidget = e.id;
      this._error = "";
    }}>Startperspektive einstellen</button>`}
<button ?disabled=${!a.start_view} @click=${() => {
      d({ start_view: null, start_floor: null });
      this._cameraWidget = "";
    }}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${n("Stil", a.theme ?? "neon", this.themeOptions(e), (u) => d({ theme: u }))}
      ${n("Stil beim Zoomen", a.zoom_style ?? "", [["", "Kein Wechsel"], ...this.themeOptions(e).filter(([u]) => u !== "auto" && u !== "house")], (u) => d({ zoom_style: u }))}
      ${n("W\xE4rmedarstellung", a.thermal_mode ?? "normal", [["normal", "Heizung anzeigen"], ["focus", "W\xE4rme hervorheben"], ["off", "Heizung ausblenden"]], (u) => d({ thermal_mode: u }))}
      ${n("Qualit\xE4t", a.quality ?? "auto", [["auto", "Automatisch"], ["low", "Sparsam"], ["high", "Hoch"]], (u) => d({ quality: u }))}
      ${n("W\xE4nde", a.walls ?? "auto", [["auto", "Automatisch"], ["cut", "Geschnitten"]], (u) => d({ walls: u }))}
      ${n("Etagenansicht", a.floor_stack ?? "dim", [["dim", "Untere abgedunkelt"], ["stacked", "Gestapelt"], ["single", "Nur gew\xE4hlte Etage"]], (u) => d({ floor_stack: u }))}
      ${n("Ger\xE4tesymbole", a.markers ?? "important", [["none", "Keine"], ["important", "Wichtige"], ["all", "Alle"], ["room", "Nur Raum"]], (u) => d({ markers: u }))}
      ${n("Raumwerte", a.heatmap ?? "none", [["none", "Aus"], ["temperature", "Temperatur"], ["humidity", "Feuchte"], ["co2", "CO\u2082"], ["values", "Messwerte"]], (u) => d({ heatmap: u }))}
      ${n("Wetterentit\xE4t", a.weather_entity ?? "", [["", "Automatisch"], ...Object.keys(this.hass?.states ?? {}).filter((u) => u.startsWith("weather.")).map((u) => [u, u])], (u) => d({ weather_entity: u }))}
      <label>Akzentfarbe<input type="color" .value=${a.accent ?? "#37e0ff"} @change=${(u) => d({ accent: u.target.value })}></label>
      ${N_.filter(([key])=>key!=="roof_fade").map(([u, b, _]) => h(b, typeof a[u] == "boolean" ? !!a[u] : _, (m) => d({ [u]: m })))}
      </details>${roofFields(this,e,s?.settings)}
      ` : y}
      ${this.singleDashboard ? y : f`      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${(u) => i({ transparent: u.target.checked })}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${l.background ?? "#182535"} @change=${(u) => c({ background: u.target.value })}></label><label>Schriftfarbe<input type="color" .value=${l.color ?? "#e4eefb"} @change=${(u) => c({ color: u.target.value })}></label></div>
      ${p("Ecken", l.radius ?? 20, 0, 40, 1, (u) => c({ radius: u }))}
      ${p("Schriftfaktor", l.fontScale ?? 1, 0.5, 2.5, 0.1, (u) => c({ fontScale: u }))}
      ${p("Hintergrund-Deckkraft", l.opacity ?? 0.85, 0, 1, 0.05, (u) => c({ opacity: u }))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x", "y", "width", "height"].map((u) => f`<label>${{ x: "Links", y: "Oben", width: "Breite", height: "H\xF6he" }[u]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(r[u] * 10) / 10)} @change=${(b) => {
      let _ = b.target.valueAsNumber;
      Number.isFinite(_) && this.position(e.id, { ...r, [u]: _ });
    }}></label>`)}</div>
      ${this.device !== "desktop" || e.responsive?.desktop ? f`<button @click=${() => {
      let u = { ...e.responsive };
      delete u[this.device], i({ responsive: u });
    }}>Desktop-Position übernehmen</button>` : y}
      <div class="add"><button @click=${() => this.position(e.id, { ...r, x: (100 - r.width) / 2, y: (100 - r.height) / 2 })}>Zentrieren</button><button @click=${() => this.position(e.id, { x: 0, y: 0, width: 100, height: 100 })}>Vollfläche</button></div></details><div class="add"><button @click=${() => {
      if (!this.page || this.page.widgets.length >= 80) return;
      let u = Ya(), b = this.page.id, _ = JSON.parse(JSON.stringify(e));
      if (_.id = u, _.bounds = normaliseBounds({ ..._.bounds, x: _.bounds.x + 2, y: _.bounds.y + 2 }), _.responsive) for (let m of Object.keys(_.responsive)) {
        let v = _.responsive[m];
        v && (_.responsive[m] = normaliseBounds({ ...v, x: v.x + 2, y: v.y + 2 }));
      }
      this.edit((m) => m.pages.find((v) => v.id === b)?.widgets.push(_)), this._selected = u;
    }}>Duplizieren</button><button @click=${() => {
      let u = this.page.id;
      this.edit((b) => {
        let _ = b.pages.find((v) => v.id === u).widgets, m = _.findIndex((v) => v.id === e.id);
        _.push(..._.splice(m, 1));
      });
    }}>Nach vorne</button></div>
`}
      <button class="danger" ?disabled=${this.singleDashboard && e.kind==="building"} @click=${() => {
      let u = this.page.id;
      this.edit((b) => {
        let _ = b.pages.find((m) => m.id === u);
        _.widgets = _.widgets.filter((m) => m.id !== e.id);
        if(_.chrome && e.kind==="weather") _.chrome.showWeather=false;
        if(_.chrome && e.kind==="clock") _.chrome.showClock=_.chrome.showDate=false;
      }), this._selected = "";
    }}>Element entfernen</button>`;
  }
  render() {
    let e = this._layout, t = this.page;
    if (!e || !t) return f`<div class="empty">${this._error || "Dashboard wird geladen \u2026"}<button @click=${() => {
      this.load(true);
    }}>Neu laden</button></div>`;
    const n = this.canEdit, overview = this.singleDashboard || !n && this.hsUseOverview(t), free = !overview;
    const building=t.widgets.find(w=>w.kind==="building");
    const storedNav = dashboardNavigation(e);
    const navigation = this.singleDashboard ? {...storedNav,items:(e.navigation?.items??[]).filter(item=>item.action.kind!=="page"||item.action.pageId===t.id)} : storedNav;
    const size = this.frameSize, scale = this._frameScale;
    const frameStyle = this.editing ? `width:${size.width * scale}px;height:${size.height * scale}px;--frame-width:${size.width}px;--frame-height:${size.height}px;--frame-scale:${scale}` : "";
    return f`<div class="root ${n ? "editing" : ""}" style=${hs40Palette(this.hsColor)}>
      ${this.editing ? f`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard-Editor</strong></div></div><span class="spacer"></span>${this._preview ? f`<select aria-label="Vorschauformat" .value=${this._device} @change=${ev=>this._device=ev.target.value}><option value="desktop">PC</option><option value="tablet">Tablet</option><option value="phone">Handy</option></select>` : y}<button @click=${() => {
      this._preview = !this._preview;
      this.hsModes = {};
    }}>${this._preview ? "Bearbeiten" : "Live-Vorschau"}</button><button ?disabled=${!this._dirty || this._busy} class="primary" @click=${() => {
      this.save();
    }}>${this._busy ? "Speichert \u2026" : this._dirty ? "Speichern *" : "Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>` : y}
      ${this._error ? f`<div class="error">${this._error} <button @click=${() => {
      (!this._dirty || confirm("Ungespeicherte \xC4nderungen verwerfen?")) && this.load(true);
    }}>Neu laden</button></div>` : y}
      ${n ? f`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${() => this.history(true)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${() => this.history(false)}>↷</button><span class="spacer"></span>${["desktop", "tablet", "phone"].map((i) => f`<button class=${i === this._device ? "active" : ""} @click=${() => this._device = i}>${{ desktop: "PC", tablet: "Tablet", phone: "Handy" }[i]}</button>`)}</div>` : y}
      <main>
        <div class="workspace ${this.editing ? (n ? "design" : "preview-mode") : ""}">
          <div class="frame-scaler" style=${frameStyle}>
          <div class="display-frame ${this.editing ? this.device : ""} ${free ? "free-view" : ""}">
            ${free ? this.hsFreeHeader(t) : y}
            <div class="display-body nav-${navigation.position}">
          <div class="canvas ${free && this.hsAutoStack(t) && !n ? "stacked" : ""} ${free && n && this._grid ? "grid-on" : ""}" @pointerdown=${() => {
      free && n && (this._selected = "", this._inspectorTab = "cards");
    }}>
            ${overview ? f`<homestudio-overview .moving=${!!this.moveBars && this.canEdit} .hostPanel=${this} .pageData=${t} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>` : am(t.widgets, (i) => i.id, (i) => {
      let r = effectiveBounds(i, this.device);
      return f`<article class=${"widget widget-" + i.kind + " " + (i.transparent ? "transparent " : "") + (n && i.id === this._selected ? "selected" : "")} style=${`left:calc(${r.x}% + var(--hs-gap,0px));top:calc(${r.y}% + var(--hs-gap,0px));width:calc(${r.width}% - 2 * var(--hs-gap,0px));height:calc(${r.height}% - 2 * var(--hs-gap,0px));--studio-card-color:color-mix(in srgb,${i.appearance?.background ?? "var(--hs-panel)"} ${Math.round((i.appearance?.opacity ?? 1) * 100)}%,transparent);--studio-fg:${i.appearance?.color ?? "var(--hs-fg)"};--studio-radius:${i.appearance?.radius ?? 20}px;--studio-font:${i.appearance?.fontScale ?? 1}`} @pointerdown=${(s) => {
        n && (s.stopPropagation(), this._selected = i.id, this._inspectorTab = "element");
      }}>
              ${this.hsFreeWidget(i)}
              ${n ? f`<button class="drag" aria-label="Element verschieben" @pointerdown=${(s) => this.begin(s, i, false)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${i.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${(s) => this.begin(s, i, true)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>` : y}
            </article>`;
    })}
            ${n && !t.widgets.length ? f`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${() => this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>` : y}
          </div>
          ${this.renderNavigation(navigation)}
          </div>
          </div>
          </div>
        </div>
        ${n ? f`<div class="side-grip" @pointerdown=${(i) => this.resizeSide(i)}></div><aside style=${"width:" + this._sideWidth + "px"}><div class="inspector-tabs">${[["cards", this.singleDashboard?"Elemente":"Karten"], ["element", "Eigenschaften"], ["page", "Dashboard"]].map(([i, r]) => f`<button class=${this._inspectorTab === i ? "active" : ""} @click=${() => this._inspectorTab = i}>${r}</button>`)}</div>${this._inspectorTab === "page" ? this.dashboardSettings(t,e,building) : this._inspectorTab === "cards" ? f`<h3>${this.singleDashboard?"Elemente":"Kartenbibliothek"}</h3><p class="muted">Uhr und Wetter können optional eingeblendet werden.</p><div class="card-library">${mm.filter(([i])=>!this.singleDashboard||["clock","weather"].includes(i)&&!t.widgets.some(w=>w.kind===i)).map(([i, r]) => f`<button @click=${() => this.add(i)}><ha-icon icon=${"mdi:" + um[i]}></ha-icon><span>${r}</span><small>＋</small></button>`)}</div><h3>In der Übersicht</h3>${t.widgets.map((i) => f`<button class="layer-row" @click=${() => {
      this._selected = i.id, this._inspectorTab = "element";
    }}><ha-icon icon=${"mdi:" + um[i.kind]}></ha-icon>${i.title}</button>`)} ` : this.inspector()}</aside>` : y}
      </main>
    </div>`;
  }
  static styles = [infoCardStyles(se),se`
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
    .info-back{background:transparent;border:none;text-align:left;color:#a5d8d4;padding:0 4px;font-weight:600}
    .info-editor{padding:0}
    .info-editor .info-areas{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#0b1521;border-radius:10px;padding:4px}
    .info-editor .info-areas button{background:transparent;border:0;min-height:35px}
    .info-editor .info-adds{grid-template-columns:minmax(0,1fr) auto}
    .info-editor .info-form details{font-size:13px;padding:9px 0;border-top:1px solid #ffffff16}
    .info-editor .info-form summary{cursor:pointer;color:#c6d5e4}
    .info-editor .info-form details>*:not(summary){margin-top:10px}
    .info-editor .info-preview{padding-bottom:22px}
    .info-editor .info-preview-card{width:var(--info-width)}
    .info-preview{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;min-height:110px;padding:16px 8px;border:1px solid #3a5064;border-radius:14px;background:radial-gradient(ellipse at 12% 0,#8e7968,transparent 72%),linear-gradient(132deg,#546475,#24394a)}
    .info-editor .info-form{display:grid;gap:12px;min-width:0}
    .info-editor .info-form[hidden]{display:none}
    .info-editor .info-row{background:#101b2a;padding:12px;border-radius:12px}
    .info-editor .info-row summary{cursor:pointer}
    .info-editor .info-adds{display:grid;gap:6px}
    .info-editor .info-pair,.info-editor .info-tabs,.info-editor .info-icons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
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

   `];
};
customElements.get(prefix + "-dashboard-editor") || customElements.define(prefix + "-dashboard-editor", DashboardStudio);
class DashboardPanel extends DashboardStudio {
  _kioskOverride = null;
  get kioskActive() {
    return this._kioskOverride ?? (this._layout?.kiosk === true || new URLSearchParams(location.search).get("kiosk") === "1");
  }
  setKiosk(value) {
    this._kioskOverride = value;
    this.requestUpdate();
  }
  _kioskKey = (ev) => {
    if (ev.key === "Escape" && this.kioskActive) this.setKiosk(false);
  };
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this._kioskKey);
    this.syncKiosk();
  }
  disconnectedCallback() {
    window.removeEventListener("keydown", this._kioskKey);
    super.disconnectedCallback();
  }
  updated(changes) {
    super.updated(changes);
    this.syncKiosk();
  }
  syncKiosk() {
    const on = this.kioskActive;
    Object.assign(this.style, { position: on ? "fixed" : "", inset: on ? "0" : "", zIndex: on ? "2147483000" : "", width: on ? "100vw" : "", height: on ? (CSS.supports("height", "100dvh") ? "100dvh" : "100vh") : "calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))", background: on ? "var(--primary-background-color, #101827)" : "" });
  }
};
customElements.get(prefix + "-dashboard-panel") || customElements.define(prefix + "-dashboard-panel", DashboardPanel);
class DashboardCard extends DashboardStudio {
  static getStubConfig() {
    return { type: "custom:homestudio-dashboard-card" };
  }
  setConfig(e) {
    this.style.height = typeof e.height == "number" ? Math.max(200, e.height) + "px" : "calc(100vh - var(--header-height, 56px) - 8px)";
  }
  getCardSize() {
    return 12;
  }
};
customElements.get(prefix + "-dashboard-card") || customElements.define(prefix + "-dashboard-card", DashboardCard);
}
