import * as THREE from '../../vendor/three.module.min.js';
import {hostHeight} from './hi3d-host-appearance.mjs';

export function createPicking(canvas,camera,state,points,faceGeo){
  const projected=new THREE.Vector3();
  function marker(stop){
    if(stop.y!==undefined)projected.set(stop.x,stop.y,stop.z);
    else projected.set(state.playing?stop.x:stop.signX, state.playing?(stop.markerY??(hostHeight+.18)):4.8, state.playing?(stop.markerZ??stop.z):stop.signZ);
    projected.project(camera);
    return {x:(projected.x*.5+.5)*100,y:(.5-projected.y*.5)*100,visible:projected.z<1&&Math.abs(projected.x)<.94&&Math.abs(projected.y)<.92};
  }
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  const hitboxes=points.map(point=>{
    const radius=point.id==='kolam'?1.65:point.id==='lion'?.92:point.id==='ornament'?.38:.50;
    const proxy=new THREE.Mesh(faceGeo); proxy.position.set(point.x,point.y-(point.id==='lion'?.59:.22),point.z);
    proxy.scale.set(radius,point.id==='kolam'?.45:point.id==='ornament'?.69:radius,radius);proxy.updateMatrixWorld();proxy.userData.exhibit=point;return proxy;
  });
  function aim(x,y){
    const rect=canvas.getBoundingClientRect();pointer.set((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);
  }
  function pick(x,y){
    aim(x,y);
    return ray.intersectObjects(hitboxes).find(hit=>Math.hypot(hit.object.position.x-state.x,hit.object.position.z-state.z)<8)?.object.userData.exhibit;
  }
  function pickCloset(x,y,wardrobe,room){
    aim(x,y);
    const first=ray.intersectObjects(room.children,true).find(hit=>hit.object.visible&&hit.object.parent?.visible);
    let object=first?.object;
    while(object){
      if(object===wardrobe)return true;
      object=object.parent;
    }
    return false;
  }
  return {marker,pick,pickCloset};
}
