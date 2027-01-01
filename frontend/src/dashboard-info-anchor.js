// Positions use composed scene coordinates. Roof anchors keep the exact roof
// part's rest-relative position; floors keep their original world Y minus glide.
export function roofPickMeshes(v){
  if(!v.roof?.group.visible)return [];
  return v.roof.parts.flatMap(p=>p.group.children.filter(m=>m.isMesh&&
    (m.material===v.roof.solid||m.material===v.roof.glass||m.material===v.roof.live)));
}
function roofPart(v,pin){
  return v.roof?.parts.find(p=>pin.roofKey?p.faces.includes(pin.roofKey):p.floorId===pin.floor);
}
const legacyCache=new WeakMap();
function legacyRoof(v,pin){
  if(!v.roof||pin.floor||!v.rayAt)return null;
  let cache=legacyCache.get(v);
  if(!cache||cache.roof!==v.roof){cache={roof:v.roof,pins:new Map()};legacyCache.set(v,cache);}
  const key=[pin.id,pin.x,pin.y,pin.z].join("|");
  if(cache.pins.has(key))return cache.pins.get(key);
  const ray=v.rayAt(0,0);
  let best=null,error=.85;
  for(const part of v.roof.parts){
    const mesh=part.group.children.find(m=>m.isMesh&&m.material===v.roof.solid);
    if(!mesh)continue;
    part.group.updateWorldMatrix(true,true);
    const offset=part.group.position.y-part.rest;
    ray.ray.origin.set(pin.x,pin.y+offset+100,pin.z);ray.ray.direction.set(0,-1,0);
    for(const hit of ray.intersectObject(mesh,false)){
      const diff=Math.abs(hit.point.y-offset+.65-pin.y);
      if(diff<error){best=part;error=diff;}
    }
  }
  if(cache.pins.size>=96)cache.pins.clear();
  cache.pins.set(key,best);return best;
}
export function infoAnchor(v,pin){
  const part=pin.attachment==="roof"?roofPart(v,pin):pin.attachment==="auto"?legacyRoof(v,pin):null;
  if(part||pin.attachment==="roof"){
    const heat=v.thermalMode==="focus"&&!!(pin.solar||pin.collector);
    const supported=heat&&part&&(v.floorId==null||v.floorId===part.floorId||v.floorGroup?.has(part.floorId));
    const visible=!!part&&!!(v.roof?.group.visible||supported)&&part.group.visible!==false;
    return {visible,y:pin.y+(part?part.group.position.y-part.rest:0),roof:true,fade:visible?(heat?1:Math.min(1,v.roofShown?.()??1)):0};
  }
  const fv=pin.floor?v.floorMap.get(pin.floor):null;
  return {visible:!pin.floor||!!fv?.group.visible,y:pin.y+(fv?.y??0),roof:false,fade:1};
}
export function infoPosition(over,point,hit){
  const v=over?.viewer,card=over?.card;
  if(!v||!card)return null;
  const part=hit&&v.roof?.parts.find(p=>p.group.children.includes(hit.object));
  const chosen=hit&&v.floors?.find(f=>f.floorMesh===hit.object);
  const floor=part?.floorId??chosen?.floor.id??card._floorId??card._config.floor??"";
  const f=v.floorMap.get(floor),p=point??v.controls.view.target;
  const offset=part?part.group.position.y-part.rest:f?.y??0;
  return {scene:over.widget.planId??"main",building:card.hsPlan??"",floor,
    attachment:part?"roof":floor?"floor":"world",roofKey:part?.faces[0]??"",
    x:Math.round(p.x*100)/100,y:Math.round((p.y-offset+.65)*100)/100,z:Math.round(p.z*100)/100};
}
