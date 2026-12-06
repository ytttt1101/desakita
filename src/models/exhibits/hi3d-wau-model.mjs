import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,flat,tube,ball}=createModel();
  flat('#be5140',form=>{form.moveTo(0,1);form.quadraticCurveTo(-.5,1,-1.59,.56);form.quadraticCurveTo(-1.11,-.07,0,.23);form.quadraticCurveTo(1.11,-.07,1.59,.56);form.quadraticCurveTo(.5,1,0,1);});
  flat('#d4a54d',form=>{form.moveTo(0,.22);form.quadraticCurveTo(.44,-.29,1.07,-.23);form.quadraticCurveTo(.91,-.97,0,-1.14);form.quadraticCurveTo(-.91,-.97,-1.07,-.23);form.quadraticCurveTo(-.44,-.29,0,.22);},.011);
  flat('#345e54',form=>{form.moveTo(-.85,-.36);form.quadraticCurveTo(0,-.71,.85,-.36);form.quadraticCurveTo(0,-1.0,-.85,-.36);},.019);
  tube('#f7d585',[[0,-1.15,.036],[0,0,.041],[0,1.1,.038]],.021);
  tube('#f7d585',[[-1.53,.55,.035],[-.77,.66,.04],[0,.71,.04],[.77,.66,.04],[1.53,.55,.035]],.018);
  for(const center of [-1.10,-.71,-.34,.34,.71,1.10])for(let petal=0;petal<5;petal++){
    const angle=petal*Math.PI*2/5;
    ball('#ffe1a3',center+Math.cos(angle)*.065,.45+Math.sin(angle)*.063,.042,.035,.039,.015);
  }
  return group;
}
