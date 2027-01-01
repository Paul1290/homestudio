import {linksEnergy} from "./dashboard-card-presets.js";
import {screenPin,sensorValue} from "./dashboard-info-tools.js";
import {infoCardStyles} from "./dashboard-info-layout.js";
import {roofPickMeshes,infoAnchor} from "./dashboard-info-anchor.js";
import { infoPins, pinInView, infoPosition, editInfoPin, renderInfoCards, refreshInfoHistory } from "./dashboard-info.js";
// Interactive house overview and embedded map, migrated from the shipped HomeStudio bundle.
import { dashboardChrome } from "./dashboard-chrome.js";
import { floorDistance, positionFloorLabels } from "./dashboard-labels.js";

import { floorGroups, mappedFloorId } from "./floor-groups.ts";

export function defineStudioOverview({ LitElement, html, css, nothing, indexBuilding, weatherEntity, weatherNames, hsHeatCatalog, hsPipeAt }) {
  if (customElements.get("homestudio-overview")) return;
  const paths = {
    home: "M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
    building: "M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",
    floor: "m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",
    room: "M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",
    device: "M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",
    sensor: "M12 3v10a4 4 0 1 1-4 4c0-1.7.8-2.9 2-3.6V3a1 1 0 1 1 2 0z",
    switch: "M4 8h16v8H4zM9 8v8",
    cover: "M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",
    media: "M3 5h18v13H3zM9 21h6",
    heat: "M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",
    energy: "m14 2-11 12h8l-1 8 11-12h-8z",
    search: "M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",
    back: "m14 5-7 7 7 7",
    next: "m9 5 7 7-7 7",
    close: "m6 6 12 12M6 18 18 6",
    explode: "m2 6 10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4",
    expand: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
    shrink: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
    fit: "M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    top: "M3 5h18v14H3zM12 9v6M9 12h6",
    roof: "M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",
    furniture: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",
    settings:
      "M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    reset: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
    cloud: "M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    rain: "M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",
    menu: "M3 6h18M3 12h18M3 18h18",
    mark: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  };
  const icon = (id) =>
    html`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${paths[id]}></path>
    </svg>`;
  const clean = (v) =>
    String(v ?? "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/ae/g, "a")
      .replace(/oe/g, "o")
      .replace(/ue/g, "u");
  const readable = (h, id) => {
    const state = id && h?.states?.[id];
    if (!state) return "";
    try {
      if (h.formatEntityState) return h.formatEntityState(state);
    } catch {}
    return (
      { on: "Ein", off: "Aus", heat: "Heizen", cool: "Kühlen", auto: "Automatik", unknown: "Unbekannt", unavailable: "Offline", open: "Offen", closed: "Zu" }[
        state.state
      ] ?? [state.state, state.attributes?.unit_of_measurement].filter(Boolean).join(" ")
    );
  };
  const center = (floor, site) => {
    let xMin = Infinity,
      xMax = -Infinity,
      zMin = Infinity,
      zMax = -Infinity;
    for (const room of floor.rooms)
      for (const [x, z] of room.points) {
        xMin = Math.min(xMin, x);
        xMax = Math.max(xMax, x);
        zMin = Math.min(zMin, z);
        zMax = Math.max(zMax, z);
      }
    if (!Number.isFinite(xMin)) return null;
    const x = (xMin + xMax) / 2,
      z = (zMin + zMax) / 2,
      angle = ((site?.rot ?? 0) * Math.PI) / 180;
    return {
      x: x * Math.cos(angle) - z * Math.sin(angle) + (site?.x ?? 0),
      z: x * Math.sin(angle) + z * Math.cos(angle) + (site?.y ?? 0),
      y: floor.elevation + floor.height + 1,
      halfX: (xMax-xMin)/2, halfZ: (zMax-zMin)/2, angle, elevation: floor.elevation, height: floor.height,
    };
  };
  function heatItems(pipe, points, base) {
    const valid = points.filter((p) => p && Number.isFinite(p.x) && Number.isFinite(p.z));
    if (!valid.length) return [];
    const at = (fraction) => hsPipeAt(valid, fraction);
    const name = pipe.name || { supply: "Vorlauf", return: "Rücklauf" }[pipe.role] || "Leitung";
    return [
      { ...base, ...at(0.5), name, entity: pipe.entity },
      ...(pipe.attachments ?? []).map((part) => ({
        ...base,
        ...at(Number.isFinite(part.position) ? part.position : 0.5),
        entity: part.entity,
        name: part.name || part.kind || "Sensor",
        where: [name, base.where].join(" · "),
      })),
    ];
  }
  function catalogue(card, hass) {
    if (!card?.data.building) return [];
    const { data, watch } = card,
      all = watch.all(data),
      items = [];
    const locked = card.roomsLocked || !!card._config.floor;
    const site = card.isSite && !locked;
    const entries = site
      ? data.plans.filter((p) => p.id === "main" || p.site?.on)
      : [data.plans.find((p) => p.id === data.planId) ?? { id: data.planId }];
    for (const entry of entries) {
      const model = site ? all.get(entry.id) : card.hsShownPlan();
      if (!model) continue;
      const floors = model.floors.filter(
        (f) =>
          (!card._config.floor || f.id === card._config.floor) &&
          f.rooms.some((r) => card.allowed(r.id) && r.points.length >= 3),
      );
      if (!floors.length) continue;
      const planId = site ? entry.id : null,
        planName = card.isSite && locked ? "Grundstück" : entry.name || "Mein Zuhause";
      const base = { planId, planName };
      const children = indexBuilding(hass, { ...model, floors }).filter(
        (a) => !card.roomsLocked || (a.roomId && card.allowed(a.roomId)),
      );
      const rooms = children.filter((i) => i.kind === "room");
      const levels = floorGroups(floors);
      const levelNames = new Map(levels.flatMap(g=>g.floors.map(f=>[f.id,g.name])));
      const roomNames = new Map(rooms.map(r=>[r.roomId,r.name]));
      const count = (n) => (n === 1 ? "1 Raum" : n + " Räume");
      const first = floors.find((f) => f.elevation >= 0) ?? floors[0];
      items.push({
        ...base,
        kind: "building",
        name: planName,
        where: (levels.length === 1 ? "1 Etage" : levels.length + " Etagen") + " · " + count(rooms.length),
        anchor: center(floors.reduce((a,b)=>a.elevation+a.height>b.elevation+b.height?a:b,first), entry.id === "main" ? null : entry.site),
      });
      for(const level of levels) {
        const floorIds=level.floors.map(f=>f.id);
        const elevation=Math.min(...level.floors.map(f=>f.elevation));
        const height=Math.max(...level.floors.map(f=>f.elevation+f.height))-elevation;
        const combined={...level.primary,elevation,height,rooms:level.floors.flatMap(f=>f.rooms)};
        items.push({...base,kind:"floor",floorId:level.primary.id,floorIds,name:level.name,
          anchor:center(combined,entry.id==="main"?null:entry.site),
          where:planName+" · "+count(rooms.filter(r=>floorIds.includes(r.floorId)).length)});
      }
      for (const floor of floors) {
        const where = [planName, levelNames.get(floor.id)].filter(Boolean).join(" · "),
          floorId = floor.id;
        if (card.roomsLocked) continue;
        const heat = { ...base, floorId, kind: "heat", where };
        for(const room of floor.rooms) {
          const target=rooms.find(r=>r.floorId===floorId&&r.roomId===room.id);
          if(!target||room.heating?.mode==="off")continue;
          const h=room.heating;
          const ids=new Set([h?.entity,...(h?.circuitEntities??[]),model.settings?.homestudio_heating?.entities?.[room.id]]);
          for(const entity of ids) {
            if(!entity||entity==="none"||!hass.states[entity])continue;
            const placed=children.find(i=>i.entity===entity&&i.floorId===floorId);
            if(placed){placed.heating=true;continue;}
            items.push({...heat,x:target.x,z:target.z,y:.1,entity,name:hass.states[entity].attributes?.friendly_name||entity,where:where+" · "+room.name});
          }
        }
        const ports = new Map(
          hsHeatCatalog({ floors: [floor] }, []).ports.map((p) => [
            p.ref.tank + ":" + p.ref.port,
            { ...p.point, y: p.localHeight },
          ]),
        );
        for (const tank of floor.thermal?.tanks ?? []) {
          items.push({
            ...heat,
            ...(tank.kind==="solar_thermal"?{collector:(planId&&planId!=="main"?planId+":":"")+tank.id}:{}),
            name: tank.name || (tank.kind==="solar_thermal"?"Solarthermie":"Speicher"),
            x: tank.x,
            z: tank.z,
            y: (tank.y ?? 0) + (tank.height ?? 1.6) / 2,
            entity: tank.top || tank.middle || tank.bottom,
            refs: [...new Set([tank.top, tank.middle, tank.bottom, tank.infoCard?.supply, tank.infoCard?.return, tank.infoCard?.status, tank.infoCard?.rate, tank.infoCard?.extra, ...(tank.heaters ?? []).map(h=>h.entity)].filter(Boolean))],
          });
        }
        for (const pipe of floor.thermal?.pipes ?? [])
          items.push(
            ...heatItems(
              pipe,
              (pipe.points ?? []).map((p) => ports.get(p.port) ?? p),
              heat,
            ),
          );
      }
      for (const a of children) items.push({ ...base, ...a, roomName:roomNames.get(a.roomId),
        levelName:levelNames.get(a.floorId), where: [planName, levelNames.get(a.floorId), a.kind==="device"?roomNames.get(a.roomId):null].filter(Boolean).join(" · ") });
    }
    if (site)
      for (const pipe of watch.site(data)?.siteThermalPipes ?? [])
        items.push(...heatItems(pipe, pipe.points, { kind: "heat", where: "Grundstück", world: true, planId: null }));
    return items;
  }
  const groups = { home:"Home", heat:"Wärme", energy:"Energie" };

  class HomeOverview extends LitElement {
    static properties = {
      hostPanel: { attribute: false },
      pageData: { attribute: false },
      hass: { attribute: false },
      tick: { attribute: false },
      overrides: { attribute: false },
      kiosk: { attribute: false },
      query: { state: true },
      group: { state: true },
      moving: {type:Boolean},
      popup: { state: true },
      drawer: { state: true },
      selection: { state: true },
      targets: { state: true },
      notice: { state: true },
    };
    constructor() {
      super();
      this.query = "";
      this.group = "home";
      this.popup = "";
      this.drawer = false;
      this.selection = null;
      this.targets = [];
      this.notice = "";
      this.seq = 0;
    }
    get widget() {
      return this.pageData.widgets.find((w) => w.kind === "building");
    }
    get effective() {
      return this.hostPanel.effectiveWidget(this.widget);
    }
    get card() {
      return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card");
    }
    connectedCallback() {
      super.connectedCallback();
      window.addEventListener("keydown", this.quickSearch);
    }
    disconnectedCallback() {
      window.removeEventListener("keydown", this.quickSearch);
      super.disconnectedCallback();
      this.release();
    }
    quickSearch = (e) => {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.key !== "/" ||
        !this.offsetWidth ||
        this.hostPanel?.editing ||
        !["homestudio-dashboard-panel","hs3d-dashboard-panel"].includes(this.hostPanel?.localName)
      )
        return;
      if (e.composedPath().some((el) => el.isContentEditable || ["textarea", "select", "input"].includes(el.localName)))
        return;
      e.preventDefault();
      this.openSearch();
    };
    release() {
      this.tapCard?.removeEventListener("room-tap", this.tapRoom, true);
      this.tapCard = null;
      this.seq++;
      clearTimeout(this.retry);
      if (this.viewer?.studioProject === this.project) this.viewer.studioProject = null;
      this.frameObserver?.disconnect();
      this.observedSizes=null;
      this.alertObserver?.disconnect();
      clearTimeout(this.resizeTimer);
      this.viewer = null;
      this.pinBounds = null;
      this.modelKey = null;
      this.historyRequest = null;
    }
    willUpdate(changed) {
      this.dataOnly=changed.has("hass")&&this.viewer&&this.pinBounds&&!this.hostPanel.editing&&
        this.lastLayout===this.hostPanel._layout&&[...changed.keys()].every(k=>k==="hass"||
          k==="pageData"&&changed.get(k)?.id===this.pageData.id);
      this.lastLayout=this.hostPanel._layout;
      if (changed.has("pageData")&&!this.dataOnly) {
        const key = JSON.stringify([
          this.pageData.id,
          this.widget.id,
          this.widget.planId,
          this.widget.floorId,
          this.widget.roomIds,
        ]);
        if (this.pageKey !== key) {
          this.pageKey = key;
          this.beforeHeat = null;
          this.scope = null;
          this.release();
          this.query = "";
          this.popup = "";
          this.drawer = false;
          this.selection = null;
          this.targets = [];
          this.group = "home";
          this.notice = "";
        }
      }
    }
    sync = (event) => {
      const card = event.detail;
      if (card !== this.card || !card._config?.studio_overview) return;
      if (this.tapCard !== card) {
        this.tapCard?.removeEventListener("room-tap", this.tapRoom, true);
        this.tapCard = card;
        card.addEventListener("room-tap", this.tapRoom, true);
      }
      const key = [
        card,
        card.data.building,
        card.data.plans,
        card.watch.others,
        card._config.floor,
        card._config.rooms,
        this.hass?.entities,
      ];
      if (!this.modelKey || key.some((v, i) => v !== this.modelKey[i])) {
        this.modelKey = key;
        this.targets = catalogue(card, this.hass);
        if (this.selection)
          this.selection =
            this.targets.find(
              (a) =>
                a.planId === this.selection.planId &&
                a.kind === this.selection.kind &&
                a.floorId === this.selection.floorId &&
                a.roomId === this.selection.roomId &&
                a.name === this.selection.name &&
                a.entity === this.selection.entity,
            ) ?? null;
        if (card.hsPlan && !this.targets.some((i) => i.planId === card.hsPlan)) {
          card.returnHome();
          return;
        }
      }
      const floor = card.currentFloor();
      const scope = JSON.stringify([card.hsPlan, floor, card._roomId]);
      if (scope !== this.scope) {
        this.scope = scope;
        // Back, closing the room sheet and native floor changes also move the
        // selection. A composed floor may belong to several different plans.
        const item = this.selection;
        if (card._roomId) {
          const room = this.targets.find(a => a.kind === "room" &&
            this.sceneRoom(a) === card._roomId && (!floor || this.sceneFloor(a) === floor));
          if (room && room !== item) this.selectTarget(room);
        } else if ((item && (item.planId ?? null) !== (card.hsPlan ?? null)) || item?.kind === "room" || (item?.floorId && !this.matchesLevel(item,floor)) ||
                   (card._floorId && (!item || item.kind === "building"))) {
          const level = card._floorId && this.targets.find(a => a.kind === "floor" &&
            (!card.hsPlan || a.planId === card.hsPlan) && this.matchesLevel(a,floor));
          // Closing the native room panel must reuse the selected building's
          // level bounds, even if several plans share a composed scene floor.
          if(item?.kind==="room"&&level&&level.planId===item.planId&&!card.roomsLocked){
            void this.go(level);
          }else this.selectTarget(level ?? this.activePlan);
        }
        this.requestUpdate();
      }
      this.attach();
    };
    attach = (tries = 0) => {
      if (!this.isConnected) return;
      const v = this.card?.view3d()?.viewer;
      clearTimeout(this.retry);
      if (!v) {
        if (tries < 60) this.retry = setTimeout(() => this.attach(tries + 1), 120);
        return;
      }
      if (this.viewer === v) return;
      if (this.viewer) this.viewer.studioProject = null;
      this.viewer = v;
      v.studioProject = this.project;
      this.frameObserver?.disconnect();
      // The card owns its alerts. Leave the top row clear exactly while they
      // are present, without disabling them or making the canvas smaller.
      this.alertObserver?.disconnect();
      const scene = this.card.view3d()?.shadowRoot?.querySelector(".hs3d-stage");
      if (scene) {
        const reserve = () => this.toggleAttribute("has-alerts", scene.classList.contains("hs3d-has-alerts"));
        this.alertObserver = new MutationObserver(reserve);
        this.alertObserver.observe(scene, {attributeFilter:["class"]});
        reserve();
      }
      let oldRatio=0;
      this.observedSizes=new Set();
      this.frameObserver=new ResizeObserver(entries=>{
        this.positionBars();
        this.layoutPins();
        const entry=entries.find(e=>e.target.classList.contains("stage"));
        if (!entry) return;
        const {width,height}=entry.contentRect;
        if(!width||!height)return;
        const ratio=width/height;
        if(oldRatio&&Math.abs(ratio/oldRatio-1)>.18){
          clearTimeout(this.resizeTimer);
          this.resizeTimer=setTimeout(()=>{
            if(this.viewer===v&&!v.collectorFace&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view)v.fit(0,true);
          },160)
        }
        oldRatio=ratio
      });
      this.frameObserver.observe(this.renderRoot.querySelector(".stage"));
      this.frameObserver.observe(this.renderRoot.querySelector(".rack"));
      if (!this.selection && this.card.isSite && !this.card._config.start_view) v.fit(0, true);
      v.placeGround();
      v.invalidate();
      this.requestUpdate();
    };
    get autoCutaway() {
      return !!(this.roofAuto && this.selection && this.selection.kind !== "building" &&
        !this.selection.world && (this.effective.view?.roof_mode ?? "auto") === "auto");
    }
    updated(changed) {
      if ((changed?.has("selection") || changed?.has("drawer") || changed?.has("group")) && !this.query) {
        const current = this.renderRoot.querySelector(".result[aria-current]");
        if (current?.offsetWidth) current.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
      if (changed?.has("popup")) {
        const next = this.popup ? this.renderRoot.querySelector(".panelHead button") : this.popupTrigger;
        next?.focus({ preventScroll: true });
        if (!this.popup) this.popupTrigger = null;
      }
      if(this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway){this.lastCutaway=this.autoCutaway;this.hostPanel.requestUpdate()}
      if (changed.has("selection")) {
        const path=this.renderRoot.querySelector(".crumbs");
        if(path) path.scrollLeft=path.scrollWidth;
      }
      // HA replaces hass on every state change. Keep live values flowing to
      // the card, but only remeasure for actual geometry or navigation changes.
      if(!this.dataOnly){
        this.viewer?.setStudioOpacity((100-this.labelSettings.wallTransparency)/100,(100-this.labelSettings.roofTransparency)/100);
        if(this.viewer){
          const sizes=new Set(this.renderRoot.querySelectorAll(".context,.info-pin,.focusDetail"));
          for(const el of this.observedSizes)if(!sizes.has(el))this.frameObserver.unobserve(el);
          for(const el of sizes)if(!this.observedSizes.has(el))this.frameObserver.observe(el);
          this.observedSizes=sizes;
        }
        this.positionBars();
        this.layoutPins();
      }
      void refreshInfoHistory(this,[...this.infoItems,...this.homeItems]);
    }
    grip(key) {
      return this.moving ? html`<button class="grip" aria-label="Leiste verschieben" data-grip=${key}
        @pointerdown=${this.dragBar} @pointermove=${this.moveBar} @pointerup=${this.saveBar}
        @pointercancel=${this.cancelBar}>⠿</button>` : nothing;
    }
    barArea() {
      const hud=this.renderRoot.querySelector(".hud"),box=hud.getBoundingClientRect();
      const scale=box.width/hud.offsetWidth||1;
      const top=this.hasAttribute("has-alerts")?48:6;
      return {scale,x:box.left+6*scale,y:box.top+top*scale,w:box.width-12*scale,h:box.height-(top+6)*scale};
    }
    placeBar(el, pos, area) {
      const b=el.getBoundingClientRect();
      const dx=+(el.dataset.dx||0), dy=+(el.dataset.dy||0);
      const x=area.x+Math.max(0,area.w-b.width)*pos.x/100;
      const y=area.y+Math.max(0,area.h-b.height)*pos.y/100;
      el.dataset.dx=String(dx+(x-b.left)/area.scale);
      el.dataset.dy=String(dy+(y-b.top)/area.scale);
      el.style.translate=el.dataset.dx+"px "+el.dataset.dy+"px";
    }
    positionBars() {
      const positions=this.pageData.chrome?.positions;
      if(!positions && !this.hadPositions)return;
      this.hadPositions=!!positions;
      const area=this.barArea();
      for(const key of ["identity","context","camera","crumbs","dock"]){
        const el=this.renderRoot.querySelector("."+key);
        if(!el||this.drag?.el===el)continue;
        if(positions?.[key] && el.offsetWidth) this.placeBar(el,positions[key],area);
        else if(el.dataset.dx){el.style.translate="";delete el.dataset.dx;delete el.dataset.dy;}
      }
    }
    dragBar(e) {
      if(!e.isPrimary||e.button!==0)return;
      const grip=e.currentTarget,el=grip.parentElement,b=el.getBoundingClientRect();
      grip.setPointerCapture(e.pointerId);
      this.drag={el,key:grip.dataset.grip,id:e.pointerId,x:e.clientX-b.left,y:e.clientY-b.top};
    }
    moveBar(e) {
      const d=this.drag;
      if(!d||d.id!==e.pointerId)return;
      const area=this.barArea(),b=d.el.getBoundingClientRect();
      const percent=(delta,size)=>Math.round(Math.max(0,Math.min(100,100*delta/Math.max(1,size)))*100)/100;
      d.pos={x:percent(e.clientX-d.x-area.x,area.w-b.width),y:percent(e.clientY-d.y-area.y,area.h-b.height)};
      this.placeBar(d.el,d.pos,area);
    }
    cancelBar() {this.drag=null;this.positionBars();}
    saveBar(e) {
      const d=this.drag;
      if(!d||e.pointerId!==d.id)return;
      this.drag=null;
      if(!d.pos||!this.hostPanel.canEdit)return;
      this.hostPanel.edit(layout=>{
        const page=layout.pages.find(p=>p.id===this.pageData.id);
        page.chrome??={};
        page.chrome.positions={...page.chrome.positions,[d.key]:d.pos};
      });
    }
    // Read layout after a render or resize, never in the camera's animation loop.
    layoutPins() {
      const layer = this.renderRoot.querySelector(".pins");
      if (!layer) {
        this.pinBounds = null;
        return;
      }
      const rack = this.renderRoot.querySelector(".rack");
      const dock = this.renderRoot.querySelector(".dock");
      const top = rack.offsetTop;
      // Bars can be freely translated, including inside the scaled editor.
      const rect=layer.getBoundingClientRect(),scale=rect.width/layer.clientWidth||1;
      const bar=el=>{
        if(!el?.offsetWidth)return null;
        const b=el.getBoundingClientRect();
        return {left:(b.left-rect.left)/scale,right:(b.right-rect.left)/scale,
          top:(b.top-rect.top)/scale,bottom:(b.bottom-rect.top)/scale};
      };
      const buttons = Array.from(layer.children, button => ({button, width: button.offsetWidth, height: button.offsetHeight}));
      this.pinBounds = {
        width: layer.clientWidth, height: layer.clientHeight, buttons,
        info: Array.from(this.renderRoot.querySelectorAll(".info-pin"),el=>({el,w:el.offsetWidth,h:el.offsetHeight})),
        top, bottom: top + rack.offsetHeight,
        dock:bar(dock),
        bars:this.infoItems?.length?Array.from(this.renderRoot.querySelectorAll(".camera,.crumbs,.identity,.context"),bar).filter(Boolean):[],
      };
      this.project();
    }
    project = () => {
      const v=this.viewer;
      if(!v||!this.pinBounds)return;
      const {width,height,buttons,info,top,bottom,dock}=this.pinBounds;
      if(!width||!height)return;
      const vector=v.controls.view.target.clone(),cam=v.camera.position;
      const project=(x,y,z)=>{
        const p=vector.set(x,y,z).project(v.camera);
        return {x:(p.x+1)*width/2,y:(1-p.y)*height/2,z:p.z};
      };
      const levels=[];
      // No roof/wall ray test for a floor-navigation rail: its labels are placed
      // outside the facade, not on a hidden point inside the room.
      for(const [index,box] of buttons.entries()){
        const item=this.anchors[index],a=item?.anchor;
        if(item?.kind!=="floor"||!a)continue;
        const fv=v.floorMap.get(this.sceneFloor(item));
        if(!fv?.group.visible)continue;
        const y=a.elevation+fv.y;
        const distance=floorDistance(a,cam,y);
        if(distance>this.labelSettings.floorPinDistance)continue;
        const mid=project(a.x,y+a.height*.55,a.z);
        if(mid.z < -1||mid.z>1)continue;
        const c=Math.cos(a.angle),s=Math.sin(a.angle),corners=[];
        for(const x of [-a.halfX,a.halfX])for(const z of [-a.halfZ,a.halfZ]){
          corners.push(project(a.x+x*c-z*s,y+a.height*.55,a.z+x*s+z*c));
        }
        const left=Math.min(...corners.map(p=>p.x)),right=Math.max(...corners.map(p=>p.x));
        if(right<0||left>width||mid.y < -80||mid.y>height+80)continue;
        levels.push({...box,index,item,distance,left,right,y:mid.y});
      }
      // With the whole property in view, keep the building names. Only reveal
      // levels of the nearby building when the user actually zooms towards it.
      const near=levels.slice().sort((a,b)=>a.distance-b.distance)[0];
      const plan=near?.item.planId;
      const chosen=near&&(!this.wholeSite||v.controls.view.radius<=this.labelSettings.floorPinDistance)
        ?levels.filter(l=>l.item.planId===plan):[];
      const floorPositions=new Map();
      if(chosen.length){
        for(const l of positionFloorLabels(chosen,width,top+8,bottom-8,dock)){
          floorPositions.set(l.index,l);
        }
      }
      const placed=[...floorPositions.values()].map(l=>({x:l.x,y:l.y,w:l.width,h:l.h}));
      let roofMeshes;
      for(const [index,{button,width:w,height:h}] of buttons.entries()){
        const item=this.anchors[index],a=item?.anchor;
        const floor=floorPositions.get(index);
        if(item?.kind==="floor"){
          if(button.hidden===!!floor)button.hidden=!floor;
          if(floor){
            if(button.dataset.side!==floor.side)button.dataset.side=floor.side;
            const pos="translate("+Math.round(floor.x)+"px,"+Math.round(floor.y)+"px) translate(-50%,-100%)";
            if(button.style.transform!==pos)button.style.transform=pos;
          }
          continue;
        }
        if(!a||item.kind==="building"&&floorPositions.size&&item.planId===plan){button.hidden=true;continue;}
        const point=vector.set(a.x,a.y,a.z);
        if(v.collectorFace&&item.kind==="building"){button.hidden=true;continue;}
        if(!item.focus)v.raiseBuildingLabel(point,roofMeshes??=v.labelRoofMeshes());
        const p=point.clone().project(v.camera),x=(p.x+1)*width/2,y=(1-p.y)*height/2;
        const hide=p.z>1||p.z < -1||x<w/2||x>width-w/2||y<top+46||y>bottom-26||
          (dock&&x+w/2>dock.left-4&&x-w/2<dock.right+4&&y+26>dock.top&&y-46<dock.bottom)||
          placed.some(b=>Math.abs(x-b.x)<(w+b.w)/2+8&&Math.abs(y-b.y)<Math.max(h,b.h)+4)||
          !item.focus&&v.buildingBlocked(point,roofMeshes);
        if(button.hidden!==hide)button.hidden=hide;
        if(!hide){
          placed.push({x,y,w,h});
          const pos="translate("+Math.round(x)+"px,"+Math.round(y)+"px) translate(-50%,-100%)";
          if(button.style.transform!==pos)button.style.transform=pos;
        }
      }
      const scope={scene:this.widget.planId??"main",building:this.card?.hsPlan,floor:this.card?._floorId??this.card?._config?.floor,group:v.floorGroup,heat:v.thermalMode==="focus"};
      for(const [i,box] of info.entries()){
        const pin=this.infoItems?.[i],{el,w,h}=box;
        let show=!!pin&&pinInView(pin,scope);
        const anchor=show?infoAnchor(v,pin):null;
        if(!anchor?.visible||anchor.fade<=0)show=false;
        if(show){
          const point=vector.set(pin.x,anchor.y,pin.z);
          const p=point.clone().project(v.camera),x=(p.x+1)*width/2,y=(1-p.y)*height/2;
          const pos=p.z>=-1&&p.z<=1&&point.distanceTo(cam)<=pin.distance&&screenPin(x,y,w,h,this.pinBounds,placed);
          show=!!pos&&(!pin.occlusion||!v.buildingBlocked(point,roofMeshes??=v.labelRoofMeshes()));
          if(show){
            const transform=`translate(${Math.round(pos.x)}px,${Math.round(pos.y)}px) translate(-50%,-100%)`;
            if(el.style.transform!==transform)el.style.transform=transform;
            placed.push(pos);
          }
        }
        if(el.hidden===show)el.hidden=!show;
        if(show)el.style.opacity=String(anchor.fade);
      }
    };
    placeInfo(event) {
      const host=this.hostPanel,id=host._infoPlacement,v=this.viewer;
      if(!host.canEdit||!id||!v)return;
      const rect=v.renderer.domElement.getBoundingClientRect();
      const ray=v.rayAt(event.clientX-rect.left,event.clientY-rect.top);
      const meshes=[...roofPickMeshes(v),...v.floors.filter(f=>f.group.visible&&f.to>.99).map(f=>f.floorMesh)];
      const hit=ray.intersectObjects(meshes,false)[0];
      let point=hit?.point;
      if(!point){
        const y=v.controls.view.target.y,d=ray.ray.direction;
        const t=(y-ray.ray.origin.y)/d.y;
        if(!Number.isFinite(t)||t<=0)return;
        point=ray.ray.at(t,v.controls.view.target.clone());
      }
      const pos=infoPosition(this,point,hit);
      if(!pos)return;
      editInfoPin(host,this.pageData,id,pos);
      host._infoPlacement=null;
      host.requestUpdate();this.requestUpdate();
    }
    restoreRoof() {
      if (this.roofAuto !== false) return;
      this.roofAuto = true;
      const widget = this.widget;
      this.change({showRoof:widget.showRoof !== false,view:{roof_mode:widget.view?.roof_mode ?? (widget.view?.roof_fade===false?"always":"auto")}});
    }
    reset = () => {
      this.card?.view3d()?.closeThermalDetails();
      this.restoreRoof();
      this.seq++;
      if (this.beforeHeat != null) this.selectGroup("home");
      this.selection = null;
      this.group = "home";
      this.query = "";
      this.popup = "";
      this.drawer = false;
      this.notice = "";
    };
    home() {
      this.reset();
      this.card?.returnHome();
    }
    change(patch) {
      this.hostPanel.updateView(this.widget, patch);
    }
    tapRoom = (event) => {
      const detail = event.detail;
      if (
        !detail?.roomId ||
        this.card?.roomsLocked ||
        this.card?._config?.floor ||
        this.card?._roomId === detail.roomId
      )
        return;
      const item = this.targets.find(
        (a) =>
          a.kind === "room" &&
          this.sceneRoom(a) === detail.roomId &&
          (!detail.floorId || this.sceneFloor(a) === detail.floorId),
      );
      if (item) {
        event.stopPropagation();
        this.go(item);
      }
    };
    sceneRoom(item) {
      return item.roomId && this.card?.isSite && item.planId && item.planId !== "main" ? item.planId + ":" + item.roomId : item.roomId;
    }
    sceneFloor(item) {
      if (!item.floorId || !this.card?.isSite || !item.planId || item.planId === "main") return item.floorId;
      const source = this.card.watch.all(this.card.data).get(item.planId)?.floors.find(f => f.id === item.floorId);
      return source?mappedFloorId(source,item.planId,this.card.hsShownPlan()?.floors??[]):item.planId+":"+item.floorId;
    }
    matchesLevel(item, sceneFloor) {
      return (item.floorIds??[item.floorId]).some(floorId=>this.sceneFloor({...item,floorId})===sceneFloor);
    }
    levelForItem(item) {
      return item&&this.targets.find(a=>a.kind==="floor"&&a.planId===item.planId&&a.floorIds.includes(item.floorId));
    }
    scenePoint(item) {
      if (!this.card?.isSite || !item.planId || item.planId === "main" || item.world) return item;
      const site = this.card.data.plans.find(p => p.id === item.planId)?.site;
      const angle = (site?.rot ?? 0) * Math.PI / 180;
      return {...item, x: item.x*Math.cos(angle)-item.z*Math.sin(angle)+(site?.x??0), z: item.x*Math.sin(angle)+item.z*Math.cos(angle)+(site?.y??0)};
    }
    focusBuilding(viewer, item) {
      const prefix = item.planId === "main" ? "" : item.planId + ":";
      const belongs = id => prefix ? id.startsWith(prefix) : !id.includes(":");
      const target = viewer.controls.view.target.clone(), size = target.clone();
      let x0=Infinity,z0=Infinity,y0=Infinity,x1=-Infinity,z1=-Infinity,y1=-Infinity;
      const floorId = this.sceneFloor(item);
      for(const fv of viewer.floors) if (!floorId || fv.floor.id === floorId) for(const r of fv.floor.rooms) if(belongs(r.id)) for(const [x,z] of r.points) {
        x0=Math.min(x0,x); z0=Math.min(z0,z); x1=Math.max(x1,x); z1=Math.max(z1,z);
        y0=Math.min(y0,fv.floor.elevation+fv.ty); y1=Math.max(y1,fv.floor.elevation+fv.ty+fv.floor.height);
      }
      if(!Number.isFinite(x0)) return viewer.fit(650,true);
      target.set((x0+x1)/2,y0+(y1-y0)*.45,(z0+z1)/2);
      size.set(x1-x0,y1-y0,z1-z0);
      viewer.controls.flyTo({target,radius:Math.max(4,viewer.distanceFor(size)*1.12)},650,true);
      viewer.invalidate();
    }
    selectTarget(item) {
      this.selection = item ?? null;
      if (!item) return;
      this.restoreRoof();
      this.roofAuto = true;
      this.group = item.kind==="device" ? this.group : item.kind==="heat" ? "heat" : "home";
      this.query = "";
    }
    async readyView(card) {
      await this.hostPanel.updateComplete;
      await this.updateComplete;
      await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete;
      await card.updateComplete;
      const view = card.view3d();
      await view?.updateComplete;
      return view;
    }
    async go(item) {
      if (!item || !this.card) return;
      if(item.collector)return this.openCollector(item);
      const current=this.card;
      current.view3d()?.closeThermalDetails();
      const level=this.levelForItem(item);
      if(item.kind==="room"&&!current.roomsLocked&&!current._config.floor&&
        ((current.hsPlan??null)!==(item.planId??null)||!current._floorId||!(level?this.matchesLevel(level,current._floorId):current._floorId===this.sceneFloor(item)))){
        item=level??item;
      }
      if(this.beforeHeat!=null && item.kind!=="heat" && item.kind!=="device") this.selectGroup("home");
      const card = this.card,
        ticket = ++this.seq;
      this.selectTarget(item);
      this.popup = "";
      this.drawer = false;
      this.notice = "";
      if (item.kind === "heat" && this.effective.view?.thermal_mode === "off")
        this.change({ view: { thermal_mode: "normal" } });
      card.touch();
      card.hsPlan = item.planId ?? null;
      const floorId = this.sceneFloor(item), roomId = this.sceneRoom(item), point = this.scenePoint(item);
      card._floorId = floorId ?? card._config.floor ?? null;
      card._roomId = item.kind === "room" ? roomId : null;
      card.roomApplied = true;
      card.requestUpdate();
      const view=await this.readyView(card);
      for (let i = 0; i < 65 && this.isConnected && this.seq === ticket; i++) {
        const viewer = view?.viewer;
        if (viewer && (!floorId || viewer.floorMap.has(floorId))) {
          if (item.world) {
            const target = viewer.controls.view.target.clone().set(item.x, item.y, item.z);
            viewer.controls.flyTo({ target, radius: 14, phi: 1 }, 650);
            viewer.invalidate();
          } else if (item.kind === "device" || item.kind === "heat") {
            viewer.focus(floorId, point.x, point.z, item.y ?? 0, item.entity || null, {
              radius: item.kind === "heat" ? 11 : 10,
              phi: 1.04,
            });
          } else if (item.kind === "room") {
            const room = viewer.floorMap.get(floorId)?.floor.rooms.find((r) => r.id === roomId);
            const span = room ? Math.max(...room.points.map(([x, z]) => Math.hypot(x - point.x, z - point.z))) : 3;
            // Keep the surrounding rooms in view: at most a modest zoom from the
            // selected (possibly split-level) storey's fitted camera distance.
            const a=level?.anchor;
            const size=viewer.controls.view.target.clone();
            const floorRadius=a?viewer.distanceFor(size.set(a.halfX*2,a.height,a.halfZ*2))*1.07:viewer.controls.view.radius;
            const back=1/Math.min(1,Math.max(.5,viewer.camera.aspect||1));
            const target=size.set(point.x,viewer.floorMap.get(floorId).floor.elevation+viewer.floorMap.get(floorId).ty+.35,point.z);
            viewer.controls.flyTo({target,radius:Math.max(4.6*back,span*2.1*back,floorRadius*.9)},650);
            viewer.invalidate();
          } else if (item.kind === "floor" && item.anchor) {
            const a=item.anchor,fv=viewer.floorMap.get(floorId);
            const target=viewer.controls.view.target.clone().set(a.x,a.elevation+fv.ty+a.height*.3,a.z);
            const size=target.clone().set(a.halfX*2,a.height,a.halfZ*2);
            const phi=viewer.controls.view.phi;
            viewer.controls.flyTo({target,radius:Math.max(4,viewer.distanceFor(size)*1.07),phi:Math.min(.68,Math.max(.45,phi))},650,true);
            viewer.invalidate();
          } else if (card.isSite && item.planId && item.kind === "building") this.focusBuilding(viewer, item);
          else viewer.fit(650, true);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      if (this.seq === ticket) this.notice = "Die 3D-Ansicht ist noch nicht bereit. Bitte erneut auswählen.";
    }
    camera(action) {
      const v = this.viewer;
      if (!v) return;
      this.card.touch();
      const cur = v.controls.view;
      if (action === "fit") {
        v.fit(550, true);
        return;
      }
      if (action === "top") v.controls.flyTo({ phi: cur.phi < 0.2 ? 0.88 : 0.06 }, 450, true);
      else
        v.controls.flyTo(
          { radius: Math.min(v.controls.maxRadius, Math.max(1, cur.radius * (action === "plus" ? 0.75 : 1.33))) },
          300,
          true,
        );
      v.invalidate();
    }

    button(id, label, fn) {
      return html`<button
        class="tool"
        aria-label=${label}
        title=${label}
        @click=${fn}
      >
        ${icon(id)}
      </button>`;
    }
    weather() {
      const widget = this.pageData.widgets.find((w) => w.kind === "weather");
      const state = this.hass?.states?.[widget?.entityId || weatherEntity(this.hass)];
      const value = state?.attributes?.temperature,
        condition = state?.state;
      const symbol = /rain|pour|hail|lightning/.test(condition) ? "rain" : condition === "sunny" ? "sun" : "cloud";
      return html`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup === "weather"}
        @click=${() => this.toggle("weather")}
      >
        ${icon(symbol)}<b
          >${Number.isFinite(value) ? Math.round(value) + (state.attributes.temperature_unit || "°") : "–"}</b
        ><span>${weatherNames[condition]?.[1] ?? "Wetter"}</span><i class="info-chevron" aria-hidden="true"></i>
      </button>`;
    }
    toggle(kind) {
      if (!this.popup) this.popupTrigger = this.renderRoot.activeElement;
      this.drawer = false;
      this.popup = this.popup === kind ? "" : kind;
    }
    filters() {
      const plan = this.card?.hsPlan;
      const scope = this.targets.filter((a) => !plan || a.planId === plan);
      const words = clean(this.query).trim().split(/\s+/).filter(Boolean);
      if (words.length) {
        return this.targets
          .filter((a) => {
            const ids = a.refs ?? [a.entity];
            const text = clean(
              [
                a.name,
                ...ids,
                ...ids.map((id) => this.hass?.states?.[id]?.attributes?.friendly_name),
                a.where,
                a.kind === "room" ? "Räume" : a.kind === "floor" ? "Etage" : a.kind==="device"?"Geräte":a.kind==="building"?"Gebäude":groups[a.kind],
              ].join(" "),
            );
            return words.every((w) => text.includes(w));
          })
          .sort((a, b) => Number(clean(b.name).startsWith(words[0])) - Number(clean(a.name).startsWith(words[0])));
      }
      if (this.group === "home") return this.targets.filter((i) => i.kind === "building");
      if (this.group === "heat") return this.targets.filter(i=>i.kind==="heat" || i.kind==="device" && (
        i.heating || /^(climate|water_heater|valve)\./.test(i.entity) ||
        this.hass?.states?.[i.entity]?.attributes?.device_class==="temperature" ||
        /heiz|therm|boiler|warmwasser|wärme|pumpe|vorlauf|rücklauf|heating|heat_pump/i.test(i.entity+" "+i.name)
      ));
      return scope.filter((i) => i.kind === this.group);
    }
    deviceIcon(item) {
      const domain=item.entity?.split(".")[0];
      return ({sensor:"sensor",binary_sensor:"sensor",climate:"heat",water_heater:"heat",switch:"switch",input_boolean:"switch",cover:"cover",media_player:"media"})[domain]??"device";
    }
    row(item, nested = false) {
      const value = readable(this.hass, item.entity);
      return html`<button
        class="result"
        data-kind=${item.kind}
        aria-current=${this.selection === item ? "true" : nothing}
        @click=${() => this.go(item)}
      >
        <span class="glyph">${icon(item.kind==="device"?this.deviceIcon(item):item.kind)}</span>
        <span class="info"><b>${item.name}</b>
          ${!nested ? html`<small>${item.where}</small>` : nothing}
        </span>
        ${value ? html`<span class="value">${value}</span>` : nested ? nothing : icon("next")}
      </button>`;
    }
    buildingNavigation(results) {
      const plan=this.activePlan;
      const context=!!plan && (!this.wholeSite || !!this.card?.hsPlan);
      const level=this.card?._floorId?this.floors.find(f=>this.matchesLevel(f,this.card.currentFloor())):null;
      const rooms=level?this.targets.filter(r=>r.kind==="room"&&r.planId===level.planId&&level.floorIds.includes(r.floorId)):[];
      if(!context)return html`<div class="building-list" aria-label="Gebäude" data-mode=${this.labelSettings.sidebarMode}>
        ${results.map(i=>this.row(i,true))}
      </div>`;
      return html`
          ${results.length>1||this.card?.isSite?html`<label class="building-switch">${icon("building")}<select aria-label="Gebäude wechseln"
            .value=${plan.planId??""} @change=${e=>{const key=e.target.value;if(key==="__site"){this.home();return;}this.go(results.find(r=>(r.planId??"")===key));}}>
            ${this.card?.isSite?html`<option value="__site">Gesamtes Grundstück</option>`:nothing}
            ${results.map(r=>html`<option value=${r.planId??""} ?selected=${r.planId===plan.planId}>${r.name}</option>`)}
          </select></label>`:html`<h3>${plan.name}</h3>`}
          <div class="level-grid">
            <button class="level-choice" aria-label="Gesamtes Gebäude" aria-pressed=${!level} @click=${()=>this.go(plan)}>${icon("building")}<span>Gesamt</span></button>
            ${this.floors.slice().reverse().map(f=>html`<button class="level-choice" data-kind="floor" aria-pressed=${level===f} @click=${()=>this.go(f)}>${icon("floor")}<span>${f.name}</span></button>`)}
          </div>
          ${level?html`<h3>Räume <span>${rooms.length}</span></h3><div class="room-list">${rooms.map(r=>this.row(r,true))}</div>`:nothing}
        `;
    }
    get activePlan() {
      const buildings=this.targets.filter(a=>a.kind==="building");
      return buildings.find(a=>a.planId===(this.card?.hsPlan??null))??(buildings.length===1?buildings[0]:undefined);
    }
    get floors() {
      const plan=this.activePlan;
      return plan?this.targets.filter(a=>a.kind==="floor"&&a.planId===plan.planId):[];
    }
    homeCards(){
      const cards=this.homeItems,host=this.hostPanel;
      const editing=host.editHome;
      if(!cards.length)return !editing?nothing:html`<div class="energyEmpty">${icon("home")}<strong>Home</strong><p>Lege unter Dashboard → Karten → Home deine Favoriten an.</p></div>`;
      const bottom=Math.max(...cards.map(c=>c.frame.y+c.frame.h));
      return html`${editing?html`<p>Karten ziehen oder am Eckgriff skalieren.</p>`:nothing}
        <div class="home-board" style=${"height:"+(bottom+(editing?180:0))+"px"}>${renderInfoCards(html,nothing,this,cards)}</div>`;
    }
    collectorFor(pin) {
      const all=this.targets.filter(i=>i.collector);
      if(pin.collector)return all.find(i=>i.collector===pin.collector);
      const linked=all.filter(i=>i.refs.some(id=>pin.rows.some(r=>r.entity===id)));
      if(pin.roofKey&&(pin.solar||linked.length)){
        const roof=this.viewer?.roof?.parts.find(p=>p.faces.includes(pin.roofKey));
        const onRoof=(linked.length?linked:all).filter(i=>{
          const tanks=this.viewer?.floorMap.get(this.sceneFloor(i))?.floor.thermal?.tanks;
          return roof?.faces.includes(tanks?.find(t=>t.id===i.collector)?.roof_face);
        });
        if(onRoof.length===1)return onRoof[0];
      }
      if(linked.length===1)return linked[0];
      if(!pin.solar&&!linked.length)return;
      const matches=(linked.length?linked:all).filter(i=>!pin.building||pin.building===i.planId);
      if(matches.length<=1)return matches[0];
      if(!pin.frame){
        const distance=i=>{const p=this.scenePoint(i);return Math.hypot(p.x-pin.x,p.z-pin.z);};
        return matches.sort((a,b)=>distance(a)-distance(b))[0];
      }
    }
    async openCollector(item) {
      const card=this.card,ticket=++this.seq;
      this.popup="";this.query="";this.drawer=false;this.notice="";
      this.rememberHeatView();
      this.group="heat";
      this.selection=null;
      card.touch();
      if(card.hsPlan)card.hsPlan=item.planId;
      card._roomId=null;
      card._floorId=card._config.floor??null;
      card.roomApplied=true;
      card.requestUpdate();
      this.change({view:{thermal_mode:"focus"}});
      const view=await this.readyView(card);
      if(ticket!==this.seq||!view?.viewer||!this.isConnected)return;
      const floorId=this.sceneFloor(item);
      const tank=view.viewer.floorMap.get(floorId)?.floor.thermal?.tanks.find(t=>t.id===item.collector);
      if(!tank){this.notice="Kollektor in der aktuellen Ansicht nicht gefunden.";return;}
      const face=tank.roof_face;
      const roofFace=face&&face!=="ground"&&!face.startsWith("wall:")?face:undefined;
      view.onThermalTap({kind:"tank",id:tank.id,floorId,roofFace});
    }
    openInfo(pin,target,id) {
      if(this.hostPanel.canEdit)return;
      if(target==="heat"){
        const item=this.collectorFor(pin);
        if(item)return this.openCollector(item);
      }
      if(Object.prototype.hasOwnProperty.call(groups,target)){
        if(target==="energy")this.energyId=pin.id;
        this.selectGroup(target);
        this.popup="";
        this.drawer=!!this.renderRoot.querySelector(".mobileSearch")?.offsetWidth;
        this.requestUpdate();
      }else if(target==="details"){
        const values=pin.rows.filter(row=>row.entity&&row.type!=="icon");
        const row=values.find(r=>r.id===id)??values[0];
        if(row)this.hostPanel.runAction({kind:"more-info",entityId:row.entity});
      }
    }
    energyDetails(){
      const cards=[...this.infoItems.filter(p=>p.scene===(this.widget.planId??"main")),...this.homeItems].filter(linksEnergy);
      if(!cards.length)return html`<div class="energyEmpty" role="status">${icon("energy")}<strong>Energie</strong><p>Noch keine Energiedaten verfügbar.</p></div>`;
      cards.sort((a,b)=>Number(b.id===this.energyId)-Number(a.id===this.energyId));
      return cards.map(pin=>html`<section class="energy-detail" data-energy-id=${pin.id}>
        <h3>${icon("energy")}${pin.title||"Energie"}</h3>
        ${pin.rows.filter(r=>r.entity&&r.type!=="icon").map(row=>{
          const state=this.hass?.states?.[row.entity];
          const name=row.label||state?.attributes?.friendly_name||row.entity;
          const curve=this.infoHistory?.[row.entity];
          return html`<button class="energy-reading" ?disabled=${this.hostPanel.canEdit}
            @click=${()=>this.hostPanel.runAction({kind:"more-info",entityId:row.entity})}>
            <span>${name}</span><strong>${sensorValue(state,this.hass?.locale?.language)}</strong>
            ${curve?html`<svg viewBox="0 0 120 34" aria-label="24-Stunden-Verlauf"><polyline points=${curve} fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`:nothing}
          </button>`;
        })}
      </section>`);
    }
    rememberHeatView(){
      const view=this.effective.view;
      this.beforeHeat??={thermal_mode:view?.thermal_mode==="off"?"off":"normal",explode:!!view?.explode};
    }
    toggleHeat(){
      if(this.effective.view?.thermal_mode==="focus"){
        this.rememberHeatView();
        this.selectGroup("home");
      }else this.selectGroup("heat");
    }
    selectGroup(group) {
      this.card?.view3d()?.closeThermalDetails();
      this.seq++;
      if(group==="heat"&&(this.group!=="heat"||this.effective.view?.thermal_mode!=="focus"||this.selection)){
        // Dropping the room/building first lets the camera fit the complete site.
        const drawer=this.drawer;
        this.home();
        this.drawer=drawer;
      }
      this.query = "";
      this.group = group;
      if (group === "heat") {
        this.rememberHeatView();
        this.change({view:{thermal_mode:"focus",explode:false}});
      } else if (this.beforeHeat != null) {
        if (this.effective.view?.thermal_mode==="focus") this.change({view:this.beforeHeat});
        this.beforeHeat = null;
      }
      const list = this.renderRoot.querySelector(".results");
      if (list) list.scrollTop = 0;
    }
    sidebar() {
      const results = this.filters();
      const search = !!this.query.trim();
      const choices = Object.keys(groups);
      const heading = search ? "Treffer" : this.group === "home" ? "Gebäude" :
        (this.group === "heat" ? "Alle Gebäude" : this.activePlan?.name ?? "Alle Gebäude");
      return html`<aside class=${this.drawer ? "open" : ""} aria-label="Ziele" ?inert=${!!this.popup}>
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close", "Suche schließen", () => (this.drawer = false))}
        </div>
        <label class="search"
          >${icon("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Ziel suchen"
            .value=${this.query}
            @input=${(e) => {
              this.query = e.target.value;
              this.renderRoot.querySelector(".results").scrollTop = 0;
            }}
            @keydown=${(e) => {
              if (e.key === "Enter" && this.query.trim()) this.go(this.filters()[0]);
            }}
          />
          ${this.query ? this.button("close", "Suche leeren", () => (this.query = "")) : html`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${choices.map((k) => html`<button data-group=${k} aria-pressed=${!search && this.group === k} @click=${() => this.selectGroup(k)}>${icon(k)}${groups[k]}</button>`)}
        </div>
        <section class="results">
          ${!search && this.group === "home"?html`${results.length?this.buildingNavigation(results):nothing}${this.homeCards()}`:!search && this.group === "energy"
            ? this.energyDetails()
            : html`<h3 aria-live="polite">${heading} <span>${results.length}</span></h3>
              ${!results.length
                ? html`<p>${this.card?.data?.error || (!this.card?.data?.building ? "Plan wird geladen …" :
                  search ? "Kein Treffer. Versuche einen Raum- oder Gerätenamen." : "Keine passenden Objekte in dieser Ansicht.")}</p>`
                : results.map(i => this.row(i))}`}
        </section>
        ${this.hostPanel.singleDashboard ? nothing : html`<button class="free" @click=${() => this.hostPanel.hsToggleOverview(this.pageData, false)}>${icon("grid")}Freies Layout${icon("next")}</button>`}
      </aside>`;
    }
    inspector() {
      const settings = this.popup === "settings",
        current = this.effective,
        opts = current.view ?? {};
      const showNames=this.card?._config?.room_names??true;
      const prefs = [
        ["room_names", "Raumnamen", showNames],
        ["weather", "Wetter im Modell", true],
        ["surroundings", "Umgebung", false],
        ["explode", "Etagen auseinanderziehen", false],
      ];
      const close = () => (this.popup = "");
      return html`<div class="shade" @click=${close}></div>
        <section class=${"panel " + this.popup} role="dialog" aria-modal="true" aria-label=${settings ? "Ansicht" : "Wettervorhersage"}>
          <div class="panelHead">
            <strong>${settings ? "Ansicht" : "Wettervorhersage"}</strong>${this.button("close", "Schließen", close)}
          </div>
          ${
            settings
              ? html`<div class="prefs">
                    ${this.kiosk && this.hostPanel.setKiosk ? html`<button @click=${()=>this.hostPanel.setKiosk(false)}>Kiosk beenden</button>`:nothing}
                    ${prefs.map(([k, label, def]) => html`<button role="switch" aria-checked=${k==="room_names"?showNames:opts[k]??def} @click=${() => this.change({ view: { [k]: !(k==="room_names"?showNames:opts[k]??def) } })}>${label}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${opts.thermal_mode !== "off"}
                      @click=${() => this.change({ view: { thermal_mode: opts.thermal_mode === "off" ? "normal" : "off" } })}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${() => {
                      this.beforeHeat = null;
                      this.roofAuto = true;
                      const o = { ...this.hostPanel._overrides };
                      delete o[this.widget.id];
                      this.hostPanel._overrides = o;
                      this.home();
                    }}
                  >
                    ${icon("reset")}Standard wiederherstellen
                  </button>`
              : html`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find((w) => w.kind === "weather")}
                ></homestudio-studio-weather>`
          }
        </section>`;
    }
    openSearch() {
      this.drawer = true;
      this.popup = "";
      if (matchMedia("(pointer:coarse)").matches && this.renderRoot.querySelector(".mobileSearch")?.offsetWidth) return;
      this.updateComplete.then(() => this.renderRoot.querySelector("input")?.focus());
    }
    key(e) {
      if (e.key === "Escape" && (this.drawer || this.popup || this.query)) {
        e.stopPropagation();
        if (this.popup) this.popup = "";
        else if (this.query) this.query = "";
        else this.drawer = false;
      }
    }
    header(ui) {
      const time = new Date(this.tick ?? Date.now());
      const name = ui.showTitle || ui.showGreeting;
      const kiosk = ui.showKiosk && (this.hostPanel.setKiosk || this.hostPanel.editing) && ![...ui.buttons, ...ui.cameraButtons].some(b => b.visible && b.action === "expand");
      const context = ui.showWeather || ui.showDate || ui.showClock || kiosk;
      if (!name && !context) return nothing;
      return html`<header data-align=${ui.headerAlign}>
        ${name ? html`<div class="identity">${this.grip("identity")}
          <span class="logo">${icon("home")}</span>
          <div>
            ${ui.showGreeting ? html`<span class="greeting">${ui.greeting}</span>` : nothing}
            ${ui.showTitle ? html`<strong>${this.pageData.title || "Übersicht"}</strong>` : nothing}
          </div>
        </div>` : nothing}
        ${context ? html`<div class="context">${this.grip("context")}
          ${ui.showClock || ui.showDate ? html`<div class="clock">
            ${ui.showClock ? html`<b>${time.toLocaleTimeString("de-DE", {hour:"2-digit", minute:"2-digit"})}</b>` : nothing}
            ${ui.showDate ? html`<span class="date">${time.toLocaleDateString("de-DE", {weekday:"short", day:"numeric", month:"short"})}</span>` : nothing}
          </div>` : nothing}
          ${ui.showWeather ? this.weather() : nothing}
          ${kiosk ? this.button(this.kiosk ? "shrink" : "expand", this.kiosk ? "Kiosk beenden" : "Kioskmodus",
            () => this.hostPanel.setKiosk?.(!this.kiosk)) : nothing}
        </div>` : nothing}
      </header>`;
    }
    toolbar(ui, model, camera = false) {
      const buttons = (camera ? ui.cameraButtons : ui.buttons)
        .filter(b => b.visible && (b.action !== "expand" || this.hostPanel.setKiosk || this.hostPanel.editing));
      if (!buttons.length) return nothing;
      const heat = model.view.thermal_mode === "focus";
      const pressed = { explode: !!model.view.explode, roof: !this.card?._floorId && !heat && model.showRoof !== false, heat, furniture: model.showFurniture !== false,
        settings: this.popup === "settings", expand: !!this.kiosk };
      const actions = {
        reset: () => this.home(),
        explode: () => {
          if (this.card?._floorId || this.card?._roomId) this.home();
          this.change({view:{explode:!pressed.explode}});
        },
        roof: () => {
          this.card?.view3d()?.closeThermalDetails();
          // In auto mode the camera can have hidden the roof since the last UI update.
          // Use the actual scene visibility, and leave isolated floors before showing it.
          const interior = !!(this.card?._floorId || this.card?._roomId);
          const showRoof = interior || !(this.viewer?.roof?.group.visible ?? pressed.roof);
          if (showRoof && interior) {
            if (this.activePlan) this.go(this.activePlan);
            else this.home();
          }
          this.roofAuto = false;
          this.change({ showRoof, view: { roof_mode: "manual" } });
        },
        furniture: () => this.change({ showFurniture: !pressed.furniture }),
        heat: () => this.toggleHeat(),
        settings: () => this.toggle("settings"),
        search: () => this.openSearch(),
        expand: () => this.hostPanel.setKiosk?.(!this.kiosk),
      };
      const controls = buttons.map(({ action, label, icon: glyph, showLabel }) => {
        const exit = action === "expand" && this.kiosk;
        const text = exit ? "Kiosk beenden" : label;
        const blocked = action === "roof" && heat;
        return html`<button data-action=${action} aria-label=${text} ?disabled=${blocked}
          title=${blocked ? "Im Wärme-Fokus bleibt das Dach ausgeblendet" : text}
          aria-pressed=${action in pressed ? String(pressed[action]) : nothing}
          @click=${actions[action] ?? (() => this.camera(action))}>
          ${icon(exit && glyph === "expand" ? "shrink" : glyph)}
          ${showLabel ? html`<span>${text}</span>` : nothing}
        </button>`;
      });
      return camera
        ? html`<div class="camera" ?hidden=${!!this.card?._roomId && model.view.room_panel !== false}>${this.grip("camera")}${controls}</div>`
        : html`<footer class="dock" data-position=${ui.dockPosition} data-direction=${ui.dockDirection}
            data-align=${ui.dockAlign} aria-label="3D-Steuerung">${this.grip("dock")}${controls}</footer>`;
    }
    chromeStyle(ui) {
      const shadow = "0 6px 22px #030b1933, 0 2px 5px #02061222";
      const dock = /^#[\da-f]{6}$/i.test(ui.dockColor) ? ui.dockColor : "var(--hs-chrome)";
      const rgb = [1, 3, 5].map(i => parseInt(dock.slice(i, i + 2), 16));
      const align = ["start", "end"].includes(ui.dockAlign) ? ui.dockAlign : "center";
      const light = rgb[0] * .299 + rgb[1] * .587 + rgb[2] * .114 > 150;
      return `--dock-fg:${light ? "#14202b" : "#eef4fb"};--dock-align:${align};--sidebar:${ui.sidebarWidth}px;--header-scale:${ui.headerSize / 100};--header-gap:${ui.headerGap}px;
        --path-alpha:${ui.pathOpacity}%;--floor-pin-alpha:${ui.floorPinOpacity}%;--floor-pin-size:${ui.floorPinSize/100};--header-alpha:${ui.headerOpacity}%;--header-blur:${ui.headerGlass ? "blur(12px)" : "none"};
        --header-shadow:${ui.headerShadow ? shadow : "none"};--dock-shadow:${ui.dockShadow ? shadow : "none"};
        --dock-gap:${ui.dockGap}px;--dock-icon:${ui.dockSize}px;--dock-color:${dock};
        --dock-alpha:${ui.dockOpacity}%;--dock-blur:blur(${ui.dockBlur}px)`;
    }
    render() {
      if(!this.dataOnly){
        this.labelSettings=dashboardChrome(this.pageData.chrome, this.pageData.widgets);
        this.infoItems=infoPins(this.pageData.chrome);
        // Link custom heat cards by their sensor as well as by explicit collector ID.
        for(const pin of this.infoItems)if(!pin.collector&&(pin.tap==="heat"||pin.arrow==="heat")){
          pin.collector=this.collectorFor(pin)?.collector??"";
        }
        this.homeItems=infoPins(this.pageData.chrome,true);
      }
      const ui=this.labelSettings;
      const active = this.effective,
        opts = active.view ?? {},
        item = this.selection;
      const inRoom = this.card?._roomId && opts.room_panel !== false;
      const interior = this.autoCutaway;
      const wholeSite = active.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&(this.targets.filter(a=>a.kind==="building").length>1);
      this.wholeSite=wholeSite;

      const model = {
        ...active,
        showRoof: opts.roof_mode === "always" ? true : opts.roof_mode === "hidden" || interior ? false : active.showRoof,
        view: { studio_transparent: true, surroundings: false, ...opts, ...(this.hostPanel.canEdit?{view_only:true}:{}), studio_overview: true,
          thermal_label_distances:{badges:ui.thermalBadgeDistance,cards:ui.thermalCardDistance,pipes:ui.thermalPipeDistance},
          room_names:wholeSite?this.overrides?.[active.id]?.view?.room_names===true:opts.room_names!==false,
          markers: wholeSite&&opts.markers==null?"none":opts.markers??"important" },
      };
      const site = active.planId === "site";
      const plan = this.activePlan,
        level = this.levelForItem(item) ?? (this.card?._floorId && this.floors.find(f=>this.matchesLevel(f,this.card.currentFloor())));
      const title = site ? "Grundstück" : plan?.name || "Mein Zuhause";
      const building = site && plan?.planId && this.card?.hsPlan ? plan : null;
      const focused = item && (item.kind === "device" || item.kind === "heat");

      const places = this.targets.filter((t) => t.kind === "building" && t.planId && t.anchor);
      const levelPins=opts.thermal_mode!=="focus"&&ui.showFloorPins&&!this.card?._roomId&&!this.card?._floorId&&!focused&&!this.card?.roomsLocked
        ?this.targets.filter(a=>a.kind==="floor"&&a.anchor&&(!this.card?.hsPlan||a.planId===this.card.hsPlan)):[];
      this.anchors=wholeSite&&!focused?[...places,...levelPins]:levelPins;
      const pin = focused && !item.world && this.viewer?.floorMap.get(this.sceneFloor(item));
      if (pin) {
        const point = this.scenePoint(item);
        this.anchors = [{ ...item, anchor: { x: point.x, y: (item.y??0) + pin.floor.elevation + pin.ty + 0.35, z: point.z }, focus: true }];
      }
      const compact = ui.compactEffects || navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2;
      return html`<div class="shell ${inRoom ? "room-open" : ""}" data-header=${ui.headerMode}
        ?data-compact=${compact} style=${this.chromeStyle(ui)} tabindex="-1" @keydown=${this.key}>
        ${this.drawer ? html`<div class="scrim" @click=${() => (this.drawer = false)}></div>` : nothing}
        ${this.sidebar()}
        <main ?inert=${!!this.popup}>
          <div class="stage">
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${model}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map((a) => html`<button data-kind=${a.kind} class=${a.focus ? "pin selected" : a.kind==="floor" ? "pin floor-pin" : "pin"} @click=${() => this.go(a)}>${icon(a.focus ? "mark" : a.kind==="floor" ? "floor" : "building")}<span>${a.name}</span></button>`)}
            </div>
            <div class="info-layer">${renderInfoCards(html,nothing,this,this.infoItems)}</div>
            ${this.hostPanel.canEdit&&this.infoItems.some(p=>p.id===this.hostPanel._infoPlacement)?html`<div class="info-placement" @click=${this.placeInfo}><span>Position für Infokarte wählen</span></div>`:nothing}
          </div>
          <div class="hud">
            ${this.header(ui)}
            <div class="tools">
              <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${() => this.openSearch()}>
                ${icon("search")}
              </button>
              <div class="crumbs">${this.grip("crumbs")}
                <button @click=${this.home} title="Zur Gesamtansicht">${icon("home")}<span>${title}</span></button>
                ${building ? html`${icon("next")}<button @click=${() => this.go(building)}>${building.name}</button>` : nothing}
                ${level ? html`${icon("next")}<button @click=${() => this.go(level)}>${level.name}</button>` : nothing}
                ${item && !["building","floor"].includes(item.kind) ? html`${icon("next")}<button aria-current="location" @click=${()=>this.go(item)}>${item.name}</button>` : nothing}
              </div>
              ${this.toolbar(ui, model, true)}
            </div>
            <div class="rack">${this.toolbar(ui, model)}</div>
            ${this.notice ? html`<span class="notice" role="status">${this.notice}</span>` : nothing}
            ${
              focused
                ? html`<div class="focusDetail" role="status">
                    ${icon(item.kind)}
                    <div class="info"><b>${item.name}</b><small>${item.where}</small></div>
                    <span class="reading"
                      >${(item.refs?.length ? item.refs : [item.entity])
                        .map((id) => readable(this.hass, id))
                        .filter(Boolean)
                        .join(" · ")}</span
                    >${this.button("close", "Fokus schließen", () => (level ? this.go(level) : this.home()))}
                  </div>`
                : nothing
            }
          </div>
        </main>
        ${this.popup ? this.inspector() : nothing}
      </div>`;
    }

    static styles = [infoCardStyles(css),css`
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
      .building-switch { display:grid; grid-template-columns:18px minmax(0,1fr); align-items:center; gap:6px; margin:9px 2px 6px; color:var(--soft); font-size:12px; }
      .building-switch select { width:100%; padding:10px; border:1px solid var(--line); border-radius:11px;
        background:var(--hs-panel); color:var(--fg); font:inherit; font-size:14px; }
      .building-list { display:flex;flex-wrap:wrap;gap:5px;margin-top:10px }
      .building-list .result { flex:1 1 max-content;width:auto;min-width:calc(50% - 3px);max-width:100%;min-height:44px;margin:0;padding:5px;gap:4px;display:flex }
      .building-list[data-mode=overview] .result { flex-basis:100% }
      .building-list .result .info b { font-size:12px;white-space:normal;overflow-wrap:anywhere }
      .building-list .result .glyph{width:21px;height:24px;flex:none;background:transparent}
      .building-list .result .glyph svg,.building-switch svg{width:17px}
      .level-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; }
      .level-choice { min-width:0; min-height:42px; padding:5px; display:flex; gap:6px;
        justify-content:flex-start; text-align:left; border:1px solid var(--line); border-radius:11px;
        background:var(--hs-raised); font-size:12px; overflow-wrap:anywhere; }
      .level-choice svg { width:17px; flex:none; color:var(--soft); }
      .level-choice[aria-pressed=true],.result[aria-current=true] { background:var(--selected); border-color:var(--accent); }
      .room-list .result { min-height:44px; padding:6px 8px; margin-bottom:4px; background:transparent; }
      .room-list .glyph { width:28px; height:28px; }
      .room-list .info b { font-size:14px; font-weight:500; }
      .home-board{position:relative;margin-top:10px}
      .home-tile{position:absolute;padding:3px;container:tile / inline-size}
      @container tile (max-width:145px){
        .home-board .home-card[data-device] .info-cell{padding:3px;gap:4px}
        .home-board .home-card[data-device] ha-icon{--mdc-icon-size:18px}
        .home-board .home-card[data-device] .info-cell small{font-size:11px}
        .home-board .home-card[data-device] .info-cell b{font-size:12px}
      }
      .home-board .info-card[data-device] .info-cell small{white-space:normal;hyphens:auto;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
      @container tile (max-width:104px){
        .home-board .home-card[data-device] .info-cell:not([data-icon-pos=only]) ha-icon{display:none}
      }
      .home-tile[data-edit]{cursor:grab;touch-action:none;user-select:none}
      .home-tile[data-current]{outline:1px dashed var(--accent);outline-offset:-1px;border-radius:16px}
      .home-tile[data-edit] .home-card{pointer-events:none}
      .home-tile .info-handle{width:26px;height:26px;--info-accent:var(--accent)}
      .home-tile .home-card{width:100%;height:100%;box-shadow:0 2px 6px #0001}
      .home-board .info-cell{margin:0;max-height:none;justify-content:flex-start}
      .home-board .info-cell svg{flex:0 0 100%}
      .home-board .home-card:not([data-solar]) .info-cell svg{height:32px}
      .home-board .info-card[data-simple] .info-cell b{font-size:1.25em}
      .home-card[data-device] button.info-cell:hover{background:none}
      .home-board .home-card[data-device]:hover{border-color:var(--info-accent)}
      .home-board .info-cell[aria-pressed=true] ha-icon{color:var(--info-accent)}
      .home-board .info-cell[aria-pressed=false] ha-icon{color:inherit;opacity:.65}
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
      .context .weather .info-chevron{width:8px;height:8px;margin:0 4px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}
      .context .weather[aria-expanded=true] .info-chevron{transform:rotate(225deg)}
      .panel.weather{width:min(540px,calc(100% - 20px))}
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
        height: min(620px, 76cqh);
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
     `];
  }
  customElements.define("homestudio-overview", HomeOverview);
  customElements.define("homestudio-map", class extends HomeOverview {
    updated(changed){
      super.updated(changed);
      this.toggleAttribute("separate",this.pageData.widgets.some(w=>w.kind==="settings"))
    }
  });
  return icon;
}
