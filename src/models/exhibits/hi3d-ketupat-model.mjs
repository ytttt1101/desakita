import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group,box,tube}=createModel();
  box('#669348',0,0,0,1.38,1.38,1.38);
  for(const side of [-1,1]) for(let row=0;row<5;row++) for(let column=0;column<5;column++){
    const tone=(row+column)%2?'#c3c967':'#84a957';
    box(tone,(column-2)*.27,(row-2)*.27,side*.701,.27,.265,.042);
    box(tone,side*.701,(row-2)*.27,(column-2)*.27,.042,.265,.27);
    box(tone,(column-2)*.27,side*.701,(row-2)*.27,.27,.042,.265);
  }
  tube('#aebf65',[[.66,.64,-.04],[.93,.91,-.06],[1.21,.92,.02],[1.37,.7,.03]],.055);
  tube('#729447',[[-.61,-.64,.05],[-.76,-1,.14],[-.88,-1.26,.12]],.06);
  group.rotation.z=Math.PI/4;
  return group;
}
