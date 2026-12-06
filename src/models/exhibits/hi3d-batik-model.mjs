import * as THREE from '../../../vendor/three.module.min.js';

import {createModel} from './hi3d-model-builder.mjs';

export function buildModel(){
  const {group}=createModel();
  const cloth=new THREE.PlaneGeometry(3.2,2.04,36,24), positions=cloth.attributes.position;
  for(let point=0;point<positions.count;point++) positions.setZ(point,Math.cos(positions.getX(point)*4.8)*.085+Math.sin(positions.getY(point)*3)*.05);
  cloth.computeVertexNormals();
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=326;
  const pen=canvas.getContext('2d');pen.fillStyle='#365949';pen.fillRect(0,0,512,326);pen.strokeStyle='#ecd096';pen.lineWidth=3;pen.strokeRect(11,11,490,304);pen.strokeRect(19,19,474,288);
  for(let row=0;row<3;row++)for(let column=0;column<5;column++){
    pen.save();pen.translate(68+94*column,65+98*row);pen.rotate((row+column)*.18);
    for(let petal=0;petal<8;petal++){
      pen.rotate(Math.PI/4);pen.beginPath();pen.moveTo(0,-6);pen.quadraticCurveTo(-16,-21,0,-41);pen.quadraticCurveTo(16,-21,0,-6);pen.fillStyle=(row+column)%2?'#be6057':'#c99a55';pen.fill();pen.stroke();
    }pen.fillStyle='#f3cd86';pen.beginPath();pen.arc(0,0,5,0,Math.PI*2);pen.fill();pen.restore();
  }
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
  group.add(new THREE.Mesh(cloth,new THREE.MeshStandardMaterial({map:texture,side:THREE.DoubleSide,roughness:.9})));
  return group;
}
