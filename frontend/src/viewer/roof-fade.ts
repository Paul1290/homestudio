/** Zoom percent is the fractional reduction from the fitted house radius. */
export function roofVisibility(radiusRatio:number,start=8,range=30):number {
  const at=Math.min(90,Math.max(0,Number.isFinite(start)?start:8));
  const width=Math.min(98-at,Math.min(50,Math.max(5,Number.isFinite(range)?range:30)));
  const zoom=(1-radiusRatio)*100;
  return Math.max(0,Math.min(1,1-(zoom-at)/width));
}
