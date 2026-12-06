import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,cyl,ball}=createModel();
  cyl('#976a54',0,-.10,0,1.5,.19);
  for(let petal=0;petal<8;petal++){
    const angle=petal*Math.PI/4;
    for(let bead=0;bead<37;bead++){
      const phase=bead*Math.PI*2/36, along=.70+Math.cos(phase)*.56, cross=Math.sin(phase)*.195;
      ball(['#f3d686','#de8ca9','#f8e6c3','#89bd9a'][petal%4],Math.cos(angle)*along-Math.sin(angle)*cross,.017,Math.sin(angle)*along+Math.cos(angle)*cross,.038,.021,.038);
    }
  }cyl('#e1b17e',0,.019,0,.14,.026);
  return group;
}
