import * as THREE from '../../vendor/three.module.min.js';
import {houseFootprint,outerLots} from './hi3d-village-layout.mjs';
import {tiledRoof} from './hi3d-tiled-roof.mjs';

const timber='#815338',darkWood='#573a2c',sand='#d0a579',gold='#d4a65e';
const ring=new THREE.TorusGeometry(1,.044,7,30);
const potShape=new THREE.LatheGeometry([[.04,0],[.72,0],[.87,.09],[1,.32],[.97,.59],[.83,.80],[.71,.89],[.73,1]].map(([width,height])=>new THREE.Vector2(width,height)),24);

export function buildOuterDistricts(scene,kit){
  const {box,orb,soft,col,shape,beam,label,flat,shadow,blocks,batchStatic,mat}=kit;
  const amber=new THREE.MeshStandardMaterial({color:'#efcd85',emissive:'#e6a245',emissiveIntensity:.72,roughness:.68});
  function plot(lot){
    const group=new THREE.Group();group.name=lot.name;group.position.set(lot.x,0,lot.z);group.rotation.y=lot.turn*Math.PI/2;
    scene.add(group);shadow(lot.x+.30,lot.z+.27,lot.depth*.70,lot.width*.67);
    return group;
  }
  function plankDeck(group,width,depth){
    box('#9e8264',0,.04,.30,width,.09,depth,group);
    for(let board=0;board<Math.ceil(width/.25);board++){
      const count=Math.ceil(width/.25),step=width/count;
      box(board%3?'#b59069':'#a9815d',(board+.5)*step-width/2,.096,.30,step-.015,.035,depth-.035,group);
    }
  }
  function sign(group,name,subtitle,y,z,width,color){group.add(label(name,subtitle,0,y,z,width,color));}
  function pot(group,x,y,z,radius,height,finish='#b5834e'){
    shape(potShape,finish,x,y,z,radius,height,radius,group);
    orb(gold,x,y+height*.98,z,radius*.75,height*.16,radius*.75,group);
    col('#a9703b',x,y+height*1.15,z,radius*.15,height*.19,group);
    for(const side of [-1,1])shape(ring,finish,x+side*radius*.90,y+height*.68,z,radius*.30,radius*.24,radius*.23,group);
  }
  function wovenLamp(group,x,y,z,radius){
    const glow=orb('#efcd85',x,y,z,radius*.67,radius*.88,radius*.67,group);glow.material=amber;
    for(let band=0;band<6;band++){
      const phase=(band+.5)/6,diameter=radius*(.60+Math.sin(phase*Math.PI)*.46);
      shape(ring,band%2?'#a66d34':'#c5914e',x,y+(phase-.5)*radius*1.85,z,diameter,diameter,diameter,group).rotation.x=Math.PI/2;
    }
    for(let rib=0;rib<9;rib++){
      const angle=rib*Math.PI*2/9,dx=Math.cos(angle)*radius,dz=Math.sin(angle)*radius;
      beam('#ab733e',[x+dx*.67,y+radius*.85,z+dz*.67],[x+dx*1.04,y+radius*.11,z+dz*1.04],.023,group);
      beam('#ab733e',[x+dx*1.04,y+radius*.11,z+dz*1.04],[x+dx*.66,y-radius*.85,z+dz*.66],.023,group);
    }
  }
  function rumbiaRoof(group,width,depth,eave,rise){
    const pitch=Math.atan2(rise,depth/2),length=Math.hypot(rise,depth/2);
    for(const side of [-1,1]){
      box('#997b53',0,eave+rise/2,side*depth/4,width,.106,length,group).rotation.x=side*pitch;
      const count=Math.ceil(width/.087);
      for(let rib=0;rib<=count;rib++){
        const x=(rib/count-.5)*width;
        const shade=['#a68a61','#b49a70','#a2855c','#b79869'][rib%4];
        beam(shade,[x,eave+.015,side*(depth/2+.038*(rib%3))],[x,eave+rise+.048,0],.063,group);
      }
      beam(timber,[-width/2,eave-.10,side*depth/2],[width/2,eave-.10,side*depth/2],.11,group);
    }
    beam('#826546',[-width/2-.08,eave+rise+.06,0],[width/2+.08,eave+rise+.06,0],.141,group);
  }
  function flowerSwag(group,x,width,y,z,drop,colors){
    const anchors=[];
    for(let bead=0;bead<=20;bead++){
      const t=bead/20,bx=x+(t-.5)*width,by=y-drop*Math.sin(t*Math.PI);
      orb(colors[bead%colors.length],bx,by,z,.068,.067,.058,group);
      anchors.push(new THREE.Vector3(bx,by,z));
    }
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(anchors),22,.014,4,false),mat('#65814a')));
  }

  const malay=outerLots.malay,m=new THREE.Group();
  const kitchen=plot(malay);kitchen.add(m);
  plankDeck(kitchen,6.18,4.75);rumbiaRoof(kitchen,6.65,4.89,3.20,1.35);
  for(const x of [-2.71,2.71])for(const z of [-1.86,1.63]){
    box(timber,x,1.61,z,.22,3.18,.22,m);
    box('#9d8669',x,.23,z,.39,.37,.39,m);
    beam(darkWood,[x,2.51,z],[x*.77,3.04,z],.13,m);
    beam(timber,[x,2.51,z],[x,3.04,z*.65],.125,m);
  }
  box(darkWood,0,3.05,1.62,5.55,.21,.20,m);
  for(let board=0;board<19;board++)box(board%3?'#a67951':'#9c7049',(board-9)*.285,1.0,-1.98,.263,1.82,.10,m);
  box(darkWood,0,1.1,1.51,5.43,.18,.96,m);
  for(let row=0;row<4;row++)for(let index=0;index<15;index++){
    const muted=['#9d8a72','#ad9d81','#b4a083','#948372'][(row*7+index*3)%4];
    const x=-2.50+(index+(row%2)*.35)*.35;
    soft(muted,x,.22+row*.212,1.92,.188,.129,.12,m);
  }
  box('#9b8165',0,.55,1.49,5.34,.92,.80,m);
  for(const x of [-1.8,-.71,.73,1.92])pot(m,x,1.23,1.53,.35+Math.abs(x)*.06,.37+Math.abs(x)*.095,x>0?'#ad7549':'#bb914f');
  for(const x of [-1.92,0,1.92]){
    beam(darkWood,[x,3.14,1.63],[x,2.66,1.68],.038,m);wovenLamp(m,x,2.47,1.69,.25);
    flowerSwag(m,x*.85,1.66,.95,2.025,.21,['#daba70','#edcb87','#9f784c']);
  }
  const wok=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshStandardMaterial({color:'#524038',roughness:.92,side:THREE.DoubleSide}));
  wok.position.set(-1.54,1.07,-.42);wok.scale.set(.82,.44,.78);m.add(wok);
  col('#665249',-1.54,.38,-.42,.54,.48,m);
  orb('#784825',-1.54,1.015,-.42,.63,.059,.62,m);
  beam('#a9804e',[-1.70,1.09,-.44],[-.77,1.89,-.75],.049,m);
  for(const x of [.31,1.16,2]){
    box('#8b5939',x,.78,-.88,.73,.10,.68,m);
    for(const dx of [-.26,.26])for(const z of [-1.12,-.64])box(darkWood,x+dx,.43,z,.08,.65,.08,m);
    pot(m,x,.87,-.88,.25,.29);
  }
  sign(kitchen,'DAPUR DODOL','DAPUR KAMPUNG',3.06,1.78,2.52,'#684733');
  blocks.push(houseFootprint(malay,3.03,-2.16,2.20));batchStatic(m);batchStatic(kitchen);

  const chinese=outerLots.chinese,cafe=plot(chinese);
  plankDeck(cafe,6.52,5.37);
  const brick=['#818077','#939083','#a29b87','#aba38e','#8b897f'];
  box('#d0ae86',0,2.03,-.06,6.02,3.95,4.34,cafe);
  for(let row=0;row<16;row++)for(let tile=0;tile<13;tile++){
    const x=(tile-6)*.45+(row%2)*.08,y=.159+row*.238;
    if(row>8&&Math.abs(x)<2.25)continue;
    if(row<=8&&Math.abs(x)<2.10)continue;
    box(brick[(row*7+tile)%5],x,y,2.115,.438,.211,.094,cafe);
  }
  for(let row=0;row<16;row++)for(let brickIndex=0;brickIndex<10;brickIndex++)for(const side of [-1,1]){
    const z=(brickIndex-4.5)*.424+(row%2)*.08,y=.159+row*.238;
    box(brick[(row*3+brickIndex)%5],side*3.025,y,z,.079,.211,.402,cafe);
  }
  box('#704139',0,2.22,2.19,6.09,.21,.15,cafe);
  box('#744737',0,1.18,2.19,4.62,1.78,.10,cafe);
  box('#bd9f75',0,1.48,2.245,3.98,1.04,.12,cafe);
  box('#573d30',0,1.01,2.57,4.46,.135,.83,cafe);
  for(const x of [-1.75,-.88,0,.88,1.75]){
    box('#9f5e3f',x,3.17,2.18,.76,1.0,.16,cafe);
    box('#e9cd94',x,3.16,2.268,.62,.82,.04,cafe);
    for(const height of [2.98,3.28])box('#8e6247',x,height,2.303,.63,.038,.05,cafe);
    box('#825333',x,3.16,2.307,.043,.82,.047,cafe);
    col('#d4bf9f',x,1.105,2.67,.16,.048,cafe);
    col(x%2?'#af7562':'#e7cc9c',x+.023,1.175,2.66,.096,.104,cafe);
  }
  for(const side of [-1,1]){
    box('#80583e',side*2.65,1.04,2.74,.12,2.0,.13,cafe);
    box(darkWood,side*2.11,2.32,2.18,.13,.81,.14,cafe);
    orb('#bb4434',side*2.45,1.93,2.88,.225,.255,.225,cafe);
    col(gold,side*2.45,1.59,2.88,.026,.21,cafe);
  }
  const canvasStripe=['#ae453b','#d9a073','#b54f43'];
  for(let strip=0;strip<22;strip++){
    const x=(strip-10.5)*.25;
    box(canvasStripe[strip%3],x,2.37,2.56,.252,.057,1.03,cafe).rotation.x=.17;
    box(canvasStripe[strip%3],x,2.23,3.056,.25,.168,.036,cafe);
  }
  tiledRoof(cafe,kit,{width:6.75,span:2.44,center:-.02,eave:4.02,rise:1.24,accent:'#615750'});
  for(const side of [-1,1])for(const end of [-1,1]){
    const x=side*3.29,z=end*2.38;
    beam('#616864',[x-.17*side,4.12,z-end*.34],[x+.11*side,4.32,z+end*.05],.136,cafe);
    orb('#6a726b',x+.11*side,4.33,z+end*.05,.092,.10,.093,cafe);
  }
  sign(cafe,'KOPITIAM','KEDAI KOPI',2.75,2.39,2.88,'#773c33');
  blocks.push(houseFootprint(chinese,3.10,-2.25,2.67));batchStatic(cafe);

  function wheel(group,x,y,z,radius,finish){
    shape(ring,'#332d2a',x,y,z,radius,radius,radius,group);
    shape(ring,finish,x,y,z,radius*.92,radius*.92,radius*.92,group);
    for(let spoke=0;spoke<14;spoke++){
      const angle=spoke*Math.PI/7;
      beam(finish,[x,y,z],[x+Math.cos(angle)*radius*.91,y+Math.sin(angle)*radius*.91,z],.014,group);
    }
    shape(ring,finish,x,y,z,radius*.14,radius*.14,radius*.14,group);
  }
  const indian=outerLots.indian,cart=plot(indian);
  plankDeck(cart,4.95,3.63);
  const bamboo='#bd965d',ink='#47324c';
  box(ink,0,.60,.29,3.61,.9,1.19,cart);box('#955c3b',0,1.07,.29,3.86,.13,1.37,cart);
  for(let reed=0;reed<36;reed++){
    const x=(reed-17.5)*.099;
    col(reed%3?bamboo:'#b48750',x,.60,.923,.038,.83,cart);
  }
  for(const x of [-1.77,1.77])for(const z of [-.50,.91]){
    col(bamboo,x,1.42,z,.065,2.69,cart);
    for(let joint=0;joint<6;joint++)col('#956d45',x,.30+joint*.415,z,.076,.026,cart);
  }
  rumbiaRoof(cart,4.39,2.35,2.76,.66);
  for(const x of [-1.06,1.06]){
    wovenLamp(cart,x,2.27,.57,.22);
    flowerSwag(cart,x,1.80,2.58,1.16,.22,['#eead49','#f1cb79','#e5dec0']);
  }
  for(const x of [-1.25,-.52,.37,1.16])pot(cart,x,1.15,.25,.22,.26,x<0?'#be9652':'#9d6c45');
  box('#626153',.61,1.167,.67,.74,.04,.33,cart);
  box('#5d7446',.61,1.195,.67,.69,.014,.301,cart);
  const dosa=soft('#d99355',.63,1.245,.66,.28,.043,.102,cart);dosa.rotation.y=-.22;
  for(const x of [-1.27,1.27])wheel(cart,x,.406,1.05,.38,bamboo);
  sign(cart,'GERAI TOSAI','TOSAI & CHUTNEY',1.72,.986,2.08,'#5d3f56');
  blocks.push(houseFootprint(indian,2.03,-.78,1.29));batchStatic(cart);

  const bike=outerLots.bicycle,bicycle=new THREE.Group();bicycle.name='Parked kampung bicycle';
  bicycle.position.set(bike.x,0,bike.z);bicycle.rotation.y=-.31;scene.add(bicycle);
  shadow(bike.x,bike.z,1.33,.44);
  const frame='#436253',metal='#a9a08b';
  wheel(bicycle,-.82,.48,0,.46,metal);wheel(bicycle,.82,.48,0,.46,metal);
  const axle=[-.06,.48,0],seat=[-.32,1.04,0],head=[.56,1.02,0],rear=[-.82,.48,0],front=[.82,.48,0];
  for(const [from,to] of [[rear,seat],[rear,axle],[axle,seat],[seat,head],[axle,head],[head,front]])beam(frame,from,to,.042,bicycle);
  beam(metal,[.54,1,0],[.48,1.23,0],.039,bicycle);
  beam(metal,[.48,1.23,-.22],[.48,1.23,.22],.034,bicycle);
  for(const side of [-1,1])beam(darkWood,[.48,1.23,side*.15],[.48,1.23,side*.245],.042,bicycle);
  soft('#624c3e',-.35,1.11,0,.174,.044,.094,bicycle);
  shape(ring,metal,-.06,.48,.047,.119,.119,.119,bicycle);
  beam(metal,[-.06,.48,.066],[.055,.40,.12],.026,bicycle);box(darkWood,.062,.393,.149,.121,.028,.10,bicycle);
  box('#ba915c',.77,.981,0,.36,.22,.29,bicycle);
  for(let band=0;band<5;band++){
    const y=.898+band*.039;
    beam('#dfb478',[.585,y,.151],[.96,y,.151],.018,bicycle);
    beam('#99764a',[.585,y,-.151],[.96,y,-.151],.018,bicycle);
  }
  blocks.push([bike.x-1.29,bike.x+1.29,bike.z-.38,bike.z+.38]);batchStatic(bicycle);
}
