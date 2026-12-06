import * as THREE from '../../vendor/three.module.min.js';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';
import {stage} from './hi3d-village-layout.mjs';

export function buildLionStage(scene,kit,lantern){
  const {box,beam,label,soft,orb,col,shape,blocks,batchStatic}=kit;
  const {x:stageX,z:stageZ,width,depth,lanternX,lanternZ}=stage;
  const platform=new THREE.Group();platform.name='Expanded Lion Dance stage';platform.position.set(stageX,0,stageZ);scene.add(platform);
  const brass='#c79546',gold='#e1b66b',red='#a34436',timber='#6b4434';
  box('#71503d',0,.23,0,width,.46,depth,platform);
  for(let plank=0;plank<26;plank++){
    const step=width/26;
    box(plank%4?'#ae7c56':'#99694a',(plank+.5)*step-width/2,.487,0,step-.014,.072,depth,platform);
  }
  box('#ad4538',0,.532,.14,width*.51,.021,depth*.74,platform);
  for(const side of [-1,1]){
    box(gold,side*width*.24,.546,.14,.035,.012,depth*.73,platform);
    box(gold,0,.546,.14+side*depth*.35,width*.48,.012,.031,platform);
    for(let trim=0;trim<14;trim++)box(trim%2?'#bd894c':'#9c5036',side*(.42+trim*.33),.28,depth/2+.010,.237,.237,.05,platform).rotation.z=Math.PI/4;
  }
  for(let step=0;step<3;step++)box('#9b6a4a',0,.09+step*.061,depth/2+.62-step*.208,2.08,.18+step*.123,.213,platform);
  for(const side of [-1,1]){
    box(red,side*5.13,2.18,-2.65,.23,3.33,.25,platform);
    box(timber,side*5.13,.70,-2.65,.43,.39,.43,platform);
    beam(timber,[side*5.13,3.22,-2.65],[side*4.42,3.83,-2.65],.114,platform);
    lantern(stageX+side*4.76,2.88,stageZ+lanternZ,.36);
    lantern(stageX+side*lanternX,3.10,stageZ+lanternZ,.27);
    box('#853b31',side*4.35,1.84,-2.71,1.35,2.36,.109,platform);
    for(let rail=0;rail<6;rail++){
      const y=.91+rail*.37;
      beam('#b56b45',[side*3.72,y,-2.638],[side*4.98,y,-2.638],.051,platform);
      for(const x of [.20,.62,1.04])box('#cf9854',side*(3.72+x),y+.14,-2.622,.096,.096,.026,platform).rotation.z=Math.PI/4;
    }
  }
  beam(red,[-5.36,3.87,-2.65],[5.36,3.87,-2.65],.22,platform);
  beam(gold,[-5.16,4.05,-2.65],[5.16,4.05,-2.65],.065,platform);
  label('LION DANCE','LANTERN COURTYARD',stageX,3.81,stageZ-2.47,4.72,'#913c35');
  blocks.push([stageX-width/2,stageX+width/2,stageZ-depth/2,stageZ+depth/2]);
  blocks.push([stageX-1.06,stageX+1.06,stageZ+depth/2,stageZ+depth/2+.72]);

  const drumX=3.67,drumZ=.61;
  const barrel=new THREE.LatheGeometry([[.48,0],[.49,.04],[.57,.17],[.61,.40],[.59,.62],[.54,.81],[.50,.87]].map(([radius,y])=>new THREE.Vector2(radius,y)),32);
  shape(barrel,'#992f2a',drumX,1.04,drumZ,1,1,1,platform);
  for(const y of [1.075,1.85]){
    col(brass,drumX,y,drumZ,.525,.061,platform);
    for(let tack=0;tack<20;tack++){
      const angle=tack*Math.PI/10;
      orb(gold,drumX+Math.cos(angle)*.528,y,drumZ+Math.sin(angle)*.528,.025,.025,.025,platform);
    }
  }
  col('#e7cfa4',drumX,1.911,drumZ,.497,.065,platform);
  for(const side of [-1,1]){
    beam(timber,[drumX+side*.56,.553,drumZ-.39],[drumX-side*.40,1.05,drumZ-.39],.12,platform);
    beam(timber,[drumX+side*.56,.553,drumZ+.39],[drumX-side*.40,1.05,drumZ+.39],.12,platform);
    beam('#e3ae73',[drumX+side*.10,1.965,drumZ-.30],[drumX+side*.21,1.965,drumZ+.28],.031,platform);
  }
  const gongX=-4.00,gongZ=.36;
  for(const side of [-1,1]){
    beam(timber,[gongX+side*.64,.553,gongZ+.22],[gongX+side*.62,2.27,gongZ],.104,platform);
    beam(timber,[gongX+side*.64,.553,gongZ-.26],[gongX+side*.61,1.34,gongZ+.10],.098,platform);
  }
  beam(red,[gongX-.71,2.268,gongZ],[gongX+.71,2.268,gongZ],.123,platform);
  orb(brass,gongX,1.49,gongZ+.096,.486,.486,.091,platform);
  orb('#dcb566',gongX,1.49,gongZ+.166,.367,.367,.046,platform);
  orb('#c49248',gongX,1.49,gongZ+.201,.116,.116,.035,platform);
  for(const side of [-1,1])beam('#493c32',[gongX+side*.24,2.25,gongZ+.047],[gongX+side*.22,1.91,gongZ+.08],.024,platform);
  box(timber,-2.86,1.02,1.12,.65,.10,.55,platform);
  for(const side of [-1,1])box(timber,-2.86+side*.235,.777,1.12,.084,.446,.37,platform);
  for(const x of [-2.91,-2.66]){
    soft(gold,x,1.09,1.12,.157,.030,.154,platform);
    col('#8b4937',x,1.133,1.12,.041,.070,platform);
  }
  batchStatic(platform);
  const lion=new THREE.Group(); lion.position.set(stageX,.59,stageZ); scene.add(lion);
  soft('#bc4032',0,.56,-.6,.71,.58,1.73,lion);
  for(let scales=0;scales<8;scales++){
    const z=.62-scales*.30;
    for(const side of [-1,1]) soft(scales%2?'#e59a48':'#f4cf79',side*.56,.50,z,.21,.22,.24,lion);
  }
  const lionHead=new THREE.Group(); lionHead.position.set(0,.98,.82); lion.add(lionHead);
  soft('#e75b42',0,0,0,.84,.65,.62,lionHead); soft('#ffdd96',0,.34,.12,.53,.37,.43,lionHead);
  soft('#fff1c6',0,-.43,.41,.66,.22,.30,lionHead);
  soft('#773031',0,-.28,.53,.45,.16,.18,lionHead);
  for(const side of [-1,1]){
    soft('#ffdd91',side*.73,.24,-.03,.30,.33,.17,lionHead);
    soft('#b83532',side*.75,.25,.09,.17,.21,.10,lionHead);
    soft('#fff0c3',side*.44,.13,.44,.28,.27,.21,lionHead);
    soft('#282526',side*.44,.12,.61,.115,.123,.073,lionHead);
    soft('#fff4d1',side*.42,.174,.675,.042,.043,.027,lionHead);
  }
  soft('#e79f4b',0,-.09,.59,.32,.21,.19,lionHead);
  mountDisplay(lion,'lion',{size:[2.8,2.35,2.9],replace:[...lion.children]});
  return {lion,lionHead};
}
