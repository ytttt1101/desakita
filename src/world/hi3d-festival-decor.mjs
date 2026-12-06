import * as THREE from '../../vendor/three.module.min.js';
import {entrance,riverCenter,riverDeck,roadWidth,stage,villageBounds} from './hi3d-village-layout.mjs';

export function createFestivalDecor(scene,kit){
  const {soft,col,mat}=kit;
  const lanterns=[];
  function lantern(x,y,z,r){
    const lamp=new THREE.Group(); lamp.position.set(x,y,z); scene.add(lamp);
    soft('#ca402f',0,0,0,r,r*.88,r,lamp);
    for(let rib=0;rib<6;rib++){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r*.95,.013,5,18),mat('#ee7750'));
      ring.scale.y=.91; ring.rotation.y=rib*Math.PI/6; lamp.add(ring);
    }
    col('#d8a655',0,r*.78,0,r*.52,.1,lamp); col('#d8a655',0,-r*.78,0,r*.47,.08,lamp);
    col('#ffd475',0,-r*1.15,0,.028,r*.62,lamp); lanterns.push(lamp);
  }
  return {lantern,lanterns};
}

export function buildSquareDecor(scene,kit,lantern){
  const {box,beam,orb,label,wood,trim,blocks}=kit;
  const gateZ=entrance.gateZ;
  const gateSpan=roadWidth/2+.27;
  function fence(from,to,zAt){
    const count=Math.ceil((to-from)/1.8);
    let previous=from;
    for(let index=0;index<=count;index++){
      const x=from+(to-from)*index/count,z=zAt(x);
      box('#876447',x,.48,z,.14,.96,.14);
      orb('#c49d6c',x,.975,z,.10,.07,.10);
      if(index){
        const before=zAt(previous);
        for(const y of [.30,.67])beam('#aa8058',[previous,y,before],[x,y,z],.092);
        if(before===z)blocks.push([previous,x,z-.08,z+.08]);
      }
      previous=x;
    }
  }
  function sideGate(x,z){
    for(const side of [-1,1]){
      box('#866044',x+side*.84,.66,z,.21,1.32,.21);
      box('#c19b72',x+side*.84,1.34,z,.28,.10,.28);
      blocks.push([x+side*.84-.105,x+side*.84+.105,z-.105,z+.105]);
    }
    beam('#957050',[x-.93,1.69,z],[x+.93,1.69,z],.11);
    label('PINTU','SIDE GATE',x,1.68,z+.09,.79,'#704f3c');
  }
  for(const side of [-1,1]){
    const x=side*gateSpan;
    box(wood,x,1.82,gateZ,.27,3.62,.25);box(trim,x,3.62,gateZ,.42,.12,.40);
    beam(wood,[x,2.78,gateZ],[side*(gateSpan-.54),3.27,gateZ],.11);
    lantern(side*(gateSpan-.33),2.47,gateZ+.04,.22);
    blocks.push([x-.15,x+.15,gateZ-.15,gateZ+.15]);
  }
  beam(wood,[-gateSpan-.17,3.32,gateZ],[gateSpan+.17,3.32,gateZ],.19);
  label('DESA KITA','SELAMAT DATANG',0,3.42,gateZ+1.18,4.04);
  const edge=villageBounds.x;
  for(const [from,to] of [[-edge,-20.35],[-18.65,-gateSpan],[gateSpan,18.65],[20.35,edge]])fence(from,to,()=>gateZ);
  for(const x of [-19.5,19.5])sideGate(x,gateZ);
  for(const [from,to] of [[-edge,riverDeck.x-riverDeck.width/2],[riverDeck.x+riverDeck.width/2,-3.3],[3.3,19.1],[20.8,edge]])fence(from,to,x=>riverCenter(x)+2.55);
  sideGate(19.95,riverCenter(19.95)+2.55);
  for(const [from,to] of [[-edge,-stage.width/2-.62],[stage.width/2+.62,edge]])fence(from,to,()=>stage.z+stage.depth/2);
  for(const z of [12.75,-16.2])for(const x of [-3.48,3.48]){
    box(wood,x,2,z,.10,4,.10);orb(trim,x,4,z,.10,.12,.10);
    lantern(x,2.61,z,.18);
  }
  const flags=[];
  for(const z of [12.75,-16.2]) for(let flag=0;flag<13;flag++){
    const x=-3.48+flag*6.96/12;
    const height=value=>3.94-.62*(1-(value/3.48)**2);
    const y=height(x);
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([-.21,0,0,.21,0,0,0,-.48,0],3)); geo.computeVertexNormals();
    const piece=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:['#de7958','#e4bd69','#85ac78','#e09d8c','#649c8a'][flag%5],side:THREE.DoubleSide}));
    piece.position.set(x,y,z); scene.add(piece); flags.push(piece);
    if(flag<12){const next=x+6.96/12;beam('#80765a',[x,y+.018,z],[next,height(next)+.018,z],.022);}
  }
  return flags;
}
