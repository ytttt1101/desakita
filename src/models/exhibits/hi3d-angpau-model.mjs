import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,box,ball}=createModel();
  box('#bc3334',0,0,0,1.43,2.15,.065);box('#a72830',0,.79,-.041,1.34,.48,.01);
  for(const side of [-1,1]){
    box('#f2bb66',side*.623,0,.039,.024,1.93,.014);box('#f2bb66',0,side*.96,.039,1.25,.024,.014);
  }
  const stamp=box('#efb859',0,.08,.049,.59,.59,.014); stamp.rotation.z=Math.PI/4;
  ball('#b43137',0,.08,.065,.14,.14,.015);
  return group;
}
