import * as THREE from '../../vendor/three.module.min.js';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';
import {displays} from './hi3d-village-layout.mjs';

export function buildCraftDisplays(kit,scene){
  const {box,beam,soft,shape,trim,wood,blocks}=kit;
  const {x:textileX,z:textileZ}=displays.batik;
  const textile=box('#456e5a',textileX,1.38,textileZ,1.56,1.45,.09);
  textile.rotation.x=-.12;
  for(const side of [-1,1]){
    const pole=textileX+side*.87;
    beam(wood,[pole,.02,textileZ],[pole,2.13,textileZ],.10);
  }
  for(let row=0;row<3;row++)for(let column=0;column<4;column++){
    for(let petal=0;petal<5;petal++){
      const angle=petal*Math.PI*2/5;
      soft(petal%2?'#e8ba72':'#bd7963',textileX-.55+column*.36+Math.cos(angle)*.063,1.88-row*.45+Math.sin(angle)*.058,textileZ+.11,.032,.035,.026);
    }
  }
  const {x:kiteX,z:kiteZ}=displays.wau;
  const kiteArt=new THREE.Group();scene.add(kiteArt);
  const kiteOutline=new THREE.Shape();kiteOutline.moveTo(0,.82);kiteOutline.quadraticCurveTo(-.54,.63,-1,.48);kiteOutline.quadraticCurveTo(-.79,.05,0,.20);kiteOutline.quadraticCurveTo(.79,.05,1,.48);kiteOutline.quadraticCurveTo(.54,.63,0,.82);
  const tail=new THREE.Shape();tail.moveTo(0,.21);tail.quadraticCurveTo(.27,-.22,.68,-.15);tail.quadraticCurveTo(.47,-.69,0,-.78);tail.quadraticCurveTo(-.47,-.69,-.68,-.15);tail.quadraticCurveTo(-.27,-.22,0,.21);
  for(const [outline,color] of [[kiteOutline,'#ba5946'],[tail,'#dcb461']])shape(new THREE.ShapeGeometry(outline,20),color,kiteX,1.96,kiteZ,1,1,1,kiteArt);
  beam(trim,[kiteX,1.15,kiteZ+.035],[kiteX,2.87,kiteZ+.035],.045,kiteArt);
  for(const side of [-1,1])for(let dot=0;dot<5;dot++)soft(trim,kiteX+side*(.17+dot*.155),2.48-dot*.014,kiteZ+.025,.042,.042,.021,kiteArt);
  mountDisplay(scene,'wau',{size:[2,1.85,.8],at:[kiteX,1.12,kiteZ],replace:[kiteArt]});
  const {x:boardX,z:boardZ}=displays.congkak;
  for(const side of [-1,1]) box(wood,boardX+side*.47,.52,boardZ,.14,1.04,.44);
  box('#a1774e',boardX,1.075,boardZ,1.58,.15,.80);
  const board=new THREE.Group();
  board.position.set(boardX,1.15,boardZ);
  const illustration=new THREE.Group();board.add(illustration);scene.add(board);
  soft('#8f583b',0,.04,0,.81,.11,.29,illustration);
  for(let pit=0;pit<7;pit++)for(const side of [-1,1]){
    soft('#503c2c',(pit-3)*.177,.125,side*.118,.066,.031,.07,illustration);
    soft('#e0c082',-.02+(pit-3)*.177,.146,side*.109,.025,.027,.025,illustration);
  }
  mountDisplay(board,'congkak',{size:[1.52,.24,.70],replace:[illustration]});
  blocks.push([textileX-.95,textileX+.95,textileZ-.2,textileZ+.18],[kiteX-1.05,kiteX+1.05,kiteZ-.26,kiteZ+.19],[boardX-.8,boardX+.8,boardZ-.42,boardZ+.42]);
}

export function buildKolamDisplay(kit){
  const {flat}=kit;
  const {x:kolamX,z:kolamZ}=displays.kolam;
  flat('#b98166',kolamX,kolamZ,2.05,2.05,.039);
  for(let ray=0;ray<8;ray++){
    const angle=ray*Math.PI/4;
    for(let bead=0;bead<24;bead++){
      const turn=bead*Math.PI/12, along=.91+Math.cos(turn)*.72, aside=Math.sin(turn)*.26;
      flat(['#fbdd91','#f9e5d2','#d77cac','#fff0b6'][ray%4],kolamX+Math.cos(angle)*along-Math.sin(angle)*aside,kolamZ+Math.sin(angle)*along+Math.cos(angle)*aside,.055,.055,.045);
    }
  }
  flat('#ffe5b1',kolamX,kolamZ,.24,.24,.047);
}
