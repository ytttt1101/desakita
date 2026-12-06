import * as THREE from '../../vendor/three.module.min.js';
import {newYearMarket} from '../content/hi3d-new-year-stop.mjs';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';
import {buildMandarin,buildOrnament} from '../models/exhibits/hi3d-market-model.mjs';
import {displays,stalls} from './hi3d-village-layout.mjs';

export function buildNewYearMarket(scene,kit,lantern){
  const {x,z}=newYearMarket;
  const {box,beam,label,shadow,col,blocks}=kit;
  const red='#a8333a',dark='#342b2c',gold='#e1b66c';
  const stall=new THREE.Group();stall.position.set(x,0,z);scene.add(stall);
  shadow(x,z,2,1.13);
  box(dark,0,.18,0,3.42,.24,1.3,stall);
  box(red,0,.74,0,3.29,1.05,1.22,stall);
  box('#f1d4a1',0,1.32,.02,3.45,.16,1.52,stall);
  for(const side of [-1,1]){
    box(red,side*1.5,2.06,-.46,.25,1.37,.25,stall);
    box(dark,side*1.54,2.14,.61,.34,.56,.30,stall);
    box(gold,side*1.54,2.14,.771,.29,.44,.026,stall);
    for(const rail of [-1,0,1]){
      box(dark,side*1.54+rail*.093,2.14,.789,.021,.42,.026,stall);
      box(dark,side*1.54,2.14+rail*.14,.789,.255,.023,.026,stall);
    }
    box(gold,side*1.12,.77,.625,.67,.70,.035,stall);
    box(red,side*1.12,.77,.652,.60,.63,.033,stall);
    for(let fret=0;fret<4;fret++){
      const height=.55+fret*.14;
      box(gold,side*1.12,height,.676,.47,.018,.026,stall);
      box(gold,side*1.12+side*(fret%2?.12:-.12),height+.06,.676,.02,.13,.026,stall);
    }
    lantern(x+side*1.46,2.59,z-.10,.19);
    col(dark,x+side*1.28,.07,z+.39,.12,.13);
  }
  for(let panel=0;panel<8;panel++){
    const horizontal=(panel-3.5)*.44;
    box(panel%2?'#aa4438':'#cc684d',horizontal,2.77,.07,.44,.09,1.58,stall).rotation.x=.29;
    box(dark,horizontal-.218,2.79,.08,.04,.09,1.62,stall).rotation.x=.29;
  }
  box(dark,0,3.20,-.41,3.66,.28,.29,stall);
  box(gold,0,3.34,-.41,3.7,.055,.34,stall);
  label('LANTERN MARKET','MANDARINS & FESTIVE DECOR',x,3.19,z-.24,2.72,'#8d2e33');
  label('福','NEW YEAR',x,.77,z+.685,.49,'#a32d36');
  col('#876446',x+.58,1.435,z+.47,.51,.09);
  const oranges=buildMandarin();oranges.scale.setScalar(.50);oranges.position.set(.58,1.73,.47);stall.add(oranges);
  const ornament=buildOrnament();ornament.scale.setScalar(.51);ornament.position.set(-1.03,2.26,.81);stall.add(ornament);
  beam(gold,[x-1.03,2.82,z+.80],[x-1.03,2.95,z+.60],.026);
  mountDisplay(stall,'mandarin',{size:[1.12,.62,.68],at:[.58,1.48,.48],replace:[oranges]});
  mountDisplay(stall,'ornament',{size:[.64,1.30,.55],at:[-1.03,1.58,.81],replace:[ornament]});
  blocks.push([x-1.78,x+1.78,z-.88,z+.85]);
}

export function decorateWorkshopAndStalls(kit){
  const {box,col,orb,beam,label,blocks}=kit;
  const gold='#dfb571',teal='#386e61',wood='#654230';
  const kiteX=displays.wau.x,kiteZ=displays.wau.z-.22;
  const textileX=displays.batik.x;
  const canopyX=(kiteX+textileX)/2;
  box('#93614b',canopyX,3.30,kiteZ-.12,5.52,.13,1.45).rotation.x=.24;
  for(let stripe=0;stripe<12;stripe++)box(stripe%2?'#536d69':'#f3d9ab',canopyX+(stripe-5.5)*.46,3.325,kiteZ-.10,.46,.128,1.48).rotation.x=.24;
  for(const post of [textileX-1.03,kiteX+1.27])box(wood,post,1.64,kiteZ-.28,.12,3.26,.15);
  label('BATIK & WAU','BENGKEL KRAF',canopyX,3.42,kiteZ+.66,2.73,'#376253');
  for(const side of [-1,1]){
    box(wood,kiteX+side*1.27,1.64,kiteZ,.12,3.26,.15);
    box(teal,kiteX+side*1.27,2.98,kiteZ,.205,.25,.22);
    beam(gold,[kiteX+side*1.24,2.63,kiteZ],[kiteX+side*.90,3.10,kiteZ],.055);
  }
  box(teal,kiteX,3.15,kiteZ,2.85,.19,.45);
  for(let stitch=-5;stitch<=5;stitch++){
    box(gold,kiteX+stitch*.225,3.09,kiteZ+.233,.10,.105,.025).rotation.z=Math.PI/4;
  }
  blocks.push([kiteX-1.42,kiteX+1.42,kiteZ-.21,kiteZ+.11]);
  const {ketupat,murukku,angpau}=stalls;
  label('KETUPAT','MALAY FOOD STALL',ketupat.x,3.03,ketupat.z+.84,2.46,'#355c45');
  label('MURUKKU','INDIAN SNACK STALL',murukku.x,3.04,murukku.z+.82,2.47,'#69384e');
  label('ANG PAU','LANTERN COURTYARD',angpau.x,3.02,angpau.z+.78,2.47,'#952f3c');
  for(let motif=-5;motif<=5;motif++){
    const sx=ketupat.x+motif*.24;
    for(const offset of [-1,1])box(offset<0?'#59a16e':'#e0c379',sx,.76+offset*.095,ketupat.z+.716,.12,.12,.035).rotation.z=Math.PI/4;
    const mx=murukku.x+motif*.245;
    for(let petal=0;petal<5;petal++){
      const phase=petal*Math.PI*2/5;
      orb(petal%2?'#eda854':'#ffcc76',mx+Math.cos(phase)*.078,.78+Math.sin(phase)*.078,murukku.z+.718,.052,.055,.025);
    }
    orb('#e35b56',mx,.78,murukku.z+.757,.036,.038,.020);
  }
  for(const side of [-1,1]){
    for(let bead=0;bead<8;bead++)orb(bead%3?'#e9ac52':'#f5d48e',murukku.x+side*1.52,2.45-bead*.105,murukku.z+.89,.076,.065,.06);
    col('#be5145',murukku.x+side*1.52,1.67,murukku.z+.89,.061,.12);
  }
}
