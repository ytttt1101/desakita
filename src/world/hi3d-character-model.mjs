import * as THREE from '../../vendor/three.module.min.js';

export async function loadCharacterModel(file,height){
  const {GLTFLoader}=await import('../../vendor/loaders/GLTFLoader.js');
  const url=new URL(`../../assets/avatars/${file}`,import.meta.url);
  const {scene,animations}=await new GLTFLoader().loadAsync(url.href);
  const bounds=new THREE.Box3().setFromObject(scene);
  const size=bounds.max.y-bounds.min.y;
  if(!Number.isFinite(size)||size<=0)throw Error('Character has no usable geometry');
  const center=bounds.getCenter(new THREE.Vector3());
  const model=new THREE.Group();
  model.add(scene);
  model.scale.setScalar(height/size);
  scene.position.sub(new THREE.Vector3(center.x,bounds.min.y,center.z));
  return {model,animations};
}
