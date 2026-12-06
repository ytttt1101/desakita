import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,cyl,tube}=createModel();
  cyl('#e1bd7d',0,-.15,0,1.31,.10);cyl('#8e6746',0,-.11,0,1.12,.014);
  for(let snack=0;snack<3;snack++){
    const walk=[];
    for(let step=0;step<55;step++){
      const phase=step*.27, radius=.047+step*.009;
      walk.push([Math.cos(phase)*radius+Math.cos(snack*2.1)*.53,.02+snack*.06,Math.sin(phase)*radius+Math.sin(snack*2.1)*.53]);
    }
    tube(['#d39752','#db9d56','#e3aa61'][snack],walk,.079);
  }
  return group;
}
