import * as THREE from '../../vendor/three.module.min.js';

const width=11.6;
const depth=10.4;
const darkWood='#543724';
const wood='#8b5632';
const lightWood='#bd8350';
const cream='#f0dfb8';

export function buildHomeInterior(scene){
  const blocks=[];
  const boxGeo=new THREE.BoxGeometry(1,1,1);
  const roundGeo=new THREE.SphereGeometry(1,12,8);
  const materials=new Map();
  function box(color,x,y,z,sx,sy,sz,parent=scene){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.88}));
    const mesh=new THREE.Mesh(boxGeo,materials.get(color));
    mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);parent.add(mesh);
    return mesh;
  }
  function orb(color,x,y,z,sx,sy,sz,parent=scene){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.88}));
    const mesh=new THREE.Mesh(roundGeo,materials.get(color));
    mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);parent.add(mesh);
    return mesh;
  }
  function beam(color,start,end,size=.09,parent=scene){
    const a=new THREE.Vector3(...start),b=new THREE.Vector3(...end),delta=b.clone().sub(a);
    const mesh=box(color,...a.clone().add(b).multiplyScalar(.5).toArray(),size,delta.length(),size,parent);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    return mesh;
  }
  function cylinder(color,x,y,z,top,bottom,height,parent=scene,segments=12){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.88}));
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(top,bottom,height,segments),materials.get(color));
    mesh.position.set(x,y,z);parent.add(mesh);
    return mesh;
  }
  function disc(color,x,y,z,radius,parent=scene){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.88}));
    const mesh=new THREE.Mesh(new THREE.CircleGeometry(radius,32),materials.get(color));
    mesh.position.set(x,y,z);parent.add(mesh);
    return mesh;
  }

  scene.background=new THREE.Color('#d7d4be');
  scene.add(new THREE.HemisphereLight('#fff4d8','#725640',2.05));
  const sun=new THREE.DirectionalLight('#ffe3b2',2.1);
  sun.position.set(-4,8,5);scene.add(sun);
  const glow=new THREE.PointLight('#ffd994',19,14,2);
  glow.position.set(0,3.1,-.4);scene.add(glow);

  box('#63442f',0,-.17,0,width,.3,depth);
  for(let plank=-11;plank<=11;plank++){
    box(plank%2?'#9b6840':'#a97548',plank*.52,.012,0,.49,.055,depth-.08);
  }
  for(const side of [-1,1])box(darkWood,side*5.52,2.15,0,.18,.17,depth);
  box(darkWood,0,2.15,-4.92,width,.17,.18);
  box(darkWood,-3.28,2.15,4.92,4.55,.17,.18);
  box(darkWood,3.28,2.15,4.92,4.55,.17,.18);
  for(let row=0;row<15;row++){
    const y=.20+row*.24;
    for(let board=-5;board<=5;board++){
      box(row%3?'#d8bd66':'#cfb25a',board*1.1,y,-5.08,1.08,.22,.13);
      box(row%3?'#d8bd66':'#cfb25a',-5.73,y,board*.94,.13,.22,.94);
      box(row%3?'#d8bd66':'#cfb25a',5.73,y,board*.94,.13,.22,.94);
    }
  }
  for(const x of [-5.54,-3.3,0,3.3,5.54]){
    box(darkWood,x,1.93,-4.94,.19,3.95,.20);
    box(darkWood,x,1.93,4.94,.19,3.95,.20);
  }
  box(darkWood,-3.28,1.93,4.94,4.55,3.95,.20);
  box(darkWood,3.28,1.93,4.94,4.55,3.95,.20);
  box(darkWood,0,3.73,4.94,2.02,.36,.20);
  box(darkWood,0,3.73,-4.94,width,.36,.20);

  for(const x of [-4.56,-2.30,0,2.30,4.56]){
    beam(darkWood,[x,3.86,-4.78],[x+(x<0?-.24:.24),3.12,.15],.13);
  }
  for(let slat=0;slat<10;slat++){
    const x=-4.5+slat;
    box('#805237',x,3.22,-4.82,.065,.45,.10);
  }

  function window(side,z){
    const x=side*5.61;
    box('#643f2b',x,2.12,z,.15,1.72,1.72);
    box('#8bc5c0',x+side*.09,2.12,z,.05,1.48,1.48);
    box('#dbbd77',x+side*.14,2.12,z,.08,1.58,.09);
    box('#dbbd77',x+side*.14,2.12,z,.08,.09,1.58);
    for(const offset of [-.36,0,.36])box('#597f72',x+side*.17,2.12,z+offset,.07,1.46,.045);
    for(const curtainSide of [-1,1]){
      box('#4f91a0',x-side*.19,2.16,z+curtainSide*.91,.15,1.78,.44);
      for(let fold=0;fold<3;fold++)box('#73b2b5',x-side*.28,2.16,z+curtainSide*(.76+fold*.13),.04,1.72,.035);
      box('#e4bd70',x-side*.32,3.08,z+curtainSide*.80,.30,.15,.65);
      orb('#efd48c',x-side*.34,2.32,z+curtainSide*.54,.08,.12,.08);
    }
  }
  window(-1,.9);window(1,.9);

  box(darkWood,-2.48,2.52,-4.83,1.05,1.16,.14);
  box('#d7c69b',-2.48,2.52,-4.73,.83,.94,.045);
  box('#597d77',-2.48,2.52,-4.70,.69,.79,.035);
  for(let petal=0;petal<4;petal++){
    const angle=petal*Math.PI/2;
    const bloom=orb('#d99a62',-2.48+Math.cos(angle)*.14,2.53+Math.sin(angle)*.14,-4.67,.075,.12,.035);
    bloom.rotation.z=angle;
  }
  const batikCenter=box('#ecd491',-2.48,2.53,-4.64,.14,.14,.035);batikCenter.rotation.z=Math.PI/4;
  disc('#563d2e',2.52,2.55,-4.78,.44);
  disc('#d2b875',2.52,2.55,-4.75,.36);
  disc('#ede0bd',2.52,2.55,-4.72,.29);
  beam(darkWood,[2.52,2.55,-4.69],[2.52,2.76,-4.69],.035);
  beam(darkWood,[2.52,2.55,-4.68],[2.68,2.48,-4.68],.025);
  orb('#986a43',2.52,2.55,-4.65,.045,.045,.025);

  const rugX=0,rugZ=-.60;
  box('#6b4035',rugX,.06,rugZ,6.1,.06,5.1);
  box('#e4d3ad',rugX,.098,rugZ,5.78,.035,4.78);
  box('#9e5947',rugX,.12,rugZ,5.28,.026,4.28);
  box('#e9d8b7',rugX,.14,rugZ,5.04,.024,4.04);
  const medallion=box('#a35e49',0,.166,rugZ,1.12,.025,.78);medallion.rotation.y=Math.PI/4;
  const center=box('#d2b875',0,.185,rugZ,.38,.025,.38);center.rotation.y=Math.PI/4;
  for(const [x,z] of [[-2,-1],[2,-1],[-2,1],[2,1]]){
    const motif=box('#668174',x,.166,rugZ+z,.34,.025,.34);motif.rotation.y=Math.PI/4;
  }

  function chair(x,z,turn=0){
    const group=new THREE.Group();group.position.set(x,0,z);group.rotation.y=turn;scene.add(group);
    box(darkWood,0,.48,0,1.18,.16,.96,group);
    box('#bd8957',0,.58,-.02,.96,.12,.72,group);
    for(const side of [-1,1]){
      for(const front of [-1,1])box(wood,side*.48,.27,front*.37,.12,.54,.12,group);
      box(lightWood,side*.51,.84,.39,.13,.78,.13,group);
      beam(lightWood,[side*.48,.68,-.34],[side*.51,1.20,.39],.075,group);
      box(wood,side*.50,.82,-.02,.13,.13,.81,group);
      for(let slat=-2;slat<=2;slat++){
        const back=box(wood,slat*.17,.96,.39,.055,.50,.06,group);
        if(Math.abs(slat)===2)back.rotation.z=slat*.035;
      }
      box(lightWood,side*.52,.75,-.10,.15,.13,.68,group);
    }
    for(const side of [-1,1])beam(wood,[side*.48,.10,.37],[side*.48,.48,.37],.09,group);
  }
  chair(-2.50,-1.40,-Math.PI/2);
  chair(2.50,-1.40,Math.PI/2);

  const settee=new THREE.Group();settee.position.set(0,0,.20);scene.add(settee);
  box(darkWood,0,.48,0,3.28,.17,.98,settee);
  for(const x of [-.78,.78]){
    box('#bd8957',x,.59,-.04,1.42,.13,.76,settee);
    box('#d0a16c',x,.67,-.04,1.28,.035,.67,settee);
  }
  box(darkWood,0,.72,.39,3.28,.14,.17,settee);
  box(darkWood,0,1.02,.39,3.28,.14,.17,settee);
  box(lightWood,0,.76,.285,3.02,.065,.055,settee);
  for(const x of [-1.34,-1.00,-.66,-.32,0,.32,.66,1.00,1.34]){
    const slat=box('#986540',x,.86,.39,.105,.30,.12,settee);
    if(Math.abs(x)>1.2)slat.rotation.z=Math.sign(x)*.06;
  }
  for(const side of [-1,1]){
    box(darkWood,side*1.52,.79,.02,.20,.63,1.04,settee);
    box(lightWood,side*1.52,1.11,-.01,.26,.12,1.12,settee);
    for(const z of [-.38,.38])box(wood,side*1.40,.26,z,.13,.52,.13,settee);
  }
  for(const x of [-1.36,1.36])for(const z of [-.38,.38])box(wood,x,.25,z,.13,.50,.13,settee);

  const tableZ=-1.40;
  box('#815436',0,.72,tableZ,2.38,.16,1.34);
  for(const x of [-1,1])for(const z of [-.49,.49])box(darkWood,x,.37,tableZ+z,.13,.70,.13);
  box('#e9ddc3',0,.812,tableZ,2.14,.035,1.10);
  box('#bf9d6d',0,.835,tableZ,1.72,.018,.23);
  for(const x of [-.91,-.62,.62,.91])orb('#ded0b5',x,.85,tableZ,.075,.018,.075);

  const potX=.70,potZ=tableZ+.32;
  orb('#7c6550',potX,1.04,potZ,.25,.22,.24);
  cylinder('#b4905f',potX,1.245,potZ,.13,.16,.09);
  orb('#c6a66f',potX,1.305,potZ,.07,.045,.07);
  beam('#8b7250',[potX-.18,1.08,potZ],[potX-.43,1.22,potZ],.09);
  const handle=new THREE.Mesh(new THREE.TorusGeometry(.15,.035,7,18,Math.PI),materials.get('#7c6550'));
  handle.position.set(potX+.23,1.07,potZ);handle.rotation.z=Math.PI/2;scene.add(handle);
  for(const cupX of [.05,.55,1.05]){
    cylinder('#a6784d',cupX,.925,tableZ-.16,.095,.12,.15);
    cylinder('#d3b980',cupX,.999,tableZ-.16,.102,.102,.025);
  }

  box('#70452f',0,.57,-4.25,3.18,.94,.72);
  box('#aa7042',0,1.08,-4.25,3.28,.13,.80);
  for(const x of [-1.40,1.40])for(const z of [-4.51,-3.99])box(darkWood,x,.25,z,.15,.50,.15);
  for(const side of [-1,1]){
    box('#593b2b',side*.77,.62,-3.875,.99,.62,.045);
    box('#a87242',side*.77,.62,-3.84,.83,.48,.035);
    box('#593b2b',side*.77,.62,-3.81,.035,.43,.035);
    orb('#d0ad70',side*.08,.62,-3.78,.04,.04,.025);
  }
  box('#352b26',0,1.97,-4.10,1.92,1.30,.58);
  box('#67452f',0,1.97,-3.795,1.77,1.16,.055);
  box('#201f1d',-.22,2.00,-3.755,1.18,.87,.045);
  box('#61766e',-.22,2.00,-3.722,1.04,.73,.025);
  box('#819084',-.22,2.00,-3.704,.91,.58,.012);
  box('#42372f',.63,1.99,-3.752,.39,.94,.045);
  for(const y of [1.71,1.84,1.97,2.10,2.23])orb('#927650',.63,y,-3.718,.026,.026,.018);
  for(const y of [1.72,1.94,2.16])orb('#d1b478',.75,y,-3.70,.052,.052,.028);
  orb('#af5945',.75,1.52,-3.70,.055,.055,.028);
  box('#b08b58',0,2.64,-4.10,1.16,.10,.38);
  beam('#4d4438',[-.46,2.69,-4.10],[-.82,3.12,-4.10],.035);
  beam('#4d4438',[-.46,2.69,-4.10],[-.10,3.12,-4.10],.035);
  box('#b08b58',0,1.31,-4.10,1.04,.12,.52);

  box(darkWood,4.80,.92,-2.35,.38,1.84,2.08);
  box(lightWood,4.56,.88,-2.35,.12,1.61,1.88);
  for(const y of [.48,1.22,1.86])box(darkWood,4.48,y,-2.35,.10,.09,1.82);
  for(const z of [-2.83,-1.87])box(wood,4.45,1.18,z,.12,.58,.055);
  orb('#bd8051',4.37,1.47,-2.71,.16,.20,.16);
  cylinder('#e1c786',4.37,1.69,-2.71,.085,.11,.08);
  orb('#617f86',4.37,1.51,-1.98,.20,.11,.16);
  box('#eee0c2',4.37,1.62,-1.98,.24,.055,.18);

  const wardrobe=new THREE.Group();wardrobe.position.set(closetAnchor.x,0,closetAnchor.z);scene.add(wardrobe);
  box(darkWood,0,1.18,0,1.00,2.16,1.78,wardrobe);
  box('#6d422d',0,.19,0,1.12,.22,1.90,wardrobe);
  box(lightWood,0,2.28,0,1.10,.12,1.90,wardrobe);
  for(const z of [-.74,.74])box(wood,-.36,.18,z,.20,.28,.20,wardrobe);
  const wardrobeFace=.53;
  for(const z of [-.42,.42]){
    box('#805137',wardrobeFace,1.27,z,.075,1.70,.80,wardrobe);
    box(darkWood,wardrobeFace+.045,1.34,z,.025,1.18,.54,wardrobe);
    box('#89593a',wardrobeFace+.065,1.34,z,.025,1.08,.44,wardrobe);
    orb('#62402d',wardrobeFace+.09,.66,z,.035,.20,.19,wardrobe);
    orb('#bd8350',wardrobeFace+.11,.66,z,.025,.13,.12,wardrobe);
    beam(lightWood,[wardrobeFace+.07,2.30,z-.43],[wardrobeFace+.07,2.49,z-.22],.065,wardrobe);
    beam(lightWood,[wardrobeFace+.07,2.49,z-.22],[wardrobeFace+.07,2.49,z+.22],.065,wardrobe);
    beam(lightWood,[wardrobeFace+.07,2.49,z+.22],[wardrobeFace+.07,2.30,z+.43],.065,wardrobe);
  }
  for(const z of [-.87,0,.87])box(lightWood,wardrobeFace+.075,1.27,z,.085,1.82,.07,wardrobe);
  for(const y of [.40,2.14])box(lightWood,wardrobeFace+.075,y,0,.085,.08,1.78,wardrobe);
  for(const z of [-.055,.055])orb('#d1b478',wardrobeFace+.15,1.30,z,.055,.065,.045,wardrobe);
  beam(darkWood,[.56,2.34,-.94],[.56,2.55,-.48],.12,wardrobe);
  beam(darkWood,[.56,2.55,-.48],[.56,2.62,0],.12,wardrobe);
  beam(darkWood,[.56,2.62,0],[.56,2.55,.48],.12,wardrobe);
  beam(darkWood,[.56,2.55,.48],[.56,2.34,.94],.12,wardrobe);

  box('#65452f',-4.78,.39,1.55,.92,.72,1.18);
  box('#a26b41',-4.78,.79,1.55,.99,.12,1.24);
  box('#d9c596',-4.78,.80,1.55,.68,.035,.89);
  box('#9c6640',-4.78,1.08,1.55,.64,.50,.70);
  for(const x of [-5.13,-4.43])box('#65452f',x,1.08,1.55,.04,.48,.04);
  orb('#d4b87b',-4.78,1.12,1.93,.035,.035,.025);

  for(const x of [-4,-2,0,2,4])box('#744a32',x,3.48,0,.12,.20,depth);
  for(let slat=0;slat<15;slat++)box('#8e6847',-5.0+slat*.70,3.45,0,.045,.09,depth-.12);

  blocks.push(
    [-1.42,1.42,-2.07,-.73],
    [-3.12,-1.88,-1.99,-.81],
    [1.88,3.12,-1.99,-.81],
    [-1.85,1.85,-.40,.80],
    [-1.85,1.85,-4.70,-3.72],
    [4.12,5.40,-3.50,-1.18],
    [-5.60,-4.48,-3.62,-1.48],
    [-5.28,-4.22,.84,2.24]
  );
  return {blocks,wardrobe};
}

export const closetAnchor={x:-5.02,y:2.57,z:-2.55};
export const interiorEntrance={x:-1,z:1.5};
export const interiorBounds={left:-5.28,right:5.28,back:-4.68,front:4.20};
