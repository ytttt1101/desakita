import {modelFactories} from './hi3d-exhibit-models.mjs';
import {photoExhibits} from './hi3d-photo-exhibits.mjs';

export async function loadExhibitGLB(file){
  const {GLTFLoader}=await import('../../vendor/loaders/GLTFLoader.js');
  const url=new URL(`../../assets/exhibits/${file}`,import.meta.url);
  const {scene}=await new GLTFLoader().loadAsync(url.href);
  if(!scene.getObjectByProperty('isMesh',true))throw Error('The exhibit has no visible mesh');
  return scene;
}

export async function loadExhibit(id){
  const asset=photoExhibits[id];
  if(asset){
    try{
      const scene=await loadExhibitGLB(asset.file);
      scene.rotation.set(...(asset.rotation??asset.orientation??[0,0,0]));
      return {model:scene,detail:'photo',credit:asset.credit};
    }catch(error){
      console.warn(`Could not load detailed exhibit: ${id}`,error);
    }
  }
  if(!modelFactories[id])throw Error('Detailed preview unavailable');
  const {buildModel}=await modelFactories[id]();
  return {model:buildModel(),detail:asset?'fallback':'illustrated'};
}
