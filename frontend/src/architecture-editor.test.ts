import {test} from "node:test";
import assert from "node:assert/strict";
import {bearingPoint,measurePoints} from "./architecture-editor.ts";
import {triangularWindow,clipWindowBand} from "./viewer/triangle-window.ts";
test("arbitrary bearings are exact, measured angles use the middle point",()=>{
 assert.deepEqual(bearingPoint([1,2],2,90),[1,4]);
 assert.deepEqual(bearingPoint([0,0],Math.sqrt(2),45),[1,1]);
 assert.equal(measurePoints([[0,0],[1,0],[1,1]]).angle,90);
 assert.equal(measurePoints([[0,0],[0,0],[1,1]]).angle,undefined);
});
test("triangular glazing fits the opening, folds at cut, and has opaque wedges at the wall faces",()=>{
 const f:any[]=[],g:any[]=[];
 triangularWindow({tri:(...v:any[])=>f.push(v)},{tri:(...v:any[])=>g.push(v)},(x,n,y)=>[x,y,n],2,0.5,2.5,-.15,.12,0,1.5,3,0,"wall","frame","glass");
 assert.ok(f.length>10&&g.length>2);
 for(const q of g){for(const [x,y,z] of q.slice(0,3)){assert.ok(x>=0&&x<=2&&y>=.5&&y<=2.5&&z===0);assert.ok(y<=2.5-2*Math.abs(x-1)+1e-8)} assert.ok([0,3].includes(q[7]))}
 assert.ok(f.some(q=>q[3]==="wall"&&q.slice(0,3).some((v:any)=>v[2]===-.15)));
 assert.ok(g.some(q=>q[7]===3)&&g.some(q=>q[7]===0));
 assert.deepEqual(clipWindowBand([[0,0],[2,0],[1,2]],1,true),[[1.5,1],[1,2],[.5,1]]);
});
