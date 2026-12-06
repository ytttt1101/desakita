import * as THREE from '../../../vendor/three.module.min.js';

import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,mesh,ball}=createModel();
  const profile=new THREE.Shape(); profile.moveTo(-1.89,0);profile.quadraticCurveTo(-1.53,-.63,0,-.66);profile.quadraticCurveTo(1.53,-.63,1.89,0);profile.quadraticCurveTo(1.53,.63,0,.66);profile.quadraticCurveTo(-1.53,.63,-1.89,0);
  const hole=(x,y,radius)=>{const cut=new THREE.Path();cut.absarc(x,y,radius,0,Math.PI*2,true);profile.holes.push(cut);};
  hole(-1.47,0,.23);hole(1.47,0,.23);
  for(let index=0;index<7;index++)for(const side of [-1,1])hole((index-3)*.33,side*.26,.132);
  mesh(new THREE.ExtrudeGeometry(profile,{depth:.14,bevelEnabled:false,curveSegments:16}),'#b77847').rotation.x=-Math.PI/2;
  ball('#654331',0,-.032,0,1.76,.13,.56);
  for(let index=0;index<7;index++)for(const side of [-1,1]){
    for(let seed=0;seed<4;seed++)ball(seed%2?'#ecd0a1':'#788a6a',(index-3)*.33+Math.cos(seed*1.58)*.05,.055,side*.26+Math.sin(seed*1.58)*.05,.033,.033,.033);
  }
  return group;
}
