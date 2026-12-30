// Shared, pure layout rules for the future editor and runtime dashboard.
// Coordinates are percentages of the same canvas in both views.
export type DashboardProfile = "desktop" | "tablet" | "phone";
export type DashboardBounds = { x: number; y: number; width: number; height: number };
export type DashboardPosition = "top" | "bottom" | "left" | "right";
export type DashboardAction =
  | { kind: "page"; pageId: string }
  | { kind: "more-info"; entityId: string }
  | { kind: "navigate"; path: string }
  | { kind: "toggle"; entityId: string }
  | { kind: "scene"; entityId: string };
export type NavigationItem = { id: string; title: string; icon?: string; action: DashboardAction };
export type DashboardNavigation = { position: DashboardPosition; items: NavigationItem[] };
export type WidgetLayout = { bounds: DashboardBounds; responsive?: Partial<Record<DashboardProfile, DashboardBounds>> };

const finite = (value: number, fallback: number): number => Number.isFinite(value) ? value : fallback;
const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value));
const round = (value: number): number => Math.round(value * 10000) / 10000;

export function effectiveBounds(widget: WidgetLayout, profile: DashboardProfile): DashboardBounds {
  return { ...(widget.responsive?.[profile] ?? widget.bounds) };
}

// Free movement is step=0. Snap points use a percentage grid and cannot push a widget off screen.
function snap(value: number, step: number): number {
  return Number.isFinite(step) && step > 0 ? Math.round(value / step) * step : value;
}

export function normaliseBounds(bounds: DashboardBounds, step = 0): DashboardBounds {
  const width = round(clamp(snap(finite(bounds.width, 10), step), 1, 100));
  const height = round(clamp(snap(finite(bounds.height, 10), step), 1, 100));
  return {
    x: round(clamp(snap(finite(bounds.x, 0), step), 0, 100 - width)),
    y: round(clamp(snap(finite(bounds.y, 0), step), 0, 100 - height)),
    width, height,
  };
}

export function moveBounds(bounds: DashboardBounds, dx: number, dy: number, step = 0): DashboardBounds {
  const b = normaliseBounds(bounds);
  return { ...b, x: round(clamp(snap(b.x + finite(dx, 0), step), 0, 100 - b.width)),
    y: round(clamp(snap(b.y + finite(dy, 0), step), 0, 100 - b.height)) };
}

// Resize at the lower right; the widget's upper-left anchor must not jump.
export function resizeBounds(bounds: DashboardBounds, dw: number, dh: number, step = 0): DashboardBounds {
  const b = normaliseBounds(bounds);
  return { ...b, width: round(clamp(snap(b.width + finite(dw, 0), step), 1, 100 - b.x)),
    height: round(clamp(snap(b.height + finite(dh, 0), step), 1, 100 - b.y)) };
}

export function withProfileBounds<T extends WidgetLayout>(widget: T, profile: DashboardProfile | "base", bounds: DashboardBounds): T {
  const next = normaliseBounds(bounds);
  if (profile === "base") return { ...widget, bounds: next };
  return { ...widget, responsive: { ...widget.responsive, [profile]: next } };
}

export function isDashboardAction(action: unknown, pageIds: ReadonlySet<string>): action is DashboardAction {
  if (!action || typeof action !== "object" || !("kind" in action)) return false;
  if (action.kind === "page") return "pageId" in action && typeof action.pageId === "string" && pageIds.has(action.pageId);
  if (action.kind === "more-info" || action.kind === "toggle" || action.kind === "scene") {
    if (!("entityId" in action) || typeof action.entityId !== "string" || action.entityId.length > 255 ||
      /\s/.test(action.entityId) || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(action.entityId)) return false;
    if (action.kind === "toggle") return /^(?:light|switch|fan|input_boolean)\./.test(action.entityId);
    if (action.kind === "scene") return action.entityId.startsWith("scene.");
    return true;
  }
  if (action.kind === "navigate") return "path" in action && typeof action.path === "string" && action.path.length <= 512 && action.path.startsWith("/") && !action.path.startsWith("//") && !/[\\\x00-\x20]/.test(action.path);
  return false;
}

/** Missing presentation is the legacy automatic overview; explicit choices are stable across devices. */
export type DashboardPresentation = "auto" | "free" | "overview";
export type DashboardPageLayout = { id: string; title: string; presentation?: DashboardPresentation; widgets: { kind: string }[] };

export function dashboardPresentation(
  page: DashboardPageLayout,
  options: { embedded?: boolean; session?: "free" | "overview" } = {},
): "free" | "overview" {
  if (page.widgets.filter(widget => widget.kind === "building").length !== 1) return "free";
  if (options.session) return options.session;
  if (page.presentation === "free" || page.presentation === "overview") return page.presentation;
  const plain = page.widgets.every(widget => ["building", "clock", "weather", "settings"].includes(widget.kind)) &&
    new Set(page.widgets.map(widget => widget.kind)).size === page.widgets.length;
  return plain && !options.embedded ? "overview" : "free";
}

export function dashboardNavigation(layout: {
  pages: { id: string; title: string }[];
  navigation?: DashboardNavigation;
}): DashboardNavigation {
  if (layout.navigation) return layout.navigation;
  return {
    position: "bottom",
    items: layout.pages.length > 1 ? layout.pages.map(page => ({
      id: page.id, title: page.title, action: { kind: "page", pageId: page.id },
    })) : [],
  };
}
