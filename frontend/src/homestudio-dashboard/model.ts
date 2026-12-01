/** Independent HomeStudio dashboard model; coordinates are percentages of the canvas. */
export type DeviceLayout = "desktop" | "tablet" | "phone";
export type DisplayLayout = DeviceLayout | "auto";
export function displayDevice(preference: DisplayLayout | undefined, measured: DeviceLayout, override: string | null): DeviceLayout {
  if (override === "desktop" || override === "tablet" || override === "phone") return override;
  return preference === "auto" ? measured : preference ?? "tablet";
}
export type WidgetKind = "building" | "sidebar" | "sensor" | "clock" | "weather" | "chart" | "text" | "navigation" | "ha-card";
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
