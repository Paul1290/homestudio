import { makeThermalLayer } from "./thermal-renderer.js";
export function thermalOcclusion(viewer,Raycaster,layers,mode){
    if(mode==="off"||!layers.size)return null;
    const walls=new Map(),objects=[];
    for(const f of viewer.floors){
      if(!f.group.visible||f.o<=.02)continue;
      if(f.wallMesh.visible){walls.set(f.wallMesh,f);objects.push(f.wallMesh);}
      if(f.floorMesh.visible)objects.push(f.floorMesh);
    }
    if(viewer.roof?.group.visible)viewer.roof.group.traverseVisible(o=>{if(o.isMesh&&o.material?.opacity>.02)objects.push(o);});
    const ray=new Raycaster(),origin=viewer.camera.position;
    viewer.root.updateMatrixWorld(true);
    return point=>{
      const direction=point.clone().sub(origin),distance=direction.length();
      if(distance<.08)return false;
      ray.set(origin,direction.normalize());ray.far=distance-.035;
      for(const hit of ray.intersectObjects(objects,false)){
        const floor=walls.get(hit.object);
        if(!floor)return true;
        if(floor.geo.furnitureTris?.some(r=>hit.faceIndex>=r.start&&hit.faceIndex<r.end))continue;
        const fold=hit.face?hit.object.geometry.getAttribute("fold")?.getX(hit.face.a)??-1:-1;
        if(fold<0)return true;
        const kind=Math.floor(fold/16),bucket=fold%16,standing=!!(floor.mask.standing.value&1<<bucket);
        if(kind===4||kind===0&&!standing||[1,3].includes(kind)&&standing)continue;
        if((floor.mask.glass.value&1<<bucket)&&(kind===0||kind===2))continue;
        return true;
      }
      return false;
    };
}
export function createThermalController(viewer, lib) {
  const Layer=makeThermalLayer(lib), {Vector3,Raycaster}=lib;
  const layers=new Map();
  let states={},mode="normal";
  const clear=()=>{for(const layer of layers.values())layer.dispose();layers.clear();};
  const sync=()=>{
    clear();
    for(const floor of viewer.floors){
      const thermal=floor.floor.thermal;
      if(thermal&&(thermal.tanks.length||thermal.pipes.length)){
        const layer=new Layer(thermal);
        layers.set(floor.floor.id,layer);floor.group.add(layer.group);
        layer.update(states,mode);
      }
    }
    if(viewer.building?.siteThermalPipes?.length){
      const layer=new Layer({tanks:[],pipes:viewer.building.siteThermalPipes});
      layers.set("site",layer);viewer.root.add(layer.group);layer.update(states,mode);
    }
  };
  const update=(nextStates,nextMode)=>{
    states=nextStates;
    if(mode!==nextMode){
      mode=nextMode;viewer.setThermalMode(mode);
    }
    for(const layer of layers.values())layer.update(states,mode);
    viewer.invalidate();
  };
  const occlusion=()=>thermalOcclusion(viewer,Raycaster,layers,mode);
  const step=(now,dt)=>{
    if(!layers.size||mode==="off")return false;
    let moving=false;
    const camera=viewer.camera, blocked=occlusion();
    const projection={forward:camera.getWorldDirection(new Vector3()),metersPerPixel:2*Math.tan(camera.fov*Math.PI/360)/Math.max(1,viewer.size.h),viewportWidth:viewer.size.w};
    for(const [id,layer] of layers){
      layer.group.visible=id==="site"||!!viewer.floorMap.get(id)?.group.visible;
      if(layer.group.visible&&layer.step(now,dt,camera.position,blocked,projection))moving=true;
    }
    return moving;
  };
  const pick=ray=>{
    if(mode==="off")return null;
    const targets=[],metadata=new Map();
    viewer.root.updateMatrixWorld(true);
    for(const [floorId,layer] of layers){
      if(!layer.group.visible||floorId!=="site"&&!viewer.floorMap.get(floorId)?.group.visible)continue;
      layer.group.traverseVisible(obj=>{
        if(!obj.isMesh&&!obj.isSprite)return;
        let node=obj;
        while(node&&!node.userData.hsThermal&&node!==layer.group)node=node.parent;
        if(node?.userData.hsThermal){targets.push(obj);metadata.set(obj,{...node.userData.hsThermal,floorId});}
      });
    }
    const blocked=occlusion();
    for(const hit of ray.intersectObjects(targets,false)){
      if(!blocked?.(hit.point))return metadata.get(hit.object);
    }
    return null;
  };
  return {clear,sync,update,step,pick,layers};
}
