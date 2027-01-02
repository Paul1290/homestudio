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

export function overlapsBar(bars,x,y,w,h) {
  return bars.some(b=>x+w/2>b.left-4 && x-w/2<b.right+4 && y>b.top-5 && y-h<b.bottom+5);
}

// Keep each chip close to its physical level. Opposite side is preferable
// to moving a label several storeys away from the floor it identifies.
export function positionFloorLabels(labels,width,top,bottom,bars=[]) {
  const placed=[];
  const intersects=(a,b)=>a.x-a.width/2 < b.x+b.width/2+5 && a.x+a.width/2 > b.x-b.width/2-5
    && a.y-a.h < b.y+5 && a.y > b.y-b.h-5;
  for(const l of labels.slice().sort((a,b)=>a.y-b.y)){
    const h=l.height||28,w=l.width||100;
    const preferred=width-l.right>=l.left?"right":"left";
    const sides=[preferred,preferred==="left"?"right":"left"];
    let found;
    for(const shift of [0,-12,12,-24,24,-36,36]){
      for(const side of sides){
        const x=Math.min(width-w/2-8,Math.max(w/2+8,side==="right"?l.right+w/2+10:l.left-w/2-10));
        const y=Math.min(bottom,Math.max(top+h,l.y+h/2+shift));
        const box={...l,x,y,h,width:w,side};
        if(overlapsBar(bars,x,y,w,h))continue;
        if(!placed.some(p=>intersects(box,p))){found=box;break;}
      }
      if(found)break;
    }
    if(found)placed.push(found);
  }
  return placed;
}
