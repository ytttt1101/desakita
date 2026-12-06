import * as THREE from '../../vendor/three.module.min.js';

export const defaultCameraPitch=.44;

export function clampCameraPitch(pitch){
  return THREE.MathUtils.clamp(pitch,.10,1.17);
}

export function clampCameraZoom(zoom){
  return THREE.MathUtils.clamp(zoom,.68,2.2);
}

export function createCameraRig(camera,state){
  const target=new THREE.Vector3(), view=new THREE.Vector3();
  let snapped=true;
  function positionCamera(dt){
    if(state.playing){
      const radius=(camera.aspect<.83?12.6:11.1)/Math.cos(defaultCameraPitch);
      const bearingX=Math.sin(state.angle),bearingZ=Math.cos(state.angle);
      const distance=radius*Math.cos(state.pitch);
      target.set(state.x-bearingX,1.55,state.z-bearingZ);
      view.set(target.x+bearingX*distance,target.y+radius*Math.sin(state.pitch),target.z+bearingZ*distance);
    }else if(camera.aspect<.83){
      target.set(0,1,-1); view.set(8,47,71);
    }else{
      target.set(-7.7,1,-1); view.set(10,50,60);
    }
    view.sub(target).multiplyScalar(state.zoom??1).add(target);
    if(snapped){camera.position.copy(view);snapped=false;}else camera.position.lerp(view,1-Math.exp(-dt*8));
    camera.lookAt(target); camera.updateMatrixWorld();
  }
  function snap(){snapped=true;}
  return {positionCamera,snap};
}
