import * as THREE from '../../vendor/three.module.min.js';
import {entrance} from './hi3d-village-layout.mjs';

export function spawnCharacters(scene,kit,stops){
  const {box,soft,col,flat,shadow}=kit;
  function character(x,z,look){
    const group=new THREE.Group(); group.position.set(x,0,z); scene.add(group);
    const [skin,top,bottom,hair,style]=look;
    const feet=[];
    for(const side of [-1,1]){
      const leg=new THREE.Group(); leg.position.set(side*.16,.62,0); group.add(leg); feet.push(leg);
      box(bottom,0,-.25,0,.20,.49,.23,leg); soft('#392b27',0,-.53,.065,.13,.09,.19,leg);
    }
    soft(top,0,.91,0,.34,.43,.24,group);
    const arms=[];
    for(const side of [-1,1]){
      const arm=new THREE.Group(); arm.position.set(side*.29,1.17,0); group.add(arm); arms.push(arm);
      const sleeve=soft(top,side*.057,-.18,0,.113,.25,.12,arm); sleeve.rotation.z=side*.15;
      soft(skin,side*.095,-.39,.02,.086,.10,.087,arm);
    }
    soft(skin,0,1.52,.02,.255,.298,.228,group);
    soft(hair,0,1.66,-.047,.256,.207,.235,group);
    if(style==='tudung'){
      soft(top,0,1.55,-.097,.29,.35,.224,group); soft(skin,0,1.55,.06,.197,.224,.195,group); soft(top,0,1.27,.007,.258,.13,.19,group);
    }else if(style==='songkok'){
      col(hair,0,1.77,0,.242,.158,group);
      box('#dbb66e',0,.71,.151,.49,.16,.115,group);
    }else if(style==='sari'){
      const sash=box('#f5bc71',0,.95,.227,.10,.62,.04,group); sash.rotation.z=-.62;
      for(const side of [-1,1]) soft('#ffca66',side*.235,1.43,.041,.045,.06,.036,group);
    }else if(style==='jacket'){
      for(let knot=0;knot<3;knot++) box('#f3b374',0,1.13-knot*.14,.235,.145,.026,.023,group);
    }
    for(const side of [-1,1]) soft('#2c211b',side*.084,1.56,.221,.024,.024,.017,group);
    return {group,feet,arms};
  }
  const looks=[['#a8674d','#39806d','#416359','#392f28','tudung'],['#9d6146','#b77243','#634c44','#3f3532','songkok'],['#8b5442','#aa5489','#7b3f69','#392922','sari'],['#d39469','#b84e45','#534b40','#362721','jacket'],['#986046','#cb8d56','#59483a','#352926','jacket'],['#c88962','#c33c42','#4b3840','#352822','jacket']];
  const hosts=stops.map((stop,index)=>{
    flat(stop.accent,stop.x,stop.z,.65,.65,.05);
    const visitor=character(stop.x,stop.z,looks[index]); visitor.group.rotation.y=stop.x*.04; return visitor;
  });
  const player=character(entrance.x,entrance.z,['#bb7c55','#e4bb68','#476c68','#422e24','player']);
  player.group.rotation.y=Math.PI;
  const playerShadow=shadow(entrance.x,entrance.z,.47,.31);
  return {hosts,player,playerShadow};
}
