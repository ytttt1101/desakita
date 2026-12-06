import * as THREE from '../../vendor/three.module.min.js';

const tileGeometry=new THREE.CylinderGeometry(.108,.097,1,8);
const tileMaterial=new THREE.MeshStandardMaterial({roughness:.82});
const clay=['#bb542e','#ce6236','#d46e3d','#ba4c2b','#c95c33'].map(color=>new THREE.Color(color));

export function tiledRoof(group,kit,{width,span,center,eave,rise,accent}){
  const {box,beam}=kit;
  const slope=Math.hypot(rise,span),tilt=Math.atan2(rise,span);
  for(const side of [-1,1]){
    box('#a0482e',0,eave+rise/2,center+side*span/2,width,.16,slope+.13,group).rotation.x=side*tilt;
    beam(accent,[-width/2,eave-.06,center+side*span],[width/2,eave-.06,center+side*span],.15,group);
    for(const x of [-width/2,width/2])beam(accent,[x,eave+rise,center],[x,eave,center+side*span],.135,group);
  }
  const columns=Math.ceil(width/.228),rows=Math.ceil(slope/.47);
  const tiles=new THREE.InstancedMesh(tileGeometry,tileMaterial,columns*rows*2);
  const holder=new THREE.Object3D();
  let index=0;
  for(const side of [-1,1])for(let row=0;row<rows;row++)for(let column=0;column<columns;column++){
    const ratio=(row+.5)/rows;
    holder.position.set((column+.5)*width/columns-width/2,eave+rise*(1-ratio)+.09,center+side*span*ratio);
    holder.rotation.x=side*(Math.PI/2+tilt);
    holder.scale.y=slope/rows+.045;holder.updateMatrix();
    tiles.setMatrixAt(index,holder.matrix);tiles.setColorAt(index++,clay[(column*7+row*11+(side+1)*row)%clay.length]);
  }
  group.add(tiles);
  beam('#c76234',[-width/2,eave+rise+.115,center],[width/2,eave+rise+.115,center],.20,group);
}
