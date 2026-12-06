import * as THREE from '../../../vendor/three.module.min.js';
import {createModel} from './hi3d-model-builder.mjs';

export function buildMandarin(){
  const {group,ball,mesh,flat}=createModel();
  ball('#ed881d',-.48,-.07,0,.70,.58,.67);
  ball('#ff9c28',.66,-.35,.09,.42,.35,.41);
  ball('#ffc457',.37,-.40,.57,.44,.26,.30).rotation.z=.42;
  ball('#6d8044',-.47,.49,.03,.08,.044,.075);
  const leaf=flat('#548354',outline=>{
    outline.moveTo(0,0);outline.quadraticCurveTo(.27,.47,.84,.32);outline.quadraticCurveTo(.45,-.10,0,0);
  });
  leaf.position.set(-.46,.47,.03);leaf.rotation.x=-.56;
  const vein=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,.006),new THREE.Vector3(.72,.29,.006)]);
  leaf.add(new THREE.Line(vein,new THREE.LineBasicMaterial({color:'#aac068'})));
  return group;
}

export function buildOrnament(){
  const {group,mesh,cyl,ball,tube}=createModel();
  const plaque=mesh(new THREE.CylinderGeometry(.46,.46,.11,8),'#a73134',0,.83,0);
  plaque.rotation.x=Math.PI/2;plaque.rotation.y=Math.PI/8;
  const rim=mesh(new THREE.RingGeometry(.34,.355,8),'#e7af5b',0,.83,.062);rim.rotation.z=Math.PI/8;
  mesh(new THREE.CircleGeometry(.10,12),'#edc176',0,.84,.066);
  tube('#b6473b',[[0,1.22,0],[0,1.39,0]] ,.016);
  for(let row=0;row<5;row++)for(const side of [-1,1]){
    const x=side*(.11+.017*row),y=.31-row*.23;
    const cylinder=cyl(row%2?'#b53336':'#d14442',x,y,side*.04,.074,.27);
    cylinder.rotation.z=side*.48;
    for(const end of [-1,1])ball('#f0ba63',x-Math.sin(cylinder.rotation.z)*.115*end,y+.115*end,side*.04,.072,.025,.072);
  }
  for(let strand=-4;strand<=4;strand++)tube('#c7373e',[[0,-.69,0],[strand*.015,-.94,0],[strand*.026,-1.29+Math.abs(strand)*.02,.03]],.010);
  return group;
}
