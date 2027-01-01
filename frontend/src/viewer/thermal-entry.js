import { makeThermalLayer } from "./thermal-renderer.js";
export function thermalOcclusion(viewer,Raycaster,layers,mode){
    if(mode==="off"||!layers.size)return null;
    const walls=new Map(),objects=[];
    for(const f of viewer.floors){
      if(!f.group.visible||f.o<=.5)continue;
      if(f.wallMesh.visible){walls.set(f.wallMesh,f);objects.push(f.wallMesh);}
      if(f.floorMesh.visible)objects.push(f.floorMesh);
    }
    if(viewer.roof?.group.visible){
      viewer.roof.group.updateMatrixWorld(true);
      viewer.roof.group.traverseVisible(o=>{if(o.isMesh&&o.material?.opacity>.5)objects.push(o);});
    }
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
  const layers=new Map(),mounted=new lib.Group();
  // Roof collectors can be stored on a different floor from the one carrying
  // their roof. Keep them independent of that floor's visibility and motion.
  const place=(key,layer)=>{
    if(typeof key==="string"){
      // Site-wide connections belong to the property overview. Local heating
      // layers follow the selected display level, including its split levels.
      if(key==="site")return viewer.floorId==null;
      return !!viewer.floorMap.get(key)?.group.visible &&
        (viewer.floorId==null||key===viewer.floorId||viewer.floorGroup?.has(key));
    }
    const part=viewer.roof?.parts.find(p=>p.faces.includes(key.face));
    if(!part||!part.group.visible)return false;
    const heat=viewer.thermalMode==="focus";
    if(heat){
      if(viewer.floorId!=null&&viewer.floorId!==part.floorId&&!viewer.floorGroup?.has(part.floorId))return false;
    }else if(!viewer.roof.group.visible)return false;
    layer.group.position.y=key.elevation+part.group.position.y-part.rest;
    const opacity=heat?1:viewer.roofShown();
    if(layer.opacity!==opacity){
      layer.opacity=opacity;
      for(const material of layer.materials)material.opacity=opacity;
    }
    return true;
  };
  let states={},mode="normal";
  const clear=()=>{for(const layer of layers.values())layer.dispose();layers.clear();mounted.removeFromParent();};
  const sync=()=>{
    clear();
    for(const floor of viewer.floors){
      const thermal=floor.floor.thermal;
      if(thermal&&(thermal.tanks.length||thermal.pipes.length)){
        const devices=[],byFace=new Map();
        for(const t of thermal.tanks){
          if(t.kind!=="solar_thermal"||!t.roof_face||t.roof_face==="ground"||t.roof_face.startsWith("wall:")){devices.push(t);continue;}
          if(!byFace.has(t.roof_face))byFace.set(t.roof_face,[]);
          byFace.get(t.roof_face).push(t);
        }
        if(devices.length||thermal.pipes.length){
          const layer=new Layer(thermal,devices);
          layers.set(floor.floor.id,layer);floor.group.add(layer.group);
          layer.update(states,mode);
          layer.group.visible=mode!=="off"&&place(floor.floor.id,layer);
        }
        for(const [face,tanks] of byFace){
          const key={face,floorId:floor.floor.id,elevation:floor.floor.elevation};
          const layer=new Layer({tanks,pipes:[]});
          layer.materials=new Set();
          layer.group.traverse(obj=>{
            if(!obj.material)return;
            layer.materials.add(obj.material);
            obj.material.transparent=true;
            if(obj.isMesh)obj.renderOrder=9;
          });
          layers.set(key,layer);mounted.add(layer.group);
          layer.update(states,mode);
          layer.group.visible=mode!=="off"&&place(key,layer);
        }
      }
    }
    if(mounted.children.length)viewer.root.add(mounted);
    if(viewer.building?.siteThermalPipes?.length){
      const layer=new Layer({tanks:[],pipes:viewer.building.siteThermalPipes});
      layers.set("site",layer);viewer.root.add(layer.group);layer.update(states,mode);
      layer.group.visible=mode!=="off"&&place("site",layer);
    }
  };
  const update=(nextStates,nextMode)=>{
    states=nextStates;
    if(mode!==nextMode){
      mode=nextMode;viewer.setThermalMode(mode);
    }
    for(const [key,layer] of layers){
      layer.update(states,mode);
      layer.group.visible=mode!=="off"&&place(key,layer);
    }
    viewer.invalidate();
  };
  const occlusion=()=>thermalOcclusion(viewer,Raycaster,layers,mode);
  const step=(now,dt)=>{
    if(!layers.size||mode==="off")return false;
    let moving=false;
    const camera=viewer.camera, blocked=occlusion();
    const projection={camera,occupied:[],badgeDistance:viewer.thermalLabelDistances?.badges,cardDistance:viewer.thermalLabelDistances?.cards,pipeDistance:viewer.thermalLabelDistances?.pipes,forward:camera.getWorldDirection(new Vector3()),metersPerPixel:2*Math.tan(camera.fov*Math.PI/360)/Math.max(1,viewer.size.h),viewportWidth:viewer.size.w};
    for(const [id,layer] of layers){
      layer.group.visible=place(id,layer);
      if(layer.group.visible&&layer.step(now,dt,camera.position,blocked,projection))moving=true;
    }
    return moving;
  };
  const nearestCardDistance=()=>{
    const blocked=occlusion();
    viewer.camera.updateMatrixWorld();
    let nearest=Infinity;
    for(const [key,layer] of layers){
      if(!layer.group.visible||!place(key,layer))continue;
      for(const record of layer.tanks){
        if(!record.info?.valid)continue;
        const point=record.info.sprite.parent.localToWorld(new Vector3(0,record.tank.height*.5,0));
        if(blocked?.(point))continue;
        const pos=point.clone().project(viewer.camera);
        if(pos.z < -1||pos.z>1||Math.abs(pos.x)>1||Math.abs(pos.y)>1)continue;
        nearest=Math.min(nearest,point.distanceTo(viewer.camera.position));
      }
    }
    return Number.isFinite(nearest)?nearest:null;
  };
  const pick=ray=>{
    if(mode==="off")return null;
    const targets=[],metadata=new Map();
    for(const [key,layer] of layers){
      if(!layer.group.visible||!place(key,layer))continue;
      const floorId=key.floorId??key;
      layer.group.traverseVisible(obj=>{
        if(!obj.isMesh&&!obj.isSprite)return;
        let node=obj;
        while(node&&!node.userData.hsThermal&&node!==layer.group)node=node.parent;
        if(node?.userData.hsThermal){targets.push(obj);metadata.set(obj,{layer,selection:{...node.userData.hsThermal,floorId,roofFace:key.face}});}
      });
    }
    const blocked=occlusion();
    for(const hit of ray.intersectObjects(targets,false)){
      if(blocked?.(hit.point))continue;
      const {layer,selection}=metadata.get(hit.object);
      // A badge, heater rod or body click shares the actual tank centre,
      // including the current floor or roof offset of an exploded view.
      const tank=selection.kind==="tank"&&layer.tanks.find(r=>r.tank.id===selection.id)?.tank;
      const point=tank?layer.group.localToWorld(new Vector3(tank.x,(tank.y??0)+tank.height/2,tank.z)):hit.point;
      return {...selection,point};
    }
    return null;
  };
  return {clear,sync,update,step,pick,layers,mounted,nearestCardDistance};
}
