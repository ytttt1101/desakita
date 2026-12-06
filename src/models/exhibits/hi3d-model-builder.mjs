import * as THREE from '../../../vendor/three.module.min.js';

export function createModel(){
  const group=new THREE.Group(), materials=new Map();
  const mat=color=>{if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.82,side:THREE.DoubleSide}));return materials.get(color);};
  function mesh(geometry,color,x=0,y=0,z=0){const model=new THREE.Mesh(geometry,mat(color));model.position.set(x,y,z);group.add(model);return model;}
  const box=(color,x,y,z,w,h,d)=>mesh(new THREE.BoxGeometry(w,h,d),color,x,y,z);
  const ball=(color,x,y,z,w,h,d)=>{const piece=mesh(new THREE.SphereGeometry(1,16,10),color,x,y,z);piece.scale.set(w,h,d);return piece;};
  const cyl=(color,x,y,z,radius,height)=>mesh(new THREE.CylinderGeometry(radius,radius,height,28),color,x,y,z);
  function flat(color,outline,z=0){const form=new THREE.Shape(); outline(form);const item=mesh(new THREE.ShapeGeometry(form,24),color,0,0,z);return item;}
  function tube(color,positions,radius){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(positions.map(point=>new THREE.Vector3(...point))),Math.max(10,positions.length),radius,6,false),color);}
  return {group,mesh,box,ball,cyl,flat,tube};
}
