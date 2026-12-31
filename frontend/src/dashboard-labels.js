// Distances are measured to the building envelope rather than to an arbitrary
// room centre. Both rotated plots and vertically offset/exploded floors work.
export function floorDistance(a, camera, y) {
  const dx=camera.x-a.x,dz=camera.z-a.z,c=Math.cos(a.angle),s=Math.sin(a.angle);
  const x=Math.max(0,Math.abs(dx*c+dz*s)-a.halfX);
  const z=Math.max(0,Math.abs(dz*c-dx*s)-a.halfZ);
  const h=Math.max(0,y-camera.y,camera.y-y-a.height);
  return Math.hypot(x,z,h);
}

// Projected floor labels keep their vertical order even where several floors
// almost coincide in screen space. Pack inside the visible canvas.
export function packFloorLabels(labels, top, bottom, gap=5) {
  const size=list=>list.reduce((sum,label)=>sum+label.h,0)+Math.max(0,list.length-1)*gap;
  const chosen=labels.slice().sort((a,b)=>(a.distance??0)-(b.distance??0));
  // Short landscape displays may only have room for some floors. Keep the
  // nearest levels rather than hiding the entire group at once.
  while(chosen.length&&size(chosen)>bottom-top)chosen.pop();
  const ordered=chosen.sort((a,b)=>a.y-b.y);
  let end=top;
  for(const label of ordered){
    label.y=Math.max(label.y,end+label.h);
    end=label.y+gap;
  }
  if(end-gap>bottom){
    end=bottom;
    for(const label of ordered.slice().reverse()){
      label.y=Math.min(label.y,end);
      end=label.y-label.h-gap;
    }
  }
  return ordered;
}
