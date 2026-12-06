import * as THREE from '../../vendor/three.module.min.js';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';

export function createStalls(scene,kit){
  const {box,shadow,col,orb,wood,trim,blocks}=kit;
  function stall(x,z,accent,wares){
    const group=new THREE.Group(); group.position.set(x,0,z); scene.add(group);
    shadow(x,z,1.9,1.13);
    box(wood,0,.68,0,3.15,1.36,1.28,group); box('#ad7448',0,.73,.655,2.87,1.04,.06,group);
    for(let bar=-6;bar<=6;bar++) box(trim,bar*.212,.71,.69,.032,.98,.045,group);
    box(trim,0,1.41,.02,3.36,.17,1.52,group);
    for(const side of [-1,1]) for(const depth of [-.62,.62]) box(wood,side*1.52,2.1,depth,.13,1.55,.13,group);
    for(let strip=0;strip<10;strip++){
      const panel=box(strip%2 ? accent : '#f0d5a0',-1.55+strip*.345,2.78,0,.345,.07,1.9,group); panel.rotation.x=.23;
      box(strip%2 ? accent : '#f0d5a0',-1.55+strip*.345,2.51,.89,.344,.27,.07,group);
    }
    const goods=new THREE.Group();group.add(goods);
    for(let count=0;count<10;count++){
      const xpos=-1.24+(count%5)*.62;
      const depth=-.22+Math.floor(count/5)*.52;
      if(wares==='ketupat'){
        const parcel=box(count%3?'#91ae5d':'#517f4d',xpos,1.64,depth,.29,.29,.29,goods); parcel.rotation.set(.12,.28,.77);
        box('#cccd78',xpos,1.64,depth+.175,.075,.32,.022,goods).rotation.z=.77;
        box('#c3c881',xpos,1.64,depth+.18,.26,.045,.022,goods).rotation.z=.77;
      }else if(wares==='angpau'){
        box('#b83237',xpos,1.54,depth,.30,.035,.43,group).rotation.y=.18;
        box('#ffcf73',xpos,1.565,depth,.085,.012,.095,group).rotation.y=.75;
      }else if(wares==='snacks'){
        col('#b89a64',xpos,1.53,depth,.23,.055,group);
        for(let bit=0;bit<20;bit++){
          const angle=bit*.67,radius=.018+bit*.008;
          orb('#d69651',xpos+Math.cos(angle)*radius,1.59,depth+Math.sin(angle)*radius,.027,.023,.028,group);
        }
      }
    }
    if(wares==='ketupat')mountDisplay(group,'ketupat',{size:[.83,1.07,.58],at:[-.25,1.49,.44],replace:[goods]});
    blocks.push([x-1.75,x+1.75,z-.94,z+1]);
  }
  return stall;
}
