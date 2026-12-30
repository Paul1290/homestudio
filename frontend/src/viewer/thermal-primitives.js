// The viewer already lends BufferGeometry; keep optional primitive generation
// in the heating bundle instead of increasing every house's Three.js payload.
export function thermalPrimitives({BufferGeometry,Float32BufferAttribute}) {
  const make=(positions,indices)=>{
    const geo=new BufferGeometry();
    geo.setAttribute("position",new Float32BufferAttribute(positions,3));
    geo.setIndex(indices);geo.computeVertexNormals();return geo;
  };
  function CylinderGeometry(top,bottom,height,segments=32,rings=1){
    const p=[],i=[],stride=segments+1;
    for(let y=0;y<=rings;y++){
      const t=y/rings,r=top+(bottom-top)*t;
      for(let k=0;k<=segments;k++){const a=k/segments*2*Math.PI;p.push(r*Math.sin(a),height*(.5-t),r*Math.cos(a));}
    }
    for(let y=0;y<rings;y++)for(let k=0;k<segments;k++){
      const a=y*stride+k,b=a+stride;i.push(a,b,a+1,b,b+1,a+1);
    }
    for(const [y,r,up] of [[height/2,top,true],[-height/2,bottom,false]]){
      const center=p.length/3;p.push(0,y,0);
      for(let k=0;k<=segments;k++){const a=k/segments*2*Math.PI;p.push(r*Math.sin(a),y,r*Math.cos(a));}
      for(let k=0;k<segments;k++)i.push(center,center+1+k+(up?0:1),center+1+k+(up?1:0));
    }
    return make(p,i);
  }
  function TorusGeometry(radius,tube,radial=8,tubular=40){
    const p=[],i=[],stride=radial+1;
    for(let a=0;a<=tubular;a++)for(let b=0;b<=radial;b++){
      const u=a/tubular*2*Math.PI,v=b/radial*2*Math.PI,r=radius+tube*Math.cos(v);
      p.push(r*Math.cos(u),r*Math.sin(u),tube*Math.sin(v));
    }
    for(let a=0;a<tubular;a++)for(let b=0;b<radial;b++){const x=a*stride+b;i.push(x,x+stride,x+1,x+stride,x+stride+1,x+1);}
    return make(p,i);
  }
  function BoxGeometry(w,h,d){
    const x=w/2,y=h/2,z=d/2;
    return make([-x,-y,-z,x,-y,-z,x,y,-z,-x,y,-z,-x,-y,z,x,-y,z,x,y,z,-x,y,z],
      [0,2,1,0,3,2,4,5,6,4,6,7,0,4,7,0,7,3,1,2,6,1,6,5,3,7,6,3,6,2,0,1,5,0,5,4]);
  }
  return {CylinderGeometry,TorusGeometry,BoxGeometry};
}
