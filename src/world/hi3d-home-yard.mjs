import * as THREE from '../../vendor/three.module.min.js';
import {homeGarden,houses} from './hi3d-village-layout.mjs';

const partBeak=new THREE.ConeGeometry(.071,.17,8);

export function buildHomeYard(scene,kit){
  const {box,beam,orb,soft,col,shape,flat,shadow,batchStatic,blocks}=kit;
  const {x,z,width,depth}=homeGarden;
  const border='#906546';
  flat('#a88661',x,z,width*.57,depth*.63,.02);
  for(let row=0;row<3;row++){
    const lane=z+(row-1)*1.13;
    box('#664532',x,.074,lane,width,.136,.91);
    for(const side of [-1,1]){
      box(border,x,.119,lane+side*.445,width+.12,.22,.105);
      box(border,x+side*(width/2+.013),.119,lane,.11,.22,.89);
    }
    for(let plant=0;plant<7;plant++){
      const px=x+(plant-3)*.614,pz=lane+Math.sin(plant*2.5)*.11;
      orb('#73513a',px,.123,pz,.28,.057,.24);
      if(row===0){
        for(let leaf=0;leaf<6;leaf++){
          const angle=leaf*Math.PI/3;
          const blade=soft(leaf%2?'#78a94b':'#568339',px+Math.cos(angle)*.125,.252,pz+Math.sin(angle)*.125,.093,.245,.055);
          blade.rotation.set(Math.sin(angle)*.78,-angle,-Math.cos(angle)*.82);
        }
        soft('#a0b650',px,.35,pz,.083,.16,.08);
      }else if(row===1){
        beam('#a18350',[px,.13,pz-.14],[px+.07,.65,pz-.14],.026);
        for(let branch=0;branch<5;branch++){
          const angle=branch*2.4;
          soft(branch%2?'#557f49':'#4d7638',px+Math.cos(angle)*.12,.31+branch*.054,pz+Math.sin(angle)*.13,.123,.055,.09).rotation.y=angle;
          const fruit=soft(branch%3?'#be4c38':'#d48640',px+Math.cos(angle)*.169,.30+branch*.049,pz+Math.sin(angle)*.149,.041,.084,.04);
          fruit.rotation.z=Math.cos(angle)*.54;
        }
      }else{
        for(let shoot=0;shoot<5;shoot++){
          const angle=shoot*2.4,height=.21+(shoot%3)*.073;
          const stem=soft(shoot%2?'#719957':'#4f7541',px+Math.cos(angle)*.048,.23+height*.32,pz+Math.sin(angle)*.08,.023,height,.026);
          stem.rotation.set(Math.sin(angle)*.33,0,-Math.cos(angle)*.35);
        }
        orb('#aebd7d',px,.174,pz,.075,.066,.062);
      }
    }
  }
  const fenceX=x-width/2-.29;
  for(const offset of [-1.65,0,1.65]){
    box('#826442',fenceX,.32,z+offset,.12,.64,.13);
    orb('#bd9d6a',fenceX,.646,z+offset,.086,.055,.085);
  }
  for(const rail of [.25,.49])beam('#ac875b',[fenceX,rail,z-1.71],[fenceX,rail,z+1.71],.075);
  blocks.push([fenceX-.09,x+width/2+.07,z-depth/2-.015,z+depth/2+.015]);
  col('#856344',x+width/2-.24,.18,z+depth/2+.43,.225,.35);
  col('#577879',x+width/2-.24,.36,z+depth/2+.43,.197,.05);

  const home=houses.character;
  const trail=new THREE.CatmullRomCurve3([
    [3.6,-5.0],[5.36,-6.45],[7.78,-5.77],[8.45,-3.21],[6.25,-1.36],[4.38,-2.5]
  ].map(([along,across])=>new THREE.Vector3(home.x+along,0,home.z+across)),true,'centripetal');
  const positions=new THREE.Vector3(),direction=new THREE.Vector3();

  function makeBird(name,scale,coat,headColor,index,adult){
    const root=new THREE.Group();root.name=name;root.scale.setScalar(scale);scene.add(root);
    const body=new THREE.Group();root.add(body);
    soft(coat,0,.49,-.071,.251,.232,.302,body);
    soft(headColor,0,.55,.145,.175,.219,.163,body);
    for(const side of [-1,1]){
      const wing=soft(adult?'#bb8152':'#e9ac4e',side*.203,.50,-.095,.077,.125,.214,body);
      wing.rotation.x=-.17;wing.rotation.y=side*.20;
      for(let quill=0;quill<3;quill++){
        const feather=soft(adult?'#a96a46':'#dca355',side*(.246-quill*.018),.507-quill*.046,-.142,.026,.041,.13,body);
        feather.rotation.x=.09;
      }
    }
    for(let feather=0;feather<3;feather++){
      const tail=soft(adult?'#80583f':'#e6ae56',(feather-1)*.073,.54+(adult?.14:.055),-.34,.061,adult?.204:.122,.068,body);
      tail.rotation.set(-.64,0,(feather-1)*.33);
    }
    const head=new THREE.Group();head.position.set(0,.618,.208);body.add(head);
    head.scale.setScalar(adult?1:1.22);
    soft(headColor,0,.126,.062,.141,.145,.145,head);
    shape(partBeak,'#df993c',0,.104,.215,.85,.91,.58,head).rotation.x=Math.PI/2;
    for(const side of [-1,1]){
      soft('#39291f',side*.128,.165,.133,.028,.029,.025,head);
      soft('#fff6da',side*.143,.175,.146,.009,.009,.009,head);
    }
    if(adult){
      for(let crown=0;crown<3;crown++)soft('#c4513c',0,.266+crown*.011,.014+crown*.057,.045,.061+crown*.015,.045,head);
      soft('#b64a36',0,.030,.172,.058,.083,.033,head);
    }
    const legs=[-.104,.104].map(side=>{
      const leg=new THREE.Group();leg.position.set(side,.31,.02);root.add(leg);
      beam('#b67d38',[0,0,-.05],[0,-.254,.0],.032,leg);
      for(const toe of [-1,0,1])beam('#b67d38',[0,-.253,0],[toe*.032,-.276,toe?.062:.084],.018,leg);
      batchStatic(leg);
      return leg;
    });
    batchStatic(body);batchStatic(head);
    return {root,body,head,legs,index,shade:shadow(0,0,.26*scale,.34*scale),progress:[.03,.57,.98,.925,.884,.522][index]};
  }
  const birds=[
    makeBird('Hen 1',1.13,'#c28b5c','#ead0a2',0,true),
    makeBird('Hen 2',1.04,'#a97251','#e6bb86',1,true),
    ...Array.from({length:4},(_,index)=>makeBird(`Chick ${index+1}`,.56+index%2*.05,'#eed178','#f3d67e',index+2,false))
  ];
  function animate(dt,elapsed){
    for(const bird of birds){
      const {root,body,head,legs,index,shade}=bird;
      const peckPhase=(elapsed+index*.61)%7.8;
      const walking=peckPhase<6.52;
      bird.progress=(bird.progress+dt*(walking?(.043+(index%3)*.003):0))%1;
      trail.getPointAt(bird.progress,positions);trail.getTangentAt(bird.progress,direction);
      const across=(index%3-1)*.19;
      root.position.set(positions.x+direction.z*across,0,positions.z-direction.x*across);
      const heading=Math.atan2(direction.x,direction.z)-root.rotation.y;
      root.rotation.y+=Math.atan2(Math.sin(heading),Math.cos(heading))*(dt?1-Math.exp(-dt*9):1);
      shade.position.set(root.position.x,.032,root.position.z);
      const stride=walking?Math.sin(bird.progress*(index<2?94:125)*Math.PI):0;
      body.position.y=walking?Math.abs(stride)*.034:0;
      legs[0].rotation.x=stride*.48;legs[1].rotation.x=-stride*.48;
      head.position.z=.208+(walking?stride*.054:0);
      head.rotation.x=walking?-.08+stride*.11:.19+.72*Math.abs(Math.sin((peckPhase-6.52)*Math.PI*2.45));
    }
  }
  animate(0,0);
  return animate;
}
