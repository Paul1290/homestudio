// Canvas creation lives outside the size-constrained Three.js chunk. The
// viewer still owns its texture and disposes it when the footprint changes.
import type { Floor } from "./model.ts";

export function groundCanvas(floors:readonly Floor[],studio:boolean,cx:number,cz:number,span:number):HTMLCanvasElement {
  const canvas=document.createElement("canvas");
  const size=studio?512:1024;
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext("2d")!;
  if(studio){
    const scale=size/span,mid=size/2;
    const rooms=floors.flatMap(f=>f.rooms.filter(r=>!r.outdoor&&r.points.length>=3));
    const path=(room:Floor["rooms"][number])=>{
      ctx.beginPath();
      room.points.forEach(([x,z],i)=>{
        const a=mid+(x-cx)*scale,b=mid+(z-cz)*scale;
        if(i)ctx.lineTo(a,b);else ctx.moveTo(a,b);
      });
      ctx.closePath();
    };
    ctx.fillStyle="rgba(5,12,23,.32)";
    ctx.shadowColor="rgba(5,12,23,.62)";
    ctx.shadowBlur=Math.max(4,scale*1.6);
    ctx.shadowOffsetX=scale*.5;ctx.shadowOffsetY=scale*.55;
    for(const room of rooms){path(room);ctx.fill();}
    ctx.shadowBlur=ctx.shadowOffsetX=ctx.shadowOffsetY=0;
    ctx.fillStyle="rgba(5,12,23,.30)";
    for(const room of rooms){path(room);ctx.fill();}
  }else{
    ctx.strokeStyle="rgba(91,124,255,0.16)";ctx.lineWidth=1;
    for(let i=0;i<=32;i++){
      const p=Math.round(i*size/32)+.5;
      ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,size);
      ctx.moveTo(0,p);ctx.lineTo(size,p);ctx.stroke();
    }
    ctx.globalCompositeOperation="destination-in";
    const g=ctx.createRadialGradient(size/2,size/2,size*.12,size/2,size/2,size/2);
    g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(1,"rgba(0,0,0,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,size,size);
  }
  return canvas;
}
