// Interactive house overview and embedded map, migrated from the shipped HomeStudio bundle.
export function defineStudioOverview({ LitElement, html, css, nothing, indexBuilding, weatherEntity, weatherNames, hsHeatCatalog, hsPipeAt }) {
  if (customElements.get("homestudio-overview")) return;
  const paths = {
    home: "M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
    building: "M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",
    floor: "m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",
    room: "M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",
    device: "M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",
    heat: "M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",
    search: "M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",
    back: "m14 5-7 7 7 7",
    next: "m9 5 7 7-7 7",
    close: "m6 6 12 12M6 18 18 6",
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
      { on: "Ein", off: "Aus", unknown: "Unbekannt", unavailable: "Offline", open: "Offen", closed: "Zu" }[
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
      const count = (n) => (n === 1 ? "1 Raum" : n + " Räume");
      const first = floors.find((f) => f.elevation >= 0) ?? floors[0];
      items.push({
        ...base,
        kind: "building",
        name: planName,
        where: (floors.length === 1 ? "1 Etage" : floors.length + " Etagen") + " · " + count(rooms.length),
        anchor: center(first, entry.id === "main" ? null : entry.site),
      });
      for (const floor of floors) {
        const where = [planName, floor.name].filter(Boolean).join(" · "),
          floorId = floor.id;
        items.push({
          ...base,
          floorId,
          kind: "floor",
          name: floor.name || "Etage",
          where: planName + " · " + count(rooms.filter((r) => r.floorId === floorId).length),
        });
        if (card.roomsLocked) continue;
        const heat = { ...base, floorId, kind: "heat", where };
        const ports = new Map(
          hsHeatCatalog({ floors: [floor] }, []).ports.map((p) => [
            p.ref.tank + ":" + p.ref.port,
            { ...p.point, y: p.localHeight },
          ]),
        );
        for (const tank of floor.thermal?.tanks ?? []) {
          items.push({
            ...heat,
            name: tank.name || "Speicher",
            x: tank.x,
            z: tank.z,
            y: (tank.y ?? 0) + (tank.height ?? 1.6) / 2,
            entity: tank.top || tank.middle || tank.bottom,
            refs: [tank.top, tank.middle, tank.bottom].filter(Boolean),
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
      for (const a of children) items.push({ ...base, ...a, where: [planName, a.where].filter(Boolean).join(" · ") });
    }
    if (site)
      for (const pipe of watch.site(data)?.siteThermalPipes ?? [])
        items.push(...heatItems(pipe, pipe.points, { kind: "heat", where: "Grundstück", world: true, planId: null }));
    return items;
  }
  const groups = { building: "Gebäude", room: "Räume", device: "Geräte", heat: "Wärme" };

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
      popup: { state: true },
      drawer: { state: true },
      selection: { state: true },
      targets: { state: true },
      notice: { state: true },
    };
    constructor() {
      super();
      this.query = "";
      this.group = "building";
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
      clearTimeout(this.resizeTimer);
      this.viewer = null;
      this.modelKey = null;
    }
    willUpdate(changed) {
      if (changed.has("pageData")) {
        const key = JSON.stringify([
          this.pageData.id,
          this.widget.id,
          this.widget.planId,
          this.widget.floorId,
          this.widget.roomIds,
        ]);
        if (this.pageKey !== key) {
          this.pageKey = key;
          this.release();
          this.query = "";
          this.popup = "";
          this.drawer = false;
          this.selection = null;
          this.targets = [];
          this.group = "building";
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
                a.name === this.selection.name &&
                a.entity === this.selection.entity,
            ) ?? null;
        if (card.hsPlan && !this.targets.some((i) => i.planId === card.hsPlan)) {
          card.returnHome();
          return;
        }
      }
      const scope = [card.hsPlan, card.currentFloor(), card._roomId].join("|");
      if (scope !== this.scope) {
        this.scope = scope;
        if (
          this.selection &&
          ((card._roomId && card._roomId !== this.sceneRoom(this.selection)) ||
            (this.selection.floorId && this.sceneFloor(this.selection) !== card.currentFloor()) ||
            (this.selection.kind === "room" && this.sceneRoom(this.selection) !== card._roomId))
        )
          this.selection = null;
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
      let oldRatio=0;
      this.frameObserver=new ResizeObserver(([entry])=>{
        const {width,height}=entry.contentRect;
        if(!width||!height)return;
        const ratio=width/height;
        if(oldRatio&&Math.abs(ratio/oldRatio-1)>.18){
          clearTimeout(this.resizeTimer);
          this.resizeTimer=setTimeout(()=>{
            if(this.viewer===v&&!this.selection&&!this.card?._roomId&&!this.card?._floorId&&!this.card?._config?.start_view)v.fit(0,true);
          },160)
        }
        oldRatio=ratio
      });
      this.frameObserver.observe(this.renderRoot.querySelector(".stage"));
      if (!this.selection && this.card.isSite && !this.card._config.start_view) v.fit(0, true);
      v.placeGround();
      v.invalidate();
      this.requestUpdate();
    };
    get autoCutaway(){return !!(this.roofAuto&&this.selection&&this.selection.kind!=="building"&&!this.selection.world)}
    updated() {
      if(this.hasAttribute("embedded")&&this.lastCutaway!==this.autoCutaway){this.lastCutaway=this.autoCutaway;this.hostPanel.requestUpdate()}
      this.project();
    }
    project = () => {
      const v = this.viewer,
        layer = this.renderRoot.querySelector(".pins");
      if (!v || !layer || !this.anchors?.length) return;
      const width = layer.clientWidth,
        height = layer.clientHeight,
        placed = [];
      const vector = v.controls.view.target.clone();
      for (const [index, button] of Array.from(layer.children).entries()) {
        const a = this.anchors[index]?.anchor;
        if (!a) {
          button.hidden = true;
          continue;
        }
        const p = vector.set(a.x, a.y, a.z).project(v.camera),
          x = ((p.x + 1) * width) / 2,
          y = ((1 - p.y) * height) / 2;
        const w = button.offsetWidth || Number(button.dataset.width) || 112;
        const hide =
          p.z > 1 ||
          p.z < -1 ||
          x < w / 2 ||
          x > width - w / 2 ||
          y < (height < 330 ? 95 : 120) ||
          y > height - 75 ||
          placed.some((b) => Math.abs(x - b.x) < (w + b.w) / 2 + 8 && Math.abs(y - b.y) < 48);
        if (!button.hidden && button.dataset.width !== String(w)) button.dataset.width = String(w);
        if (button.hidden !== hide) button.hidden = hide;
        if (!hide) {
          placed.push({ x, y, w });
          const pos = "translate(" + Math.round(x) + "px," + Math.round(y) + "px) translate(-50%,-100%)";
          if (button.style.transform !== pos) button.style.transform = pos;
        }
      }
    };
    reset = () => {
      this.seq++;
      this.selection = null;
      this.group = "building";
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
      const room = source?.rooms[0];
      const id = item.planId + ":" + item.floorId;
      // composeSite merges floors at the same level, prefixing their rooms.
      const floors = this.card.hsShownPlan()?.floors ?? [];
      return floors.find(f => f.id === id || room && f.rooms.some(r => r.id === item.planId + ":" + room.id))?.id ?? id;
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
      for(const fv of viewer.floors) for(const r of fv.floor.rooms) if(belongs(r.id)) for(const [x,z] of r.points) {
        x0=Math.min(x0,x); z0=Math.min(z0,z); x1=Math.max(x1,x); z1=Math.max(z1,z);
        y0=Math.min(y0,fv.floor.elevation+fv.ty); y1=Math.max(y1,fv.floor.elevation+fv.ty+fv.floor.height);
      }
      if(!Number.isFinite(x0)) return viewer.fit(650,true);
      target.set((x0+x1)/2,y0+(y1-y0)*.45,(z0+z1)/2);
      size.set(x1-x0,y1-y0,z1-z0);
      viewer.controls.flyTo({target,radius:Math.max(4,viewer.distanceFor(size)*1.12)},650,true);
      viewer.invalidate();
    }
    async go(item) {
      if (!item || !this.card) return;
      const card = this.card,
        ticket = ++this.seq;
      this.roofAuto = true;
      this.selection = item;
      this.popup = "";
      this.drawer = false;
      this.query = "";
      this.notice = "";
      this.group = item.kind === "building" || item.kind === "floor" ? "room" : item.kind;
      const list = this.renderRoot.querySelector(".results");
      if (list) list.scrollTop = 0;
      if (item.kind === "heat" && this.effective.view?.thermal_mode === "off")
        this.change({ view: { thermal_mode: "normal" } });
      card.touch();
      card.hsPlan = item.planId ?? null;
      const floorId = this.sceneFloor(item), roomId = this.sceneRoom(item), point = this.scenePoint(item);
      card._floorId = floorId ?? card._config.floor ?? null;
      card._roomId = item.kind === "room" ? roomId : null;
      card.roomApplied = true;
      card.requestUpdate();
      await this.hostPanel.updateComplete;
      await this.updateComplete;
      await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete;
      await card.updateComplete;
      const view = card.view3d();
      await view?.updateComplete;
      for (let i = 0; i < 65 && this.isConnected && this.seq === ticket; i++) {
        const viewer = view?.viewer;
        if (viewer && (!floorId || viewer.floorMap.has(floorId))) {
          if (item.world) {
            const target = viewer.controls.view.target.clone().set(item.x, item.y, item.z);
            viewer.controls.flyTo({ target, radius: 10, phi: 0.58 }, 650);
            viewer.invalidate();
          } else if (item.kind === "device" || item.kind === "heat") {
            viewer.focus(floorId, point.x, point.z, item.y ?? 0, item.entity || null, {
              radius: item.kind === "heat" ? 5 : 4.4,
              phi: 0.68,
            });
          } else if (item.kind === "room") {
            const room = viewer.floorMap.get(floorId)?.floor.rooms.find((r) => r.id === roomId);
            const span = room ? Math.max(...room.points.map(([x, z]) => Math.hypot(x - point.x, z - point.z))) : 3;
            viewer.focus(floorId, point.x, point.z, 0.35, null, { radius: Math.max(4.6, span * 2.1), phi: 0.4 });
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

    button(id, label, fn, active = null, show = false) {
      return html`<button
        class=${show ? "named" : "tool"}
        aria-label=${label}
        title=${label}
        aria-pressed=${active === null ? nothing : String(active)}
        @click=${fn}
      >
        ${icon(id)}${show ? html`<span>${label}</span>` : nothing}
      </button>`;
    }
    weather() {
      const widget = this.pageData.widgets.find((w) => w.kind === "weather");
      if (!widget) return nothing;
      const state = this.hass?.states?.[widget.entityId || weatherEntity(this.hass)];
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
        ><span>${weatherNames[condition]?.[1] ?? "Wetter"}</span>
      </button>`;
    }
    toggle(kind) {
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
                groups[a.kind],
              ].join(" "),
            );
            return words.every((w) => text.includes(w));
          })
          .sort((a, b) => Number(clean(b.name).startsWith(words[0])) - Number(clean(a.name).startsWith(words[0])));
      }
      if (this.group === "building") return this.targets.filter((i) => i.kind === "building");
      const level = this.card?.currentFloor();
      if (level && this.floors.length > 1 && this.group === "room")
        return scope.filter((i) => i.kind === this.group && this.sceneFloor(i) === level);
      return scope.filter((i) => i.kind === this.group);
    }
    row(item) {
      const value = readable(this.hass, item.entity),
        on = this.selection === item;
      return html`<button
        class="result"
        data-kind=${item.kind}
        aria-current=${on ? "true" : nothing}
        @click=${() => this.go(item)}
      >
        <span class="glyph">${icon(item.kind)}</span
        ><span class="info"><b>${item.name}</b><small>${item.where}</small></span>
        ${value ? html`<span class="value">${value}</span>` : icon("next")}
      </button>`;
    }
    get activePlan() {
      return this.targets.find((a) => a.kind === "building" && a.planId === (this.card?.hsPlan ?? null));
    }
    get floors() {
      return this.targets.filter((a) => a.kind === "floor" && a.planId === (this.card?.hsPlan ?? null));
    }
    selectGroup(group) {
      this.query = "";
      this.group = group;
      const list = this.renderRoot.querySelector(".results");
      if (list) list.scrollTop = 0;
    }
    sidebar() {
      const results = this.filters(),
        search = !!this.query.trim(),
        floors = this.floors;
      const buildings = this.targets.filter((i) => i.kind === "building");
      const level = floors.find((f) => this.sceneFloor(f) === this.card?.currentFloor());
      const allRooms = this.targets.filter((i) => i.kind === "room");
      const choices = Object.keys(groups).filter(
        (k) => k === "building" || k === "room" || this.targets.some((i) => i.kind === k),
      );
      const summary = this.targets.filter((i) => i.kind === "heat" && readable(this.hass, i.entity));
      const recent = this.targets.filter((i) => i.kind === "device" && this.hass?.states?.[i.entity]?.state === "on");
      const quick = summary.length ? summary : recent;
      const heading = search
        ? "Treffer"
        : this.group === "building"
          ? "Gebäude"
          : (this.activePlan?.name ?? "Alle Gebäude");
      return html`<aside class=${this.drawer ? "open" : ""} aria-label="Ziele">
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close", "Suche schließen", () => (this.drawer = false))}
        </div>
        <label class="search"
          >${icon("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Raum, Gerät oder Speicher"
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
          ${!search && this.group === "room" && floors.length > 1 ? html`<div class="floors">${floors.map((f) => html`<button aria-pressed=${level === f} @click=${() => (level === f ? this.go(this.activePlan) : this.go(f))}>${icon("floor")}${f.name}</button>`)}</div>` : nothing}
          <h3 aria-live="polite">${heading} <span>${results.length}</span></h3>
          ${results.length ? results.map((i) => this.row(i)) : html`<p>${this.card?.data?.error || (!this.card?.data?.building ? "Plan wird geladen …" : search ? "Kein Treffer. Versuche einen Raum- oder Gerätenamen." : "Keine passenden Objekte in dieser Ansicht.")}</p>`}
          ${
            !search && this.group === "building" && buildings.length === 1 && floors.length > 1
              ? html`<h3>Etagen</h3>
                  ${floors.map((f) => this.row(f))}`
              : nothing
          }
          ${
            !search && this.group === "building" && quick.length
              ? html`<h3>
                    ${summary.length ? "Wärme" : "Gerade aktiv"}
                    <button @click=${() => this.selectGroup(summary.length ? "heat" : "device")}>Alle anzeigen</button>
                  </h3>
                  ${quick.slice(0, 3).map((a) => this.row(a))}`
              : nothing
          }
          ${
            !search && this.group === "building" && !quick.length && allRooms.length
              ? html`<h3>Räume <button @click=${() => this.selectGroup("room")}>Alle anzeigen</button></h3>
                  ${allRooms.slice(0, 3).map((a) => this.row(a))}`
              : nothing
          }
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
        <section class=${"panel " + this.popup} role="dialog" aria-label=${settings ? "Ansicht" : "Wettervorhersage"}>
          <div class="panelHead">
            <strong>${settings ? "Ansicht" : "Wettervorhersage"}</strong>${this.button("close", "Schließen", close)}
          </div>
          ${
            settings
              ? html`<div class="prefs">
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
      if (matchMedia("(pointer:coarse)").matches) return;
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
    render() {
      const active = this.effective,
        opts = active.view ?? {},
        item = this.selection;
      const inRoom = this.card?._roomId && opts.room_panel !== false;
      const interior = this.autoCutaway;
      const wholeSite = active.planId==="site"&&!this.card?.hsPlan&&!this.card?._floorId&&!this.card?._roomId&&!this.card?.roomsLocked&&(this.targets.filter(a=>a.kind==="building").length>1);

      const model = {
        ...active,
        showRoof: interior ? false : active.showRoof,
        view: { studio_transparent: true, surroundings: false, ...opts, ...(this.hostPanel.canEdit?{view_only:true}:{}), studio_overview: true,
          room_names:wholeSite?this.overrides?.[active.id]?.view?.room_names===true:opts.room_names!==false,
          markers: wholeSite&&opts.markers==null?"none":opts.markers??"important" },
      };
      const time = new Date(this.tick),
        clock = this.pageData.widgets.some((w) => w.kind === "clock"),
        site = active.planId === "site";
      const plan = this.activePlan,
        level = this.floors.find((f) => this.sceneFloor(f) === this.card?.currentFloor());
      const title = site ? "Grundstück" : plan?.name || "Mein Zuhause";
      const building = site && plan?.planId ? plan : null;
      const focused = item && (item.kind === "device" || item.kind === "heat");
      const heat = opts.thermal_mode === "focus";
      const places = this.targets.filter((t) => t.kind === "building" && t.planId && t.anchor);
      this.anchors =
        site && !this.card?._roomId && !this.card?._floorId && !focused && places.length > 1 ? places : [];
      const pin = focused && !item.world && this.viewer?.floorMap.get(this.sceneFloor(item));
      if (pin) {
        const point = this.scenePoint(item);
        this.anchors = [{ ...item, anchor: { x: point.x, y: (item.y??0) + pin.floor.elevation + pin.ty + 0.35, z: point.z }, focus: true }];
      }
      const queryLabel = this.query.trim() || "Raum oder Gerät suchen";
      return html`<div class="shell ${inRoom?"room-open":""}" tabindex="-1" @keydown=${this.key}>
        <header>
          <div class="identity">
            <span class="logo">${icon("home")}</span>
            <div><small>HomeStudio</small><strong>${this.pageData.title || "Übersicht"}</strong></div>
          </div>
          <div class="context">
            ${this.weather()}
            ${clock ? html`<div class="clock"><b>${time.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</b><span>${time.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short" })}</span></div>` : nothing}
            ${this.hostPanel.setKiosk ? this.button(this.kiosk ? "shrink" : "expand", this.kiosk ? "Kiosk beenden" : "Kioskmodus", () => this.hostPanel.setKiosk(!this.kiosk)) : nothing}
          </div>
        </header>
        <button class="mobileSearch" aria-label="Raum oder Gerät suchen" @click=${() => this.openSearch()}>
          ${icon("search")}<span>${queryLabel}</span>${icon("menu")}
        </button>
        ${this.drawer ? html`<div class="scrim" @click=${() => (this.drawer = false)}></div>` : nothing}
        ${this.sidebar()}
        <main>
          <div class="stage">
            <div class="crumbs" ?hidden=${!!inRoom}>
              <button @click=${this.home} title="Zur Gesamtansicht">${icon("home")}${title}</button>
              ${building ? html`${icon("next")}<button @click=${() => this.go(building)}>${building.name}</button>` : nothing}
              ${level && this.floors.length > 1 ? html`${icon("next")}<button @click=${() => this.go(level)}>${level.name}</button>` : nothing}
            </div>
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${model}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map((a) => html`<button class=${a.focus || building?.planId === a.planId ? "pin selected" : "pin"} @click=${() => this.go(a)}>${icon(a.focus ? "mark" : "building")}<span>${a.name}</span></button>`)}
            </div>
            <div class="camera" ?hidden=${!!inRoom}>
              ${this.button("plus", "Vergrößern", () => this.camera("plus"))}${this.button("minus", "Verkleinern", () => this.camera("minus"))}
              ${this.button("top", "Draufsicht wechseln", () => this.camera("top"))}${this.button("fit", "Ansicht einpassen", () => this.camera("fit"))}
            </div>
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
          <footer>
            ${this.button("reset", "Übersicht", this.home, null, true)}
            <div class="dock">
              ${this.button(
                "roof",
                "Dach",
                () => {
                  this.roofAuto = false;
                  this.change({ showRoof: model.showRoof === false });
                },
                model.showRoof !== false,
                true,
              )}
              ${this.button("furniture", "Möbel", () => this.change({ showFurniture: active.showFurniture === false }), active.showFurniture !== false, true)}
              ${this.button("heat", "Wärme", () => this.change({ view: { thermal_mode: heat ? "normal" : "focus" } }), heat, true)}
            </div>
            ${this.button("settings", "Ansicht", () => this.toggle("settings"), this.popup === "settings", true)}
          </footer>
        </main>
        ${this.popup ? this.inspector() : nothing}
      </div>`;
    }

    static styles = css`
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
    `;
  }
  customElements.define("homestudio-overview", HomeOverview);
  customElements.define("homestudio-map", class extends HomeOverview {
    updated(){
      super.updated();
      this.toggleAttribute("separate",this.pageData.widgets.some(w=>w.kind==="settings"))
    }
  });
  return icon;
}
