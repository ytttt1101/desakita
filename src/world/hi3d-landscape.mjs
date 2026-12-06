import * as THREE from '../../vendor/three.module.min.js';
import {bridge,entrance,housePoint,houses,outerPaths,riverCenter,riverDeck,riverHalfWidth,roadWidth,stage,villageBounds} from './hi3d-village-layout.mjs';

export function buildGround(scene,kit){
  const {box,flat,rand,orb,col,beam,blocks,shape}=kit;
  box('#a0ac81',0,-.52,0,158,.40,152);
  function strip(color,low,high,lowY,highY){
    const vertices=[],indices=[];
    const rim=villageBounds.x+6;
    for(let x=-rim;x<=rim;x+=.5){
      const vertex=vertices.length/3;
      vertices.push(x,lowY,low(x),x,highY,high(x));
      if(vertex)indices.push(vertex-2,vertex-1,vertex,vertex,vertex-1,vertex+1);
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geometry.setIndex(indices);geometry.computeVertexNormals();
    shape(geometry,color,0,0,0,1,1,1);
  }
  const south=x=>riverCenter(x)+riverHalfWidth;
  const north=x=>riverCenter(x)-riverHalfWidth;
  strip('#9caf76',()=>villageBounds.far-6,north,0,0);
  strip('#92a96f',south,()=>villageBounds.near+5,0,0);
  strip('#9c9674',north,x=>north(x)+.44,0,-.25);
  strip('#a99d76',x=>south(x)-.44,south,-.25,0);
  strip('#579a87',north,south,-.116,-.116);
  strip('#65b5a8',x=>north(x)+.48,x=>south(x)-.48,-.114,-.114);
  strip('#78c7bb',x=>riverCenter(x)-.53,x=>riverCenter(x)+.62,-.112,-.112);
  const ripples=[];
  for(let index=0;index<48;index++){
    const x=(rand()-.5)*(villageBounds.x+4)*2,offset=(rand()-.5)*2.56;
    if(Math.abs(x)<bridge.halfWidth+.55)continue;
    const line=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:index%3?'#c5ebe0':'#e3fbef',transparent:true,opacity:.5,depthWrite:false}));
    line.rotation.x=-Math.PI/2;line.scale.set(.35+rand()*.84,.030+rand()*.061,1);
    line.position.set(x,-.101,riverCenter(x)+offset);scene.add(line);
    ripples.push({line,x,offset,phase:index*.72});
  }
  for(let plank=bridge.far+.09;plank<bridge.near;plank+=.22){
    box(['#bc885c','#ca986a','#af7d54'][Math.floor(rand()*3)],0,.004,plank,bridge.halfWidth*2+.22,.076,.208);
  }
  for(const side of [-1,1]){
    const x=side*(bridge.halfWidth+.07);
    const back=bridge.far+.13,front=bridge.near-.13;
    for(let post=0;post<=5;post++){
      const z=back+(front-back)*post/5;
      col('#8a6045',x,.43,z,.112,.94);orb('#e0b982',x,.925,z,.12,.067,.12);
    }
    for(const y of [.44,.78])beam('#a16d49',[x,y,back],[x,y,front],.085);
    blocks.push([x-.08,x+.08,back,front]);
  }
  const sand='#d4b694';
  function path(x1,z1,x2,z2,width){
    box(sand,(x1+x2)/2,.004,(z1+z2)/2,width,.014,Math.hypot(x2-x1,z2-z1)).rotation.y=Math.atan2(x2-x1,z2-z1);
    for(const [x,z] of [[x1,z1],[x2,z2]])flat(sand,x,z,width/2,width/2,.011);
  }
  for(const [start,end] of [[stage.z+stage.depth/2,bridge.far],[bridge.near,entrance.z+1.5]]){
    box(sand,0,.004,(start+end)/2,roadWidth,.014,end-start);
  }
  flat(sand,0,entrance.z+1.5,roadWidth/2,1.3,.011);
  for(const house of Object.values(houses)){
    const door=housePoint(house,0,house.depth/2+1.1);
    path(house.turn*-2.15,door.z,door.x,door.z,1.52);
  }
  path(-18.5,-3.85,16.8,-3.85,1.65);
  path(2.1,17.9,14.3,17.9,1.65);
  for(const route of Object.values(outerPaths))for(let index=1;index<route.length;index++)path(...route[index-1],...route[index],1.72);
  flat(sand,0,stage.viewZ-.48,7.8,2.67,.015);
  for(let index=0;index<112;index++){
    const x=(rand()-.5)*48,z=(rand()-.5)*55;
    if(Math.abs(x)<roadWidth/2+.5||Math.abs(z-riverCenter(x))<3.3||[17.9,-3.85,...Object.values(houses).map(house=>house.z)].some(pathZ=>Math.abs(z-pathZ)<1.6))continue;
    flat(index%2?'#94ae72':'#a6bd83',x,z,.35+rand()*.94,.26+rand()*.55,.007);
  }
  for(let index=0;index<70;index++){
    const x=(rand()-.5)*(villageBounds.x+5)*2;
    if(Math.abs(x)<bridge.halfWidth+.7)continue;
    const z=riverCenter(x)+(index%2?1:-1)*(2.10+rand()*.42);
    if(index%2&&Math.abs(x-riverDeck.x)<riverDeck.width/2+.25)continue;
    orb(index%3?'#aaa486':'#908b79',x,.04,z,.19+rand()*.32,.10+rand()*.17,.18+rand()*.20).rotation.y=rand()*3;
  }
  for(const side of [-1,1])for(let z=stage.viewZ;z<=entrance.z+1;z+=.56){
    if(z>bridge.far-.45&&z<bridge.near+.4)continue;
    orb('#c3ad8e',side*(roadWidth/2+rand()*.26),.023,z,.16+rand()*.11,.037,.13+rand()*.092);
  }
  return {ripples};
}

