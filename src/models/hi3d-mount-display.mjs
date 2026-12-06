import * as THREE from '../../vendor/three.module.min.js';
import {loadExhibitGLB} from './hi3d-load-exhibit.mjs';
import {photoExhibits} from './hi3d-photo-exhibits.mjs';

export function mountDisplay(parent,id,{size,at=[0,0,0],rotation,replace=[]}){
  const asset=photoExhibits[id];
  if(!asset?.villageFile)return;
  loadExhibitGLB(asset.villageFile).then(model=>{
    model.rotation.set(...(rotation??asset.orientation??[0,0,0]));
    const bounds=new THREE.Box3().setFromObject(model);
    const extent=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
    const scale=Math.min(...size.map((limit,axis)=>limit?limit/extent.getComponent(axis):Infinity));
    if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid exhibit bounds');
    const mount=new THREE.Group();mount.scale.setScalar(scale);
    mount.position.set(at[0]-center.x*scale,at[1]-bounds.min.y*scale,at[2]-center.z*scale);
    mount.add(model);parent.add(mount);
    for(const child of replace)child.visible=false;
  }).catch(error=>console.warn(`Could not load village display: ${id}`,error));
}
