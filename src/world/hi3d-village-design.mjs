import * as THREE from '../../vendor/three.module.min.js';
import {bridge,entrance,riverCenter,riverDeck,roadWidth,stage,villageBounds} from './hi3d-village-layout.mjs';
import {tiledRoof} from './hi3d-tiled-roof.mjs';

const stone=['#c99b78','#cc9f7c','#d8ad89','#c49a7b','#d6ab8b','#b98f74'];
const timber='#865a3e',wood='#5e3d2e',gold='#cba474',trim='#aa7550';

export function buildVillageDesign(scene,kit,lantern){
  const {box,beam,col,orb,soft,flat,shape,label,blocks,shadow,batchStatic,mat}=kit;
  const ground=new THREE.Group();ground.name='Prototype stone streets and courts';scene.add(ground);
  const garden=new THREE.Group();garden.name='Prototype river reeds and lilies';scene.add(garden);
  const outline=new THREE.Group();outline.name='Prototype village lighting and timberwork';scene.add(outline);
  const boats=[];
  function pavers(x,z,width,depth,rounded=false){
    const rows=Math.ceil(depth/.44),columns=Math.ceil(width/.83),rise=rounded?.021:.012;
    const tileWidth=width/columns,tileDepth=depth/rows;
    for(let row=0;row<rows;row++){
      const dz=(row+.5)*tileDepth-depth/2;
      for(let column=0;column<columns;column++){
        const dx=(column+.5+(row%2?.20:-.20))*tileWidth-width/2;
        if(rounded&&Math.pow(Math.abs(dx)/(width*.51),6)+Math.pow(Math.abs(dz)/(depth*.55),6)>1)continue;
        const pick=(row*11+column*7+Math.floor((row+column)/3))%stone.length;
        box(stone[pick],x+dx,rise,z+dz,tileWidth-.035,.013,tileDepth-.030,ground);
      }
    }
  }
  pavers(0,15.64,4.62,21.78);
  const northWalkStart=stage.z+stage.depth/2,northWalkEnd=bridge.far-.22;
  pavers(0,(northWalkStart+northWalkEnd)/2,4.62,northWalkEnd-northWalkStart);
  pavers(0,20.46,9.55,5.72,true);
  pavers(11.92,-4.21,16.02,3.44,true);
  pavers(-12.3,-4.40,13.36,2.73,true);
  pavers(0,stage.viewZ-.39,stage.width+3.1,4.19,true);
  pavers(-7.10,6.31,9.14,1.42);
  pavers(-10,4.50,2.64,3.18);
  pavers(9.35,18.16,10.00,1.22);
  for(const side of [-1,1])for(let index=0;index<10;index++){
    const x=side*(3.13+index*.19),z=22.1-2.2*Math.sin(index*.14);
    flat('#817e59',x,z,.28,.42,.018);
    soft(index%3?'#6d8855':'#8ca466',x,.25,z,.31,.29,.32,outline);
    if(index%2===0)soft(index%4?'#dfae70':'#c78072',x,.43,z,.11,.105,.11,outline);
  }

  const gate=new THREE.Group();gate.name='Tiled kampung entrance';gate.position.z=entrance.gateZ;scene.add(gate);
  tiledRoof(gate,kit,{width:6.55,span:1.28,center:0,eave:4.15,rise:1.56,accent:wood});
  for(const side of [-1,1]){
    const x=side*(roadWidth/2+.27);
    box(wood,x,3.84,0,.27,.64,.27,gate);
    box(trim,x,4.03,0,.24,.17,2.31,gate);
    col('#60564a',x,.20,0,.28,.40,gate);
    for(const dz of [-1.1,1.1])beam(wood,[x,3.45,0],[x,4.03,dz],.09,gate);
    col('#b08057',x,5.70,0,.10,.28,gate);
    orb(gold,x,5.84,0,.109,.108,.109,gate);
  }
  beam(wood,[-2.75,3.91,1.12],[2.75,3.91,1.12],.16,gate);
  for(const x of [-2.20,2.20])lantern(x,2.86,entrance.gateZ+1.05,.235);

  const pavilion=new THREE.Group();pavilion.name='Pondok Rehat';pavilion.position.set(-6.88,0,9.02);scene.add(pavilion);
  shadow(-6.88,9.02,2.44,1.89);
  const paving='#b19b7e';
  box(paving,0,.023,0,4.15,.044,3.04,pavilion);
  for(const x of [-1.67,1.67])for(const z of [-1.19,1.19]){
    box('#998c78',x,.10,z,.34,.20,.34,pavilion);
    box(timber,x,1.43,z,.16,2.68,.16,pavilion);
    box(trim,x,2.71,z,.26,.12,.26,pavilion);
    beam(wood,[x,2.22,z],[x*.69,2.72,z],.105,pavilion);
    beam(wood,[x,2.22,z],[x,2.72,z*.57],.105,pavilion);
    blocks.push([pavilion.position.x+x-.1,pavilion.position.x+x+.1,pavilion.position.z+z-.1,pavilion.position.z+z+.1]);
  }
  for(const side of [-1,1]){
    beam(wood,[-1.86,2.72,side*1.23],[1.86,2.72,side*1.23],.15,pavilion);
    beam(wood,[side*1.68,2.72,-1.31],[side*1.68,2.72,1.31],.15,pavilion);
    box(timber,side*1.36,.45,0,.44,.09,1.52,pavilion);
    for(const z of [-.61,.61])box(wood,side*1.36,.207,z,.14,.41,.14,pavilion);
    blocks.push([pavilion.position.x+side*1.36-.22,pavilion.position.x+side*1.36+.22,pavilion.position.z-.77,pavilion.position.z+.77]);
  }
  const ridge=4.10,eave=2.76,run=1.73,short=1.18,wings=2.33;
  const slate=new THREE.MeshStandardMaterial({color:'#997952',roughness:1,side:THREE.DoubleSide});
  function roofPanel(vertices,indices){
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices.flat(),3));geometry.setIndex(indices);geometry.computeVertexNormals();
    pavilion.add(new THREE.Mesh(geometry,slate));
  }
  for(const side of [-1,1]){
    roofPanel([[-wings,eave,side*run],[wings,eave,side*run],[short,ridge,0],[-short,ridge,0]],[0,1,2,0,2,3]);
    roofPanel([[side*wings,eave,-run],[side*wings,eave,run],[side*short,ridge,0]],[0,1,2]);
    for(let straw=0;straw<=39;straw++){
      const fraction=straw/39,color=['#ab895a','#b49665','#9c7b4c','#c09b66','#a68252'][straw%5];
      beam(color,[(fraction*2-1)*wings,eave+.015,side*run],[(fraction*2-1)*short,ridge+.021,0],.054,pavilion);
      if(straw<=25)beam(color,[side*wings,eave-.020,(straw/25*2-1)*run],[side*short,ridge+.022,0],.049,pavilion);
    }
    beam(wood,[-wings,eave,side*run],[wings,eave,side*run],.088,pavilion);
  }
  beam('#71523a',[-short-.1,ridge+.02,0],[short+.1,ridge+.02,0],.13,pavilion);
  label('PONDOK REHAT','SHADED REST STOP',-6.88,2.48,10.43,1.80,'#62503b');
  batchStatic(pavilion);

  const deck=new THREE.Group();deck.name='Pangkalan river deck';deck.position.set(riverDeck.x,0,riverDeck.z);scene.add(deck);
  const halfX=riverDeck.width/2,halfZ=riverDeck.depth/2;
  for(let plank=0;plank<18;plank++)box(['#ae8057','#b68b64','#996f50','#c09872'][plank%4],0,.006,-halfZ+(plank+.5)*riverDeck.depth/18,riverDeck.width,.067,riverDeck.depth/18-.015,deck);
  for(const x of [-halfX+.07,-.84,.84,halfX-.07]){
    for(const z of [-halfZ+.06,halfZ-.08]){
      if(z>0&&Math.abs(x)<1)continue;
      col(timber,x,.22,z,.096,.80,deck);
      orb(gold,x,.635,z,.108,.07,.108,deck);
    }
  }
  for(const y of [.26,.51]){
    beam(timber,[-halfX+.07,y,-halfZ+.08],[halfX-.07,y,-halfZ+.08],.088,deck);
    for(const side of [-1,1])beam(timber,[side*(halfX-.07),y,-halfZ+.08],[side*(halfX-.07),y,halfZ-.08],.088,deck);
  }
  label('PANGKALAN','RIVER LANDING',riverDeck.x,1.13,riverDeck.z-halfZ+.14,1.65,'#486450');
  batchStatic(deck);
  for(const side of [-1,1])for(const z of [19.3,6.7,-7.2,-14.2]){
    const x=side*3.64;
    if(side>0&&z===-7.2)continue;
    box(timber,x,.70,z,.13,1.4,.13,outline);
    col('#9b8871',x,.14,z,.17,.28,outline);
    orb(gold,x,1.42,z,.13,.12,.13,outline);
    lantern(x,1.61,z,.17);
  }
  for(const [from,to,z] of [[6.1,20.1,-4.02],[-18.6,-6.2,-3.47]]){
    const points=[];
    for(const x of [from,to]){
      box(timber,x,1.69,z,.125,3.38,.125,outline);
      orb(gold,x,3.43,z,.106,.12,.106,outline);
      blocks.push([x-.08,x+.08,z-.08,z+.08]);
    }
    for(let light=0;light<=18;light++){
      const t=light/18,x=from+(to-from)*t,y=3.35-.63*Math.sin(Math.PI*t);
      points.push(new THREE.Vector3(x,y,z));
      if(light%2===1){
        const warm=new THREE.MeshStandardMaterial({color:'#edbb66',emissive:'#f5a849',emissiveIntensity:.6,roughness:.8});
        const wick=shape(new THREE.SphereGeometry(1,7,5),'#edbb66',x,y-.084,z,.086,.12,.085,outline);wick.material=warm;
      }
    }
    outline.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),27,.018,4,false),mat('#6a5949')));
  }
  for(let bank=0;bank<100;bank++){
    const side=bank%2?1:-1;
    const x=(bank%4<2?-1:1)*(3.68+(bank*3.93)%villageBounds.x);
    if(side>0&&Math.abs(x-riverDeck.x)<2.38)continue;
    const safeZ=riverCenter(x)+side*(1.91+.23*Math.sin(bank*1.39));
    for(let blade=0;blade<4;blade++){
      const angle=(bank+blade)*2.4,height=.25+(blade%3)*.14;
      const gx=x+Math.cos(angle)*.085,gz=safeZ+Math.sin(angle)*.08;
      soft(['#4d764d','#66894f','#7c995c'][blade%3],gx,height*.49-.067,gz,.039,height,.06,garden).rotation.set(.30*Math.cos(angle),angle,.31*Math.sin(angle));
      if(blade===3&&bank%4===1)orb('#977451',gx,height*.79,gz,.05,.113,.05,garden);
    }
    if(bank%4===0){
      const padZ=riverCenter(x)+side*(1.12+.16*Math.cos(bank));
      flat('#638952',x,padZ,.24,.18,-.087);
      if(bank%3===0)for(let petal=0;petal<5;petal++){
        const angle=petal*Math.PI*2/5;
        soft('#edb2a4',x+Math.cos(angle)*.059,-.051,padZ+Math.sin(angle)*.048,.064,.058,.059,garden);
      }
    }
  }

  function makeBoat(x,z,angle,accent){
    const boat=new THREE.Group();boat.name='Moored wooden perahu';boat.position.set(x,-.081,z);boat.rotation.y=angle;scene.add(boat);
    const ribs=19,vertices=[],indices=[];
    for(let rib=0;rib<=ribs;rib++){
      const t=rib/ribs,factor=Math.pow(Math.sin(Math.PI*t),.74),height=.20+.32*Math.pow(Math.abs(t*2-1),2.8),along=(t-.5)*3.8;
      vertices.push(along,height,.035+.49*factor,along,-.095+.22*(1-factor),.28*factor,along,-.095+.22*(1-factor),-.28*factor,along,height,-.035-.49*factor);
      if(rib)for(let point=0;point<3;point++){
        const vertex=(rib-1)*4+point;indices.push(vertex,vertex+4,vertex+1,vertex+1,vertex+4,vertex+5);
      }
    }
    const hull=new THREE.BufferGeometry();hull.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));hull.setIndex(indices);hull.computeVertexNormals();
    boat.add(new THREE.Mesh(hull,new THREE.MeshStandardMaterial({color:timber,side:THREE.DoubleSide,roughness:.88})));
    for(const side of [-1,1]){
      const line=[];
      for(let rib=0;rib<=ribs;rib++){
        const start=rib*12+(side>0?0:9);line.push(new THREE.Vector3(vertices[start],vertices[start+1]+.008,vertices[start+2]));
      }
      boat.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line),30,.033,5,false),mat(accent)));
    }
    for(const [bench,width] of [[-.8,.83],[0,.99],[.8,.83]])box('#bc8f66',bench,.176,0,.19,.043,width,boat);
    box('#bba177',-.64,.22,.09,1.24,.031,.07,boat).rotation.y=-.43;
    soft('#a18567',-.04,.218,-.16,.16,.033,.092,boat).rotation.y=-.43;
    boats.push({boat,z,angle});
  }
  makeBoat(-14.4,riverCenter(-14.4)+.55,-.13,'#d6a865');
  makeBoat(12.5,riverCenter(12.5)-.5,.18,'#557b6a');
  for(const group of [ground,outline,garden])batchStatic(group);
  return elapsed=>boats.forEach(({boat,z,angle},index)=>{
    const phase=elapsed*.67+index*1.4;
    boat.position.y=-.08+.032*Math.sin(phase);boat.position.z=z+.052*Math.sin(phase*.66);
    boat.rotation.set(.045*Math.sin(phase),angle+.024*Math.sin(phase*.49),.016*Math.cos(phase));
  });
}
