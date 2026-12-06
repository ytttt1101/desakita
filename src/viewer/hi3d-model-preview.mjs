import * as THREE from '../../vendor/three.module.min.js';

let previewRenderer;
export function disposePreviewModel(model){
  const geometries=new Set(),materials=new Set(),textures=new Set(),bitmaps=new Set();
  model.traverse(object=>{
    if(object.geometry)geometries.add(object.geometry);
    if(object.material)for(const material of [].concat(object.material))materials.add(material);
  });
  for(const material of materials){
    for(const value of Object.values(material))if(value?.isTexture)textures.add(value);
    material.dispose();
  }
  for(const texture of textures){
    if(typeof texture.image?.close==='function')bitmaps.add(texture.image);
    texture.dispose();
  }
  for(const bitmap of bitmaps)bitmap.close();
  for(const geometry of geometries)geometry.dispose();
}

export function mountPreview(canvas,id,model,{dispose=()=>disposePreviewModel(model),pitch:initialPitch,frameHeight}={}){
  if(!previewRenderer) previewRenderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  const renderer=previewRenderer;
  renderer.setClearColor('#25382e',1);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  const scene=new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#fff6e5','#889786',1.75));
  const lamp=new THREE.DirectionalLight('#ffebd1',2.15);lamp.position.set(-3,5,5);scene.add(lamp);
  const rim=new THREE.DirectionalLight('#c2dccb',1.15);rim.position.set(4,3,-4);scene.add(rim);
  const rig=new THREE.Group(); scene.add(rig); rig.add(model);
  const camera=frameHeight?new THREE.OrthographicCamera(-1,1,1,-1,.05,100):new THREE.PerspectiveCamera(37,1,.05,100);
  const exhibitDiameter=3.6;
  if(frameHeight){
    rig.position.y=-frameHeight/2;
  }else{
    rig.updateMatrixWorld(true);
    const bounds=new THREE.Box3().setFromObject(model), size=bounds.getSize(new THREE.Vector3());
    const extent=Math.max(size.x,size.y,size.z);
    if(!Number.isFinite(extent)||extent<=0)throw Error('The exhibit has invalid bounds');
    const scale=exhibitDiameter/extent;
    rig.scale.setScalar(scale);rig.position.copy(bounds.getCenter(new THREE.Vector3())).multiplyScalar(-scale);
  }
  let yaw=-.4, pitch=initialPitch??({kolam:1.05,congkak:1.05,murukku:.73,lion:.23,wau:.06,ketupat:.05,ornament:.05,mandarin:.38}[id]??.23), drag=null;
  const output=canvas.getContext('2d');
  function paint(){
    const width=canvas.clientWidth,height=canvas.clientHeight;
    if(!width||!height)return;
    renderer.setSize(width,height,false);canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height;
    const aspect=width/height;
    let distance;
    if(camera.isOrthographicCamera){
      const halfHeight=frameHeight/(2*.94)*Math.max(1,.64/aspect);
      camera.top=halfHeight;camera.bottom=-halfHeight;
      camera.right=halfHeight*aspect;camera.left=-camera.right;
      distance=frameHeight*3;
    }else{
      camera.aspect=aspect;
      const halfAngle=THREE.MathUtils.degToRad(camera.fov/2);
      const frameAngle=Math.min(halfAngle,Math.atan(Math.tan(halfAngle)*aspect));
      distance=exhibitDiameter/(2*Math.sin(frameAngle))*1.05;
    }
    camera.updateProjectionMatrix();
    camera.position.set(Math.sin(yaw)*Math.cos(pitch)*distance,Math.sin(pitch)*distance,Math.cos(yaw)*Math.cos(pitch)*distance);camera.lookAt(0,0,0);
    renderer.render(scene,camera);output.drawImage(renderer.domElement,0,0);
  }
  canvas.onpointerdown=event=>{canvas.setPointerCapture(event.pointerId);drag=[event.clientX,event.clientY];};
  canvas.onpointermove=event=>{if(drag){yaw-=(event.clientX-drag[0])*.015;pitch=Math.max(-1.2,Math.min(1.25,pitch+(event.clientY-drag[1])*.012));drag=[event.clientX,event.clientY];paint();}};
  canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
  canvas.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;event.preventDefault();yaw+=event.key==='ArrowLeft'?.22:event.key==='ArrowRight'?-.22:0;pitch=Math.max(-1.2,Math.min(1.25,pitch+(event.key==='ArrowUp'?.18:event.key==='ArrowDown'?-.18:0)));paint();};
  const observer=new ResizeObserver(paint);observer.observe(canvas);paint();
  return ()=>{
    observer.disconnect();
    canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=canvas.onkeydown=null;
    dispose();
  };
}
