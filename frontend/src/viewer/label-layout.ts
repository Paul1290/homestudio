// Screen-space admission for dashboard labels. A finite, zoom-dependent budget
// keeps the building readable even when many rooms have active devices.
export interface SceneLabel<T> {
  item:T; x:number; y:number; w:number; h:number;
  kind:"room"|"device"|"alert"|"person"; priority:number;
}
export function sceneLabelBudget(radius:number) {
  return radius>42?{room:7,device:2,total:10}:radius>29?{room:11,device:5,total:17}:radius>16?{room:16,device:10,total:26}:{room:40,device:28,total:60};
}
export function selectSceneLabels<T>(labels:readonly SceneLabel<T>[],width:number,height:number,radius:number): Set<T> {
  // Let spaced-out room sensors use spare capacity even before the
  // close-up zoom threshold. Keep the total and collision limits in force.
  if (width<=0 || height<=0) return new Set();
  const budget=sceneLabelBudget(radius);
  const placed:SceneLabel<T>[]=[];
  let room=0,device=0;
  const rank=(l:SceneLabel<T>)=>l.priority-Math.hypot(l.x/width-.5,l.y/height-.5);
  for(const label of labels.slice().sort((a,b)=>rank(b)-rank(a))){
    const {x,y,w,h,kind}=label;
    if(x-w/2<2||x+w/2>width-2||y-h/2<2||y+h/2>height-2)continue;
    if(placed.length>=budget.total||kind==="room"&&room>=budget.room||kind==="device"&&device>=budget.device&&(label.priority<4||radius>42))continue;
    if(placed.some(a=>Math.abs(a.x-x)<(a.w+w)/2+6&&Math.abs(a.y-y)<(a.h+h)/2+5))continue;
    placed.push(label);
    if(kind==="room")room++;
    if(kind==="device")device++;
  }
  return new Set(placed.map(a=>a.item));
}
