import * as THREE from '../../../vendor/three.module.min.js';

import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,ball,mesh,cyl}=createModel();
  ball('#c24336',0,0,0,.86,.71,.86);
  for(let bar=0;bar<9;bar++){
    const ring=mesh(new THREE.TorusGeometry(.855,.022,7,35),'#e17a50'); ring.rotation.y=bar*Math.PI/9;ring.scale.y=.825;
  }
  cyl('#c68948',0,.62,0,.43,.15);cyl('#e5ab59',0,-.62,0,.36,.13);
  cyl('#e5ab59',0,-.91,0,.045,.54);
  for(let fringe=0;fringe<9;fringe++){
    const phase=fringe*Math.PI*2/9; cyl('#f1b75b',Math.cos(phase)*.077,-1.035,Math.sin(phase)*.077,.014,.30);
  }
  return group;
}
