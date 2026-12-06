import * as THREE from '../../vendor/three.module.min.js';
import {houseFootprint,housePoint} from './hi3d-village-layout.mjs';
import {tiledRoof} from './hi3d-tiled-roof.mjs';

function paintedPanel(group,x,y,z,width,height,painter,onFloor=false){
  const art=document.createElement('canvas');art.width=512;art.height=256;
  painter(art.getContext('2d'),art.width,art.height);
  const map=new THREE.CanvasTexture(art);map.colorSpace=THREE.SRGBColorSpace;
  const piece=new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshStandardMaterial({map,alphaTest:.42,roughness:.85}));
  piece.position.set(x,y,z);
  if(onFloor)piece.rotation.x=-Math.PI/2;
  group.add(piece);
  return piece;
}

function blossom(pen,x,y,r,petals,color,center){
  pen.fillStyle=color;
  for(let petal=0;petal<petals;petal++){
    const angle=petal*Math.PI*2/petals;
    pen.beginPath();pen.ellipse(x+Math.cos(angle)*r*.65,y+Math.sin(angle)*r*.65,r*.56,r*.24,angle,0,Math.PI*2);pen.fill();
  }
  pen.beginPath();pen.fillStyle=center;pen.arc(x,y,r*.24,0,Math.PI*2);pen.fill();
}

function carvedWood(pen,width,height){
  pen.fillStyle='#744023';pen.fillRect(0,0,width,height);
  pen.strokeStyle='#bd7a44';pen.lineWidth=5;
  for(const margin of [10,19,28])pen.strokeRect(margin,margin,width-2*margin,height-2*margin);
  blossom(pen,width*.5,height*.39,57,12,'#a3673c','#482b21');
  for(const line of [.68,.81])for(const offset of [-1,0,1])blossom(pen,width*.5+offset*44,height*line,19,7,'#a3673c','#533021');
}

function ceramic(pen,width,height){
  pen.fillStyle='#fff0c4';pen.fillRect(0,0,width,height);
  for(let tile=0;tile<8;tile++){
    const step=width/8,mid=(tile+.5)*step;
    pen.strokeStyle='#398279';pen.lineWidth=4;pen.strokeRect(tile*step+3,10,step-6,height-20);
    for(const offset of [-1,0,1])blossom(pen,mid+offset*11,height*(.5+Math.abs(offset)*.19),14,6,offset?'#569b84':'#d27557','#e9b656');
  }
}

