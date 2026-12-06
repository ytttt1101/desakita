import {createPrimitives} from './hi3d-primitives.mjs';
import {createStalls} from './hi3d-buildings.mjs';
import {buildCulturalHouses} from './hi3d-cultural-houses.mjs';
import {buildTimberHouse} from './hi3d-timber-houses.mjs';
import {buildHomeYard} from './hi3d-home-yard.mjs';
import {buildGround,buildLandscape} from './hi3d-landscape.mjs';
import {buildCraftDisplays,buildKolamDisplay} from './hi3d-craft-district.mjs';
import {createFestivalDecor,buildSquareDecor} from './hi3d-festival-decor.mjs';
import {buildLionStage} from './hi3d-lantern-courtyard.mjs';
import {buildNewYearMarket,decorateWorkshopAndStalls} from './hi3d-market-stalls.mjs';
import {buildVillageDesign} from './hi3d-village-design.mjs';
import {buildOuterDistricts} from './hi3d-outer-districts.mjs';
import {cookingSpot,futureStalls,houses,stalls} from './hi3d-village-layout.mjs';

export function buildVillage(scene){
  const kit=createPrimitives(scene);
  const stall=createStalls(scene,kit);
  const {lantern,lanterns}=createFestivalDecor(scene,kit);
  const {label,orb,col,beam,flat,blocks}=kit;
  const {ripples}=buildGround(scene,kit);
  buildTimberHouse(scene,kit,houses.character);
  buildTimberHouse(scene,kit,houses.malay,true);
  const animateYard=buildHomeYard(scene,kit);
  buildCulturalHouses(scene,kit,houses,lantern);
  buildCraftDisplays(kit,scene);
  const {lion,lionHead}=buildLionStage(scene,kit,lantern);
  stall(stalls.ketupat.x,stalls.ketupat.z,'#78a372','ketupat');
  stall(stalls.murukku.x,stalls.murukku.z,'#99586d','snacks');
  stall(stalls.angpau.x,stalls.angpau.z,'#a9433e','angpau');
  futureStalls.forEach(({x,z,accent},index)=>{
    stall(x,z,accent,'empty');
    label(`GERAI ${String(index+1).padStart(2,'0')}`,'RESERVED STALL',x,2.56,z+.96,1.72,'#604334');
    orb('#ffd28c',x-1.19,2.38,z+.66,.12,.17,.12);
    orb('#ffd28c',x+1.19,2.38,z+.66,.12,.17,.12);
  });
  decorateWorkshopAndStalls(kit);
  buildNewYearMarket(scene,kit,lantern);
  for(const side of [-1,1])lantern(stalls.angpau.x+side*1.35,2.27,stalls.angpau.z+.69,.21);
  buildKolamDisplay(kit);
  const {x,z}=cookingSpot;
  flat('#ae8766',x,z,1.22,.93,.016);
  for(let stone=0;stone<10;stone++){
    const angle=stone*Math.PI/5;
    orb('#796657',x+Math.cos(angle)*.62,.105,z+Math.sin(angle)*.58,.20,.17,.16);
  }
  for(const side of [-1,1])beam('#76513a',[x+side*.66,0,z-.3],[x,2.1,z+.02],.10);
  beam('#76513a',[x,0,z+.70],[x,2.1,z+.02],.10);
  beam('#65493c',[x,2.02,z+.022],[x,.98,z+.022],.033);
  orb('#494240',x,.88,z,.50,.28,.44);
  col('#71615a',x,1.00,z,.51,.075);
  orb('#da7041',x,.19,z,.29,.23,.28);
  orb('#ffbc59',x+.08,.31,z+.05,.13,.27,.12);
  label('DAPUR KAMPUNG','COOKING SPOT',x,1.66,z+.19,1.42,'#69483a');
  blocks.push([x-.83,x+.83,z-.73,z+.82]);
  buildLandscape(kit,scene);
  const flags=buildSquareDecor(scene,kit,lantern);
  const animateRiver=buildVillageDesign(scene,kit,lantern);
  buildOuterDistricts(scene,kit);
  kit.batchStatic();
  return {kit,lion,lionHead,flags,lanterns,ripples,animateYard,animateRiver};
}
