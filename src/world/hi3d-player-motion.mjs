import {onDryLand,villageBounds} from './hi3d-village-layout.mjs';

export const walkSpeed=2.8;
export const walkCycleDistance=1.98*2*.142/.54;

export function canWalk(blocks,x,z){
  return Math.abs(x)<villageBounds.x&&z>villageBounds.far&&z<villageBounds.near&&onDryLand(x,z)&&!blocks.some(([left,right,back,front])=>x>left-.26&&x<right+.26&&z>back-.26&&z<front+.26);
}

export function movePlayer(state,dt,keys,blocks){
    let stepX=0,stepZ=0;
    if(state.playing){
      const horizontal=Number(keys.has('right'))-Number(keys.has('left'));
      const forward=Number(keys.has('up'))-Number(keys.has('down'));
      if(horizontal||forward){
        const step=dt*walkSpeed/Math.hypot(horizontal,forward);
        stepX=(Math.cos(state.angle)*horizontal-Math.sin(state.angle)*forward)*step;
        stepZ=(-Math.sin(state.angle)*horizontal-Math.cos(state.angle)*forward)*step;
        if(canWalk(blocks,state.x+stepX,state.z)) state.x+=stepX; else stepX=0;
        if(canWalk(blocks,state.x,state.z+stepZ)) state.z+=stepZ; else stepZ=0;
      }
    }
  return {stepX,stepZ};
}

export function posePlayer(state,player,playerShadow,dt,stepX,stepZ){
    const travel=Math.hypot(stepX,stepZ);
    if(travel){
      const turn=Math.atan2(stepX,stepZ)-player.group.rotation.y;
      player.group.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*20));
      state.walkPhase=(state.walkPhase+travel/walkCycleDistance)%1;
    }
    state.walkWeight+=((travel?1:0)-state.walkWeight)*(1-Math.exp(-dt*16));
    const gait=Math.sin(state.walkPhase*Math.PI*2)*.49*state.walkWeight;
    player.feet.forEach((leg,index)=>leg.rotation.x=gait*(index?1:-1));
    player.arms.forEach((arm,index)=>arm.rotation.x=-gait*(index?1:-1));
    player.group.position.set(state.x,0,state.z); playerShadow.position.set(state.x,.032,state.z);
}
