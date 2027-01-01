// A small, bounded grid shared by the 3D card and its editor preview.
export const INFO_SLOTS=36;
export function infoGrid(pin) {
  const cols=pin.columns, used=new Set(), cells=[];
  for(const row of pin.rows){
    const span=Math.min(cols,row.span??(row.type==="chart"?cols:1));
    const fits=slot=>slot>=0&&slot+span<=INFO_SLOTS&&slot%cols+span<=cols&&
      Array.from({length:span},(_,i)=>slot+i).every(i=>!used.has(i));
    let slot=Number.isInteger(row.slot)&&fits(row.slot)?row.slot:-1;
    if(slot<0)for(let i=0;i<INFO_SLOTS;i++)if(fits(i)){slot=i;break;}
    if(slot<0)return infoGrid({...pin,rows:pin.rows.map(({slot,...r})=>r)});
    for(let i=0;i<span;i++)used.add(slot+i);
    cells.push({row,slot,span});
  }
  return {cells,used,rows:Math.max(1,...cells.map(c=>Math.floor(c.slot/cols)+1))};
}
export function moveInfoTile(pin,id,target){
  const {cells}=infoGrid(pin),source=cells.find(c=>c.row.id===id);
  if(!source||!Number.isInteger(target)||target<0||target>=INFO_SLOTS)return pin.rows;
  const cols=pin.columns,slot=Math.min(target,Math.floor(target/cols)*cols+cols-source.span);
  const hit=cells.find(c=>c.row.id!==id&&slot<c.slot+c.span&&slot+source.span>c.slot);
  // Give the moved tile priority; preserve all other positions where possible.
  const next={...source.row,slot};
  const rest=cells.filter(c=>c.row.id!==id).map(c=>({...c.row,slot:c===hit?source.slot:c.slot}));
  const layout=infoGrid({...pin,rows:[next,...rest]});
  return pin.rows.map(row=>({...row,slot:layout.cells.find(c=>c.row.id===row.id)?.slot??row.slot}));
}
export function infoCardStyles(css){
  return css`
    .info-card{display:block;box-sizing:border-box;width:max(var(--info-width),calc(24px + var(--info-cols) * 86px));max-width:100%;padding:12px;
      border:1px solid #ffffff24;border-radius:14px;background:var(--info-bg);color:var(--info-fg);
      box-shadow:0 6px 22px #0003,inset 0 1px 0 #ffffff09;backdrop-filter:blur(12px);
      font-size:var(--info-size);line-height:1.3;font-variant-numeric:tabular-nums}
    .info-card.compact{padding:9px 11px;border-radius:12px}
    .info-title{display:flex;align-items:center;gap:7px;min-width:0;font-size:.88em;line-height:1.3;margin:0 0 9px}
    .info-title strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650}
    .info-title:last-child{margin:0}
    .info-card ha-icon{color:var(--info-accent);--mdc-icon-size:18px;flex:none}
    .info-content{display:grid;grid-template-columns:repeat(var(--info-cols),minmax(0,1fr));gap:6px;align-items:stretch;min-width:0}
    .info-card .info-cell{display:flex;align-items:center;gap:7px;min-width:0;max-width:100%;box-sizing:border-box;padding:7px 8px;
      border:1px solid #ffffff0c;border-radius:9px;background:#ffffff08;color:inherit;font-family:inherit;text-align:left;
      box-shadow:none;line-height:1.25;font-size:inherit;overflow:hidden}
    .info-cell span{display:grid;gap:4px;min-width:0;flex:1}
    .info-cell small{display:block;margin:0;font-size:.72em;opacity:.78;line-height:1.25;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
    .info-cell b{display:block;font-size:clamp(12px,1.22em,24px);line-height:1.2;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .info-card .info-cell.chart{flex-wrap:wrap}
    .info-cell svg{width:100%;height:34px;color:var(--info-accent)}
    .info-card .info-cell:is(button){border-color:#ffffff28;min-height:44px;cursor:pointer}
    .info-card .info-cell:disabled{opacity:.85;cursor:default}
    .info-cell[data-icon-pos="top"]{flex-direction:column;align-items:flex-start}
    .info-card .info-cell.icon{justify-content:center;min-height:36px}
    .info-card .info-cell.icon ha-icon{--mdc-icon-size:25px}
    .info-card .info-cell[data-selected]{outline:2px solid var(--info-accent);outline-offset:-2px}
    .info-card [draggable="true"]{cursor:grab}
    .info-card .info-empty{border:1px dashed #ffffff25;border-radius:8px;min-height:32px;background:transparent;cursor:pointer;padding:3px;color:#ccd7e1}
    .info-card .info-empty:hover{border-color:var(--info-accent)}
    .info-card{position:relative;display:flex;flex-direction:column;height:var(--info-height);min-height:46px;max-height:100%}
    .info-card .info-title{flex-shrink:0}
    .info-card .info-content{min-height:0;overflow:auto;scrollbar-width:thin;flex:1 1 auto}
    .info-card[data-arrow]{padding-right:38px}
    .info-card[data-tap]{cursor:pointer}
    .info-pin[data-tap]:focus-visible{outline:2px solid var(--info-accent)}
    .info-card .info-arrow{position:absolute;right:0;top:0;height:100%;width:38px;min-height:0;min-width:0;display:block;color:inherit;cursor:pointer;background:transparent;border:0;border-radius:inherit;padding:0}
    .info-card .info-arrow:hover{background:#ffffff15}
    .info-card .info-arrow:disabled{opacity:1;cursor:default}
    .info-card[data-stem]::after{content:"";position:absolute;left:50%;top:100%;height:16px;border-left:2px solid var(--info-accent);pointer-events:none}
    .info-card .info-chevron{position:absolute;right:15px;top:50%;width:8px;height:8px;transform:translateY(-50%) rotate(45deg);border:solid currentColor;border-width:2px 2px 0 0;opacity:.72;pointer-events:none}
    .info-card[data-simple]{border-radius:22px;padding:8px 14px;background:linear-gradient(120deg,#ffffff15,#ffffff05),var(--info-bg);border:1px solid #ffffff36;box-shadow:0 4px 12px #0003,inset 0 1px 0 #ffffff19;backdrop-filter:blur(15px) saturate(112%)}
    .info-card[data-simple][data-arrow]{padding-right:38px}
    .info-card[data-simple] .info-cell{border:0;padding:0;background:none}
    .info-card[data-simple] .info-cell span{gap:0}
    .info-card[data-simple] .info-cell small{font-size:1em;line-height:1.2;font-weight:550;opacity:.84}
    .info-card[data-simple] .info-cell b{font-size:1.48em;line-height:1.14;font-weight:730;letter-spacing:-.025em}
    .info-card[data-design=ink]{border-radius:12px;border-top:2px solid var(--info-accent);box-shadow:0 3px 10px #0002}
    .info-card[data-design=paper]{border-radius:15px;border-color:#10293918;background:var(--info-bg);box-shadow:0 4px 14px #162a351c}
    .info-card[data-design=paper] .info-cell{background:#1438490a}
    .info-card[data-design=tide]{border-radius:17px;background:linear-gradient(125deg,#81ffdf12,transparent),var(--info-bg);border-left:3px solid var(--info-accent)}
    .info-card[data-home]{overflow:hidden}
    .info-card[data-home] .info-cell:not(button):not(.button){background:none;border-color:transparent}
    .info-card[data-device]{padding:4px}
    .info-card[data-device] .info-content{border-radius:inherit;overflow:hidden}
    article.info-card[data-on]{box-shadow:inset 0 0 0 100vmax color-mix(in srgb,var(--info-accent) 14%,transparent)}
    [data-device] .info-cell:focus-visible{outline:2px solid var(--info-accent);outline-offset:-2px}
    .info-card[data-device] .info-cell{padding:6px 10px;border-radius:inherit;gap:10px;background:none}
    .info-card[data-device] .info-cell small{font-size:.9em}
    .info-card[data-device] .info-cell b{font-size:1.2em}
    .info-card[data-device] ha-icon{--mdc-icon-size:22px}
    .info-card .info-cell[data-icon-pos=only]{justify-content:center;padding:0}
    .info-card .info-cell[data-icon-pos=only] ha-icon{--mdc-icon-size:24px;color:inherit}
    .info-cell[data-icon-pos=only] ha-icon:not(:defined)::before{content:"⏻";font-size:24px}
    .info-cell[data-icon-pos=only] ha-icon[icon="mdi:lightbulb"]:not(:defined)::before{content:"";display:block;width:24px;height:24px;background:currentColor;clip-path:polygon(37% 89%,63% 89%,63% 97%,37% 97%,37% 89%,37% 83%,30% 83%,30% 73%,17% 55%,12% 39%,15% 23%,25% 11%,39% 4%,61% 4%,75% 11%,85% 23%,88% 39%,83% 55%,70% 73%,70% 83%,37% 83%)}
    .info-card .info-cell[data-icon-pos=only][aria-pressed=true] ha-icon{color:var(--info-accent)}
    .info-cell[data-effect=glow],.info-cell[data-effect=pulse]{--effect:drop-shadow(0 0 4px var(--info-accent))}
    .info-cell[data-effect=pulse]{--pulse:hs-pulse 2s ease-in-out infinite}
    .info-cell[data-part]:not([data-part=text]) ha-icon,.info-cell[data-part]:not([data-part=icon]) span{
      filter:var(--effect,none);animation:var(--pulse,none)}
    @keyframes hs-pulse{50%{filter:none;opacity:.64}}
    @media(prefers-reduced-motion:reduce){.info-cell[data-effect=pulse]{--pulse:none}}
    .info-card[data-solar]{padding:7px 8px}
    .info-card[data-solar][data-arrow]{padding-right:32px}
    .info-card[data-solar] .info-arrow{width:32px}
    .info-card[data-solar] .info-title{margin-bottom:4px}
    .info-card[data-solar] .info-content{gap:4px;grid-auto-rows:minmax(min-content,auto)}
    .info-card[data-solar] .info-cell{padding:4px;gap:4px;min-height:min-content}
    .info-card[data-solar] .info-cell span{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px}
    .info-card[data-solar] .info-cell b{font-size:1em}
    .info-card[data-solar] .info-cell svg{height:24px}
    .info-card[data-free] .info-content{display:block;position:relative;overflow:hidden}
    .info-card[data-free] .info-cell{position:absolute;min-height:0}
    .info-preview-card[data-free] .info-cell{touch-action:none;cursor:move;user-select:none}
    .info-preview-card[data-free] .info-cell[data-selected]{z-index:1}
    .info-handle{position:absolute;bottom:0;right:0;width:18px;height:18px;cursor:nwse-resize;background:linear-gradient(135deg,transparent 55%,var(--info-accent) 56% 66%,transparent 67% 72%,var(--info-accent) 73%)}
  `;
}
