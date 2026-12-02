/** Zoom percent covers the actual reachable camera range (start to closest). */
export function roofRadiusRatio(radius:number, startRadius:number, minRadius:number):number {
  const span = Math.max(0.001,startRadius-minRadius);
  return (radius-minRadius)/span;
}

/** A floor without an own start view gets a slightly steeper view (55° from horizontal). */
export function floorCameraPhi(housePhi:number):number {
  return Math.min(Math.max(0.12,Number.isFinite(housePhi)?housePhi:0.85),35*Math.PI/180);
}

/** Detached roof geometry must never remain in a cutaway (including selected rooms in single-floor houses). */
export function roofDetailsVisible(house:boolean, roomSelected:boolean, hidden:boolean, cut:boolean, opacity:number):boolean {
  return house && !roomSelected && !hidden && !cut && opacity > 0.02;
}

/** Normalized remaining zoom distance (1 = start, 0 = closest). */
export function roofVisibility(radiusRatio:number,start=8,range=30):number {
  const at=Math.min(90,Math.max(0,Number.isFinite(start)?start:8));
  const width=Math.min(98-at,Math.min(50,Math.max(5,Number.isFinite(range)?range:30)));
  const zoom=(1-radiusRatio)*100;
  return Math.max(0,Math.min(1,1-(zoom-at)/width));
}
