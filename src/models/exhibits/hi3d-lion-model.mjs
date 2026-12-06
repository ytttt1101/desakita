import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,ball}=createModel();
  ball('#af3d34',0,-.3,-.68,.72,.51,1.1);ball('#df543d',0,.16,.48,.83,.67,.66);ball('#f3c976',0,.56,.59,.54,.30,.42);ball('#ffe8b0',0,-.27,.86,.68,.21,.35);
  for(const side of [-1,1]){
    ball('#f3b964',side*.73,.49,.36,.27,.34,.18);ball('#a73831',side*.74,.51,.5,.16,.18,.075);
    ball('#fff0cb',side*.43,.35,.93,.265,.27,.195);ball('#272623',side*.43,.35,1.104,.117,.123,.058);
    for(let trim=0;trim<5;trim++)ball(trim%2?'#e7a14d':'#f2cf7a',side*.56,-.23,-.24-trim*.26,.20,.20,.21);
  }ball('#ea9f58',0,.09,1.08,.30,.20,.20);
  return group;
}