export function buildLandscape(kit,scene){
  const {beam,col,orb,shadow,rand}=kit;
  function palm(x,z,height){
    const lean=(rand()-.5)*1.4; const topX=x+lean;
    beam('#8b6340',[x,0,z],[x+lean*.35,height*.52,z-.12],.26);
    beam('#9c7248',[x+lean*.35,height*.52,z-.12],[topX,height,z],.22);
    for(let band=1;band<9;band++){
      const fraction=band/9; col('#78583b',x+lean*fraction*.86,height*fraction,z-.1,.151,.052);
    }
    orb('#597b34',topX,height,z,.43,.35,.42);
    for(let leaf=0;leaf<8;leaf++){
      const angle=(leaf+.2)*Math.PI/4, length=1.55+rand()*.9, dx=Math.cos(angle),dz=Math.sin(angle);
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0, dx*length*.47+dz*.32,.12,dz*length*.47-dx*.32, dx*length*.51,.35,dz*length*.51, dx*length*.45-dz*.35,.08,dz*length*.45+dx*.35, dx*length,-.54,dz*length],3));
      geo.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]); geo.computeVertexNormals();
      const piece=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:['#466f43','#588847','#75a555','#377045'][leaf%4],side:THREE.DoubleSide,roughness:1})); piece.position.set(topX,height,z); scene.add(piece);
    }
  }
  function tree(x,z,height){
    shadow(x+.3,z+.45,height*.51,height*.42);
    col('#795638',x,height*.33,z,.22,height*.66);
    for(let crown=0;crown<7;crown++){
      const phase=crown*Math.PI*.71, radius=crown ? height*.23 : 0;
      kit.soft(['#688f55','#8eb16b','#9cba74','#a7be79'][crown%4],x+Math.cos(phase)*radius,height*(crown ? .88+rand()*.28:1.05),z+Math.sin(phase)*radius,height*.31,height*.31,height*.28);
    }
  }
  for(const [x,z,height] of [[-20.6,18,5.9],[-20.9,-14.5,5.6],[21.5,9,6.2],[21.5,15.8,6.4],[21.9,-15.1,6.9],[-21,5.8,6.5],[22.8,-9,5.8]]) palm(x,z,height);
  for(const [x,z,height] of [[-22,6.1,3.6],[-20.8,20.4,3.8],[21.1,19.8,3.6],[-20.4,10.8,3.1]]) tree(x,z,height);
  for(let border=0;border<37;border++){
    const span=border%3;
    const x=span===0 ? -villageBounds.x-3-rand()*11 : span===1 ? villageBounds.x+3+rand()*10 : (rand()-.5)*(villageBounds.x+4)*2;
    const z=span===2 ? villageBounds.far-2-rand()*13 : -29+rand()*55;
    tree(x,z,2.8+rand()*3);
  }
  for(let hill=0;hill<13;hill++) orb(['#849581','#91a28c','#9aab9a'][hill%3],-53+hill*8,-4,-40-rand()*11,13+rand()*7,8+rand()*8,11+rand()*8);
  const beds=[[-5,11.5,1.2],[4.6,12.8,.8],[9.2,6.5,1],[-7.6,-1.9,1.4],[5,-7.5,.75],[4.8,-14,1.2],[-17.7,7.1,1.2],[17.5,6.7,1.3],[6.9,20,1.03],[-13.7,20.6,1.5],[4.9,-18,1.4]];
  for(const [x,z,radius] of beds){
    kit.flat('#7f8e66',x,z,radius,radius*.62,.015);
    for(let sprig=0;sprig<17;sprig++){
      const angle=rand()*Math.PI*2,distance=radius*Math.sqrt(rand())*.95;
      const fx=x+Math.cos(angle)*distance,fz=z+Math.sin(angle)*distance*.60,h=.16+rand()*.27;
      const leaf=orb(['#566b49','#687d53','#899b62'][sprig%3],fx,h*.29,fz,.18,h*.60,.12);
      leaf.rotation.z=(rand()-.5)*1.2;leaf.rotation.y=angle;
      if(sprig%2===0){
        const color=['#e5bc73','#cc927e','#f2dfbd','#a89aae'][sprig%4===0?sprig/4%4:3];
        col('#60764e',fx,h*.55,fz,.021,h);
        orb(color,fx,h,fz,.09,.071,.09);
      }
    }
  }
}
