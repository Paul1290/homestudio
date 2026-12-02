/** Independent HomeStudio dashboard model; coordinates are percentages of the canvas. */
export type DeviceLayout = "desktop" | "tablet" | "phone";
export type DisplayLayout = DeviceLayout | "auto";
export function displayDevice(preference: DisplayLayout | undefined, measured: DeviceLayout, override: string | null): DeviceLayout {
  if (override === "desktop" || override === "tablet" || override === "phone") return override;
  return preference === "auto" ? measured : preference ?? "tablet";
}
export type WidgetKind = "building" | "sidebar" | "sensor" | "clock" | "weather" | "chart" | "text" | "navigation" | "ha-card" | "entities" | "gauge" | "settings";
export interface Bounds { x: number; y: number; width: number; height: number }
export interface BuildingView {
  buildingIds: string[];
  floorIds: string[];
  roomIds: string[];
  camera: "perspective" | "top" | "isometric";
  showRoof: boolean;
  showWalls: boolean;
  showFurniture: boolean;
}
export interface ViewOptions {
  theme?: string; zoom_style?: string; quality?: "auto"|"low"|"high"; markers?: "none"|"important"|"all"|"room";
  walls?: "auto"|"cut"; floor_stack?: "dim"|"stacked"|"single"; heatmap?: "none"|"temperature"|"humidity"|"co2"|"values";
  explode?: boolean; surroundings?: boolean; room_names?: boolean; floor_thumbs?: boolean; controls?: boolean;
  thermal_mode?: "normal"|"focus"|"off";
  room_panel?: boolean; roof_fade?: boolean; roof_fade_start?: number; roof_fade_range?: number; angle_lock?: boolean; view_only?: boolean; energy?: boolean; flows?: boolean;
  weather?: boolean; weather_entity?: string; accent?: string; walk?: boolean; marker_names?: boolean;
}
export interface WidgetStyle { background?: string; color?: string; radius?: number; fontScale?: number; opacity?: number; }
export function gaugePercent(value: number, min: number, max: number): number {
  return Number.isFinite(value) && max > min ? Math.max(0, Math.min(100, (value-min)/(max-min)*100)) : 0;
}
export function parseCardConfig(raw:string):Record<string,unknown> {
  const c:unknown=JSON.parse(raw);
  if (!c || typeof c!=="object" || Array.isArray(c) || typeof (c as Record<string,unknown>).type!=="string" || !(c as Record<string,unknown>).type) throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");
  if (/dashboard-card|dashboard-panel/.test(String((c as Record<string,unknown>).type))) throw new Error("Dashboard kann sich nicht selbst enthalten.");
  return c as Record<string,unknown>;
}
export interface Widget {
  id: string;
  kind: WidgetKind;
  title: string;
  bounds: Bounds;
  responsive?: Partial<Record<DeviceLayout, Bounds>>;
  entityId?: string;
  text?: string;
  targetPageId?: string;
  planId?: string;
  floorId?: string;
  roomIds?: string[];
  showRoof?: boolean;
  showFurniture?: boolean;
  building?: BuildingView;
  children?: Widget[];
  cardConfig?: Record<string, unknown>;
  transparent?: boolean;
  view?: ViewOptions;
  appearance?: WidgetStyle;
  entities?: string[];
  targetWidgetId?: string;
  min?: number; max?: number;
  icon?: string;
  showTitle?: boolean;
}
export interface DashboardPage { id: string; title: string; widgets: Widget[] }
export interface DashboardStudio { version: 1; pages: DashboardPage[]; startPageId: string; background?: string; displayLayout?: DisplayLayout }
export function boundsFor(widget: Widget, device: DeviceLayout): Bounds {
  return widget.responsive?.[device] ?? widget.bounds;
}
export function emptyDashboard(): DashboardStudio {
  return {version: 1, startPageId: "home", pages: [{id: "home", title: "Übersicht", widgets: []}], background: "#101827", displayLayout: "tablet"};
}
export function clampBounds(b: Bounds): Bounds {
  const width = Math.min(100, Math.max(1, b.width));
  const height = Math.min(100, Math.max(1, b.height));
  return {width, height, x: Math.max(0, Math.min(100-width,b.x)), y: Math.max(0, Math.min(100-height,b.y))};
}