export function buildCulturalHouses(scene,kit,{chinese,indian},lantern){
  const {box,beam,mat,orb,soft,shadow,blocks,batchStatic}=kit;
  const plaster='#f4deb2',stone='#ead3a5',chili='#9e3b24',timber='#7b4328',jade='#316b66',metal='#cb8f32';
  function begin(plot){
    const group=new THREE.Group();group.position.set(plot.x,0,plot.z);group.rotation.y=plot.turn*Math.PI/2;scene.add(group);
    shadow(plot.x+.36,plot.z+.36,plot.depth*.78,plot.width*.71);
    return group;
  }
  function vessel(group,x,y,z,profile,color){
    const mesh=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([radius,height])=>new THREE.Vector2(radius,height)),18),mat(color));
    mesh.position.set(x,y,z);group.add(mesh);
  }
  function pot(group,x,y,z,color){
    vessel(group,x,y,z,[[.17,0],[.24,.04],[.31,.37],[.29,.45],[.34,.46],[.34,.52],[.26,.52]],color);
    for(let leaf=0;leaf<7;leaf++){
      const angle=leaf*2.4,height=.53+(leaf%3)*.135;
      const blade=soft(leaf%2?'#668641':'#879f43',x+Math.cos(angle)*.18,y+height,z+Math.sin(angle)*.18,.115,.31,.073,group);
      blade.rotation.set(.45*Math.sin(angle),-angle,.55*Math.cos(angle));
    }
  }
  function window(group,x,y,z,width,height,arched=false){
    if(arched){
      const arch=new THREE.Shape();const radius=width/2;
      arch.moveTo(-radius,-height/2);arch.lineTo(radius,-height/2);arch.lineTo(radius,height/2-.26);
      arch.quadraticCurveTo(0,height/2+.26,-radius,height/2-.26);arch.closePath();
      const frame=new THREE.Mesh(new THREE.ExtrudeGeometry(arch,{depth:.09,bevelEnabled:false}),mat(timber));
      frame.position.set(x,y,z);group.add(frame);
    }else box(jade,x,y,z,width+.13,height+.13,.09,group);
    const inside=arched?height-.26:height-.13;
    box('#452e24',x,y-.075,z+.096,width-.13,inside,.057,group);
    paintedPanel(group,x,y-.075,z+.129,width-.21,inside-.08,(pen,w,h)=>{
      pen.fillStyle='#edbf80';
      for(const edge of [0,w]){
        const direction=edge===0?1:-1;
        pen.beginPath();pen.moveTo(edge,0);pen.lineTo(edge+direction*w*.35,0);
        pen.quadraticCurveTo(edge+direction*w*.26,h*.73,edge+direction*w*.065,h);pen.lineTo(edge,h);pen.closePath();pen.fill();
      }
    });
    for(let bar=-2;bar<=2;bar++)box('#a4673d',x+bar*width*.145,y-.073,z+.15,.035,inside,.035,group);
    for(const rail of [-.27,.15])box(timber,x,y+rail*height,z+.176,width-.03,.057,.066,group);
    box(timber,x,y-height/2,z+.13,width+.14,.1,.21,group);
  }
  function door(group,y,z,height,width,red=false){
    box(timber,0,y,z,width+.23,height+.13,.14,group);
    for(const side of [-1,1]){
      const x=side*width*.247;
      if(red){
        box(chili,x,y,z+.09,width*.48,height-.02,.078,group);
        for(const level of [-.24,.24]){
          box('#c56c3e',x,y+level*height,z+.148,width*.37,height*.39,.04,group);
          box('#a2472c',x,y+level*height,z+.178,width*.31,height*.345,.026,group);
        }
      }else paintedPanel(group,x,y,z+.084,width*.475,height-.045,carvedWood);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.078,.015,7,14),mat(metal));ring.position.set(side*.13,y+.01,z+.192);group.add(ring);
    }
  }
  function sideWindow(group,x,y,z,side,width,height){
    const facade=new THREE.Group();facade.position.set(x,y,z);facade.rotation.y=side*Math.PI/2;group.add(facade);
    window(facade,0,0,0,width,height);
    beam(timber,[-width*.60,height*.55,.19],[width*.60,height*.55,.19],.105,facade);
  }

  {
    const plot=chinese,{width,depth}=plot,front=depth/2,group=begin(plot);
    box('#ad9983',0,.13,.21,width+.36,.26,depth+.67,group);
    box(plaster,0,2.74,0,width,5.18,depth,group);
    box('#e5bd87',0,2.61,front+.041,width,.21,.20,group);
    box(jade,0,5.21,front+.045,width,.21,.19,group);
    box('#b34d32',0,5.34,front+.095,width,.16,.29,group);
    tiledRoof(group,kit,{width:width+.42,span:front+.45,center:0,eave:5.43,rise:1.42,accent:'#86432c'});
    for(const side of [-1,1]){
      const x=side*(width*.5-.22);
      const crown=new THREE.Shape();crown.moveTo(-front-.48,5.18);crown.lineTo(front+.48,5.18);
      crown.lineTo(front+.44,5.66);crown.quadraticCurveTo(front*.53,5.84,.66,6.51);
      crown.quadraticCurveTo(.31,7.08,0,7.11);crown.quadraticCurveTo(-.46,7.04,-.63,6.54);
      crown.quadraticCurveTo(-front*.56,5.86,-front-.48,5.63);crown.closePath();
      const parapet=new THREE.Mesh(new THREE.ExtrudeGeometry(crown,{depth:.21,bevelEnabled:true,bevelThickness:.04,bevelSize:.05,bevelSegments:1}),mat(stone));
      parapet.rotation.y=Math.PI/2;parapet.position.x=x;group.add(parapet);
      box('#e8c99d',x,2.73,front+.12,.4,4.98,.34,group);
      for(const level of [.39,2.51,3.11,5.03])box(stone,x,level,front+.145,.55,.18,.43,group);
      paintedPanel(group,x,4.14,front+.31,.26,1.38,(pen,w,h)=>{
        pen.fillStyle='#fff0c4';pen.fillRect(0,0,w,h);
        for(let row=1;row<=5;row++)blossom(pen,w/2,h*row/6,26,7,row%2?'#639480':'#bf6d4c','#cd9c47');
      });
      window(group,side*1.87,1.43,front+.04,.94,1.45);
      const lamp=housePoint(plot,side*1.99,front+.48);lantern(lamp.x,2.55,lamp.z,.245);
      beam(timber,[side*1.99,2.81,front+.48],[side*1.99,3.04,front+.105],.045,group);
      pot(group,side*2.45,.24,front+.18,side>0?'#a95732':'#396e85');
      window(group,side*1.83,4.08,front+.06,1.35,1.68,true);
      sideWindow(group,side*width*.5,4.06,.98,side,.84,1.24);
    }
    window(group,0,4.08,front+.06,1.35,1.68,true);
    door(group,1.41,front+.105,2.27,1.52,true);
    paintedPanel(group,0,3.05,front+.153,width-.88,.43,ceramic);
    paintedPanel(group,0,.52,front+.11,width-.81,.42,ceramic);
    for(const side of [-1,1]){
      const swag=new THREE.CatmullRomCurve3([new THREE.Vector3(side*.9,2.69,front+.32),new THREE.Vector3(side*.49,2.61,front+.33),new THREE.Vector3(0,2.68,front+.36)]);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(swag,14,.066,8,false),mat('#c93f26')));
      beam('#c93f26',[side*.9,2.69,front+.32],[side*.91,2.16,front+.27],.10,group);
      soft('#b94c2d',side*1.55,7.01,.016,.22,.18,.12,group);
      soft('#3d827b',side*1.69,6.93,.03,.25,.12,.14,group);
    }
    soft('#bb4d30',0,6.99,0,.44,.27,.16,group);soft('#e2a451',0,7.15,.025,.22,.194,.16,group);
    paintedPanel(group,0,.266,front+.22,width-.92,.33,ceramic,true);
    blocks.push(houseFootprint(plot,width*.5+.2,-front-.16,front+.63));
    batchStatic(group);
  }

  {
    const plot=indian,{width,depth}=plot,front=depth/2,group=begin(plot),porch=front+1.32;
    box(jade,0,.17,.49,width+.3,.34,depth+1.5,group);
    box('#d8ad70',0,.39,.52,width+.24,.19,depth+1.57,group);
    box('#a55035',0,.51,.55,width+.41,.14,depth+1.62,group);
    box('#f1d29d',0,1.93,0,width,2.72,depth,group);
    box('#e8bd71',0,.72,front+.042,width,.18,.12,group);
    tiledRoof(group,kit,{width:width+.74,span:front+1.10,center:.56,eave:3.15,rise:1.72,accent:timber});
    for(const side of [-1,1]){
      const x=side*width*.407;
      box('#934c2c',x,.66,porch,.51,.20,.51,group);box('#a56037',x,.87,porch,.38,.28,.39,group);
      vessel(group,x,.95,porch,[[.16,0],[.165,.22],[.15,.38],[.104,.68],[.098,1.17],[.13,1.60],[.16,1.68],[.158,1.8],[.19,1.87]],timber);
      box(timber,x,2.99,porch,.44,.26,.42,group);
      beam(timber,[x,2.89,porch],[x+side*.43,3.08,porch],.14,group);
      beam(timber,[x,2.92,porch],[x,3.06,porch-.50],.14,group);
      window(group,side*1.95,1.95,front+.035,1.04,1.43);
      sideWindow(group,side*width/2,1.96,.98,side,.83,1.19);
      const gable=new THREE.Shape();gable.moveTo(-3.57,3.18);gable.lineTo(3.57,3.18);gable.lineTo(0,4.83);gable.closePath();
      const infill=new THREE.Mesh(new THREE.ExtrudeGeometry(gable,{depth:.09,bevelEnabled:false}),mat('#f1d29d'));
      infill.rotation.y=Math.PI/2;infill.position.set(side*(width*.50-.046),0,.56);group.add(infill);
      beam(jade,[side*(width*.5+.01),3.2,-2.90],[side*(width*.5+.01),4.78,.56],.074,group);
      beam(jade,[side*(width*.5+.01),4.78,.56],[side*(width*.5+.01),3.2,4.02],.074,group);
      vessel(group,side*(width*.5+.16),4.86,.55,[[.15,0],[.19,.08],[.14,.18],[.09,.22],[.14,.29],[.075,.40],[0,.46]],'#ad522e');
    }
    const porchEdge=porch+.36;
    box(timber,0,3.045,porchEdge,width+.35,.14,.19,group);
    const scallops=new THREE.InstancedMesh(new THREE.SphereGeometry(.105,8,5),mat('#a05832'),20);
    const matrix=new THREE.Matrix4();
    for(let count=0;count<scallops.count;count++)scallops.setMatrixAt(count,matrix.makeTranslation((count/19-.5)*(width+.22),2.995,porchEdge+.016));
    group.add(scallops);
    door(group,1.73,front+.075,2.27,1.63);
    paintedPanel(group,0,2.96,front+.107,1.89,.205,carvedWood);
    paintedPanel(group,0,1.006,front+.11,width-.13,.17,(pen,w,h)=>{
      pen.fillStyle='#fce5ab';pen.fillRect(0,0,w,h);pen.lineWidth=10;
      for(const [color,shift] of [[jade,0],['#c8793d',24]]){
        pen.strokeStyle=color;pen.beginPath();
        for(let index=0;index<=512;index+=3)pen.lineTo(index,h*.47+Math.sin(index*.1)*45+shift);
        pen.stroke();
      }
    });
    for(let step=0;step<3;step++)box('#b25d40',0,(step+1)*.091,porch+.73-step*.24,2.05,(step+1)*.182,.33,group);
    paintedPanel(group,0,.584,front+.86,1.77,1.20,(pen,w,h)=>{
      pen.save();pen.translate(w/2,h/2);pen.scale(1,.74);
      blossom(pen,0,0,111,8,'#fff0c2','#f7dda0');blossom(pen,0,0,101,8,'#d99a42','#326f69');
      blossom(pen,0,0,64,8,'#d16956','#fff3cf');
      pen.restore();
    },true);
    vessel(group,-1.53,.575,front+.72,[[.22,0],[.22,.07],[.11,.12],[.045,.34],[.054,.8],[.105,.85],[.052,.94],[.25,1],[.25,1.055],[.045,1.07],[.04,1.15],[0,1.17]],metal);
    orb('#ffce68',-1.53,1.77,front+.72,.045,.095,.045,group);
    pot(group,1.59,.575,front+.72,'#a25735');
    blocks.push(houseFootprint(plot,width*.5+.16,-front-.2,porch+.23));
    blocks.push(houseFootprint(plot,1.03,porch+.17,porch+.92));
    batchStatic(group);
  }
}
