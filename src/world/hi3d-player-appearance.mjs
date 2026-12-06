import * as THREE from '../../vendor/three.module.min.js';
import {loadCharacterModel} from './hi3d-character-model.mjs';
import {avatarHeight} from '../content/hi3d-avatars.mjs';

export function createPlayerAppearance(playerGroup){
  const fallback=playerGroup.children.slice();
  const display=new THREE.Group();
  playerGroup.add(display);
  const cache=new Map();
  let active;
  let wardrobe;

  async function loadAvatar(file){
    const {model,animations}=await loadCharacterModel(file,avatarHeight);
    const idleClip=THREE.AnimationClip.findByName(animations,'Idle');
    const walkClip=THREE.AnimationClip.findByName(animations,'Walk');
    if(!idleClip||!walkClip||!model.getObjectByProperty('isSkinnedMesh',true))throw Error('Avatar rig or walk animation is missing');
    const mixer=new THREE.AnimationMixer(model);
    const idle=mixer.clipAction(idleClip).play();
    const walk=mixer.clipAction(walkClip).play();
    walk.paused=true;
    walk.weight=0;
    return {model,mixer,idle,walk,walkDuration:walkClip.duration};
  }

  function load(file){
    if(!cache.has(file))cache.set(file,loadAvatar(file).catch(error=>{
      cache.delete(file);
      throw error;
    }));
    return cache.get(file);
  }

  return {
    load,
    show(avatar){
      display.clear();
      display.add(avatar.model);
      active=avatar;
      fallback.forEach(part=>{part.visible=false;});
    },
    async dress(avatar,id,outfit){
      if(!avatar.outfits&&outfit==='original')return true;
      wardrobe??=import('../models/hi3d-wardrobe-fit.mjs');
      const {createOutfitController}=await wardrobe;
      avatar.outfits??=createOutfitController(avatar.model,id);
      return avatar.outfits.apply(outfit);
    },
    pose(dt,phase,weight){
      if(!active)return;
      active.walk.time=phase*active.walkDuration;
      active.walk.weight=weight;
      active.idle.weight=1-weight;
      active.mixer.update(dt);
    }
  };
}
