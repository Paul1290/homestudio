/** Card-local settings. Distances are metres, duration is the time for a full stroke in ms. */
export interface RoofAnimation {
  roof_mode?: "auto" | "always" | "hidden" | "manual";
  roof_fade_start?: number;
  roof_fade_range?: number;
  roof_duration?: number;
  roof_lift?: number;
  roof_fade_only?: boolean;
  roof_animation?: boolean;
}

function limit(value: number | undefined, fallback: number, max: number): number {
  return Number.isFinite(value) ? Math.min(max, Math.max(0, value!)) : fallback;
}

/** 0 at the saved (or fitted) house view, 100 at the camera's closest stop. */
export function zoomPercent(radius: number, start: number, min: number): number {
  return limit(100 * (start - radius) / Math.max(.001, start - min), 0, 100);
}

export function zoomOpacity(zoom: number, options: RoofAnimation): number {
  const start = limit(options.roof_fade_start, 25, 95);
  if (options.roof_animation === false) return zoom <= start ? 1 : 0;
  const range = Math.max(1, limit(options.roof_fade_range, 30, 100 - start));
  return limit(1 - (zoom - start) / range, 1, 1);
}

/** Keep speed independent of frame rate. Reversing midway continues from the current position. */
export function roofStep(value: number, target: number, dt: number, options: RoofAnimation): number {
  const duration = limit(options.roof_duration, 600, 3000);
  if (!duration || options.roof_animation === false) return target;
  const distance = dt / duration;
  return Math.min(value + distance, Math.max(value - distance, target));
}

export function liftDistance(options: RoofAnimation): number {
  return options.roof_fade_only || options.roof_animation === false ? 0 : limit(options.roof_lift, 2.2, 6);
}
