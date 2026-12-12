import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readScan,scanToFloor,pieceFor,kindOf,footprint,backOf} from '../src/plan/scan-import.ts';

// A tiny made-up scan (not a real home): two rooms side by side, a doorway between them, a window, a sofa and a bed.
function glb(nodes){
  const pos=[],idx=[],meshes=[],accessors=[],views=[];
  for(const n of nodes){
    const start=pos.length/3;
    for(const p of n.pts) pos.push(...p);
    for(const t of n.tris) idx.push(...t.map(i=>i+start));
  }
  const posBuf=new Float32Array(pos), idxBuf=new Uint32Array(idx);
  const bin=new Uint8Array(posBuf.byteLength+idxBuf.byteLength);
  bin.set(new Uint8Array(posBuf.buffer),0); bin.set(new Uint8Array(idxBuf.buffer),posBuf.byteLength);
  let pOff=0,iOff=0;
  nodes.forEach((n,k)=>{
    views.push({buffer:0,byteOffset:pOff*12,byteLength:n.pts.length*12});
    views.push({buffer:0,byteOffset:posBuf.byteLength+iOff*4,byteLength:n.tris.length*12});
    accessors.push({bufferView:2*k,componentType:5126,count:n.pts.length,type:'VEC3'});
    accessors.push({bufferView:2*k+1,componentType:5125,count:n.tris.length*3,type:'SCALAR'});
    meshes.push({primitives:[{attributes:{POSITION:2*k},indices:2*k+1}]});
    pOff+=n.pts.length; iOff+=n.tris.length*3;
  });
  const json={asset:{version:'2.0'},scene:0,scenes:[{nodes:nodes.map((_,k)=>k)}],nodes:nodes.map((n,k)=>({name:n.name,mesh:k})),meshes,accessors,bufferViews:views,buffers:[{byteLength:bin.byteLength}]};
  let js=new TextEncoder().encode(JSON.stringify(json)); const pad=(4-js.length%4)%4; js=new Uint8Array([...js,...Array(pad).fill(32)]);
  const binPad=(4-bin.length%4)%4; const total=12+8+js.length+8+bin.length+binPad;
  const out=new DataView(new ArrayBuffer(total)); let o=0;
  out.setUint32(o,0x46546c67,true);out.setUint32(o+4,2,true);out.setUint32(o+8,total,true);o=12;
  out.setUint32(o,js.length,true);out.setUint32(o+4,0x4e4f534a,true);o+=8;new Uint8Array(out.buffer).set(js,o);o+=js.length;
  out.setUint32(o,bin.length+binPad,true);out.setUint32(o+4,0x004e4942,true);o+=8;new Uint8Array(out.buffer).set(bin,o);
  return out.buffer;
}
const quad=(x0,z0,x1,z1,y=0)=>({pts:[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],tris:[[0,1,2],[0,2,3]]});
const box=(x0,y0,z0,x1,y1,z1)=>({pts:[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],tris:[[0,1,2],[4,5,6]]});
const parts=(shared)=>[
  {name:'Floor_Living_Room',...quad(-2,-1,2,3)},
  {name:'Floor_Bedroom',...quad(2,-1,5,3)},
  {name:'Wall_0',...box(-2,0,-1.05,5,2.7,-0.95)},
  ...(shared?[{name:'Wall_1',...box(1.95,0,-1,2.05,2.7,3)}]:[]),
  {name:'Door_0',...box(2,0,0.5,2,2,1.4)},
  {name:'Window_0',...box(-1,0.9,-1,0.5,2,-1)},
  {name:'sofa_rect_0',...box(-1.5,0,-0.9,0.6,0.8,0)},
  {name:'bed_0',...box(3,0,0,4.6,0.6,2)},
];
const scan=glb(parts(true));
const size=(t)=>({sofa:{w:2.1,d:0.9},bed_double:{w:1.6,d:2.1},window:{w:1.4,d:0.12}})[t];

test('reads named parts with world boxes and floor outlines',()=>{
  const parts=readScan(scan);
  assert.deepEqual(parts.map(p=>p.name),['Floor_Living_Room','Floor_Bedroom','Wall_0','Wall_1','Door_0','Window_0','sofa_rect_0','bed_0']);
  assert.equal(parts[0].outline.length,4);
  assert.deepEqual(parts[6].min.map(v=>Math.round(v*10)/10),[-1.5,0,-0.9]);
});

