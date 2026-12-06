import * as THREE from '../../vendor/three.module.min.js';

export function createPrimitives(scene){
  const palette = new Map();
  const boxGeo = new THREE.BoxGeometry(1,1,1);
  const orbGeo = new THREE.IcosahedronGeometry(1,1);
  const faceGeo = new THREE.SphereGeometry(1,16,10);
  const columnGeo = new THREE.CylinderGeometry(.83,1,1,9);
  const discGeo = new THREE.CircleGeometry(1,32);
  const wood='#57392a', trim='#edc181', teal='#437467', red='#a84f3e';
  const blocks=[];
  let seed=21938;
  const rand = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  const mat = color => { if(!palette.has(color)) palette.set(color,new THREE.MeshStandardMaterial({color,roughness:.92})); return palette.get(color); };

  function shape(geometry,color,x,y,z,sx,sy,sz,parent=scene) {
    const mesh = new THREE.Mesh(geometry,mat(color));
    mesh.position.set(x,y,z); mesh.scale.set(sx,sy,sz); parent.add(mesh); return mesh;
  }
  const box = (c,x,y,z,w,h,d,p) => shape(boxGeo,c,x,y,z,w,h,d,p);
  const orb = (c,x,y,z,w,h,d,p) => shape(orbGeo,c,x,y,z,w,h,d,p);
  const soft = (c,x,y,z,w,h,d,p) => shape(faceGeo,c,x,y,z,w,h,d,p);
  const col = (c,x,y,z,r,h,p) => shape(columnGeo,c,x,y,z,r,h,r,p);
  const shadowMat = new THREE.MeshBasicMaterial({color:'#24362b',transparent:true,opacity:.19,depthWrite:false});
  function shadow(x,z,rx,rz) {
    const mesh=new THREE.Mesh(discGeo,shadowMat); mesh.rotation.x=-Math.PI/2; mesh.scale.set(rx,rz,1); mesh.position.set(x,.032,z); scene.add(mesh); return mesh;
  }
  function beam(color,start,end,width,parent=scene) {
    const delta = new THREE.Vector3(...end).sub(new THREE.Vector3(...start));
    const mesh = box(color,(start[0]+end[0])/2,(start[1]+end[1])/2,(start[2]+end[2])/2,width,delta.length(),width,parent);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize()); return mesh;
  }
  function label(text,sub,x,y,z,w,background='#233e31') {
    const art=document.createElement('canvas'); art.width=512; art.height=160;
    const pen=art.getContext('2d');
    pen.fillStyle=background; pen.fillRect(0,0,512,160); pen.strokeStyle='#e7bc77'; pen.lineWidth=4; pen.strokeRect(9,9,494,142);
    pen.textAlign='center'; pen.fillStyle='#f7dfad'; pen.font='700 50px Georgia'; pen.fillText(text,256,78,475);
    pen.font='700 23px system-ui'; pen.fillText(sub,256,118,450);
    const texture = new THREE.CanvasTexture(art); texture.colorSpace=THREE.SRGBColorSpace;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.3125),new THREE.MeshBasicMaterial({map:texture}));
    mesh.position.set(x,y,z); scene.add(mesh);
    return mesh;
  }

  function flat(color,x,z,rx,rz,y=.015){ const mesh=shape(discGeo,color,x,y,z,rx,rz,1); mesh.rotation.x=-Math.PI/2; return mesh; }

  function batchStatic(parent=scene){
    const repeated=new Map();
    for(const object of parent.children){
      if(!object.isMesh||![boxGeo,orbGeo,faceGeo,columnGeo,discGeo].includes(object.geometry)||object.material.transparent)continue;
      const key=`${object.geometry.id}/${object.material.id}`;
      if(!repeated.has(key))repeated.set(key,[]);
      repeated.get(key).push(object);
    }
    for(const batch of repeated.values()){
      if(batch.length<3)continue;
      const instances=new THREE.InstancedMesh(batch[0].geometry,batch[0].material,batch.length);
      batch.forEach((object,index)=>{object.updateMatrix();instances.setMatrixAt(index,object.matrix);});
      parent.remove(...batch);parent.add(instances);
    }
  }
  return {box,orb,soft,col,shadow,beam,label,shape,mat,faceGeo,flat,blocks,rand,wood,trim,teal,red,batchStatic};
}