test('rooms start at 0,0 and keep their scanned names',()=>{
  const r=scanToFloor(readScan(scan),size);
  assert.equal(r.floor.rooms.length,2);
  assert.deepEqual(r.floor.rooms.map(x=>[x.x,x.y,x.w,x.h]),[[0,0,4,4],[4,0,3,4]]);
  assert.deepEqual(Object.values(r.roomNames),['Living Room','Bedroom']);
  assert.equal(r.floor.rooms[0].pts,undefined,'a plain rectangle stays a rectangle');
});

test('doorways follow their wall and objects become catalog pieces facing into the room',()=>{
  const r=scanToFloor(readScan(scan),size);
  assert.deepEqual(r.floor.doors.map(d=>[d.x,d.y,d.angle,d.width]),[[4,1.95,90,0.9]]);
  const win=r.floor.furniture.find(f=>f.type==='window');
  assert.equal(win.rot,0); assert.equal(win.stretch,1.07);
  const sofa=r.floor.furniture.find(f=>f.type==='sofa');
  assert.equal(sofa.rot,0,'back to the wall at the top, facing +y into the room');
  const bed=r.floor.furniture.find(f=>f.type==='bed_double');
  assert.ok(bed);
  assert.deepEqual(r.skipped,[]);
});

test('where rooms meet without a scanned wall, the plan opens the wall up',()=>{
  const r=scanToFloor(readScan(glb(parts(false))),size);
  const open=r.floor.doors.filter(d=>d.open);
  assert.ok(open.length>=1);
  assert.ok(open.every(d=>d.x===4&&d.angle===90),'only on the shared edge, never on outside walls');
});

test('scan object kinds map to sensible pieces',()=>{
  assert.equal(kindOf('storage_cabinet_tall2_3'),'storage_cabinet_tall2');
  assert.equal(pieceFor('storage_cabinet_tall2',{w:0.6,d:0.6,h:2,bottom:0},'Kitchen'),'pantry');
  assert.equal(pieceFor('storage_cabinet_low2',{w:1,d:0.6,h:0.6,bottom:2},'Kitchen'),'upper_cabinet');
  assert.equal(pieceFor('sofa_single',{w:1.1,d:0.9,h:0.8,bottom:0}),'armchair');
  assert.equal(pieceFor('chair_swivel_star_back_arms',{w:0.7,d:0.7,h:1.1,bottom:0}),'office_chair');
  assert.equal(pieceFor('table_dining_rect',{w:0.7,d:1.2,h:0.5,bottom:0},'Living Room'),'coffee_table');
  assert.equal(pieceFor('television',{w:1,d:0.1,h:0.6,bottom:0.9}),'tv_wall');
  assert.equal(pieceFor('mystery_thing',{w:1,d:1,h:1,bottom:0}),undefined);
});

test('rejects files that are not a scan',()=>{
  assert.throws(()=>readScan(new ArrayBuffer(40)),/not a .glb/);
});

test('a chair faces away from its tall back, at any angle',()=>{
  // Seat corners low, back corners high along -z: it faces +z.
  const seat=[[-0.2,0.45,-0.2],[0.2,0.45,-0.2],[0.2,0.45,0.2],[-0.2,0.45,0.2],[-0.2,0,-0.2],[0.2,0,0.2]];
  const backZ=[[-0.2,0.9,-0.2],[0.2,0.9,-0.2]];
  const pts=[...seat,...backZ];
  const f=footprint(pts);
  const b=backOf(pts,f);
  assert.ok(b[1]<-0.9,'back is toward -z');
  // Turned 30 degrees: the footprint follows the turn.
  const a=Math.PI/6, turn=p=>[p[0]*Math.cos(a)-p[2]*Math.sin(a),p[1],p[0]*Math.sin(a)+p[2]*Math.cos(a)];
  const f2=footprint(pts.map(turn));
  assert.ok(Math.abs(f2.eu-0.4)<0.02&&Math.abs(f2.ev-0.4)<0.02);
});
