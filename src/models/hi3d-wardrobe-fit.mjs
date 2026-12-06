import * as THREE from '../../vendor/three.module.min.js';
import {weaveCloth} from './hi3d-wardrobe-textiles.mjs';
import {fitsAvatar} from '../content/hi3d-outfits.mjs';
import {createGarmentSurface} from './hi3d-garment-surface.mjs';

const {smoothstep,lerp}=THREE.MathUtils;
const TAU=Math.PI*2;
const segmentCount=48;

function boundMesh(source,geometry,material,name){
  const mesh=new THREE.SkinnedMesh(geometry,material);
  mesh.name=name;
  mesh.bind(source.skeleton,source.bindMatrix);
  mesh.frustumCulled=false;
  return mesh;
}

export function createOutfitController(model,avatar){
  let source,base;
  const cache=new Map();
  let active='original';
  function piece(id){
    source??=model.getObjectByProperty('isSkinnedMesh',true);
    if(!source?.geometry.index)throw Error('Wardrobe requires the indexed avatar rig');
    base??=Math.min(...source.geometry.attributes.position.array.filter((_,index)=>index%3===1));
    if(!cache.has(id)){
      const group=buildLook(source,base,avatar,id);
      group.visible=false;
      source.parent.add(group);
      cache.set(id,group);
    }
    return cache.get(id);
  }
  return {
    get current(){return active;},
    apply(id){
      if(!fitsAvatar(avatar,id))return false;
      if(id===active)return true;
      const next=id==='original'?null:piece(id);
      if(cache.has(active))cache.get(active).visible=false;
      source.visible=!next;
      if(next)next.visible=true;
      active=id;
      return true;
    }
  };
}

function buildLook(source,base,avatar,id){
  const female=avatar==='female';
  const outfit=new THREE.Group();outfit.name=`Outfit: ${id}`;
  const bones=new Map(source.skeleton.bones.map((bone,index)=>[bone.name,index]));
  const fabrics=new Map();
  const metal=new THREE.MeshStandardMaterial({color:'#d7a64a',roughness:.48,metalness:.34});
  const darkKnot=new THREE.MeshStandardMaterial({color:'#151c33',roughness:.75});
  function cloth(name,edge=''){
    const key=`${name}/${edge}`;
    if(!fabrics.has(key))fabrics.set(key,weaveCloth(name,edge));
    return fabrics.get(key);
  }
  function bodyWeights(level){
    const chest=smoothstep(level,.335,.548);
    const neck=smoothstep(level,.571,.621)*.82;
    return [['Hips',(1-neck)*(1-chest)],['Spine',(1-neck)*chest],['Head',neck]];
  }
  function armWeights(side,level){
    const elbow=female?.45:.435,wrist=female?.378:.355;
    const forearm=1-smoothstep(level,elbow-.022,elbow+.038), hand=1-smoothstep(level,wrist-.018,wrist+.020);
    return [[`${side}_shoulder`,1-forearm],[`${side}_elbow`,forearm*(1-hand)],[`${side}_wrist`,forearm*hand]];
  }
  const wristY=female?.394:.357;
  const wristX=sign=>female?(sign>0?.192:.172):.175;
  const wristZ=sign=>female?(sign>0?.051:.044):(sign>0?.030:.040);
  const cuffSlope=female?.51:.44;
  function legWeights(side,level){
    const knee=female?.184:.192;
    const thigh=smoothstep(level,knee-.04,knee+.055),foot=1-smoothstep(level,.053,.098);
    const hips=smoothstep(level,female?.288:.314,female?.348:.369)*.85;
    return [['Hips',hips],[`${side}_thigh`,(1-hips)*thigh],[`${side}_shin`,(1-hips)*(1-thigh)*(1-foot)],[`${side}_foot`,(1-hips)*(1-thigh)*foot]];
  }
  function skirtWeights(x,level){
    const left=smoothstep(x,-.11,.11), travel=(1-smoothstep(level,.17,.32))*.82;
    return [['Hips',1-travel],...legWeights('left',level).filter(([bone])=>bone!=='Hips').map(([bone,weight])=>[bone,weight*travel*left]),...legWeights('right',level).filter(([bone])=>bone!=='Hips').map(([bone,weight])=>[bone,weight*travel*(1-left)])];
  }
  function blend(first,second,amount){
    const result=new Map(first.map(([bone,weight])=>[bone,weight*(1-amount)]));
    for(const [bone,weight] of second)result.set(bone,(result.get(bone)??0)+weight*amount);
    return [...result];
  }
  const body=(_,level)=>bodyWeights(level);
  const longBody=(x,level)=>blend(skirtWeights(x,level),bodyWeights(level),smoothstep(level,.29,.39));
  function topWeights(weights,x,level,z){
    const side=x>0?'left':'right',edge=smoothstep(Math.abs(x),.076,.157);
    const shoulder=smoothstep(level,.545,.588),underarm=smoothstep(level,.398,.483);
    const arm=edge*(1-shoulder)*lerp(smoothstep(Math.abs(x),.115,.153),1,underarm);
    return blend(weights(x,level,z),armWeights(side,level),arm);
  }
  function setSkin(geometry,weights){
    const pos=geometry.attributes.position;
    const indices=new Uint16Array(pos.count*4), values=new Float32Array(pos.count*4);
    for(let vertex=0;vertex<pos.count;vertex++){
      const influences=weights(pos.getX(vertex),pos.getY(vertex)-base,pos.getZ(vertex)).sort((first,second)=>second[1]-first[1]).slice(0,4);
      const total=influences.reduce((sum,[,weight])=>sum+weight,0);
      influences.forEach(([bone,weight],index)=>{
        indices[vertex*4+index]=bones.get(bone);values[vertex*4+index]=weight/total;
      });
    }
    geometry.setAttribute('skinIndex',new THREE.BufferAttribute(indices,4));
    geometry.setAttribute('skinWeight',new THREE.BufferAttribute(values,4));
  }
  function surface(name,material,rowCount,columnCount,sample,weights){
    const surface=createGarmentSurface(base);
    surface.patch(material,rowCount,columnCount,sample);
    const {geometry}=surface.finish();setSkin(geometry,weights);
    outfit.add(boundMesh(source,geometry,material,name));
  }
  function profileAt(profile,t){
    const travel=t*(profile.length-1),index=Math.min(profile.length-2,Math.floor(travel));
    return profile[index].map((value,axis)=>lerp(value,profile[index+1][axis],travel-index));
  }
  function shellPoint(profile,options,u,v){
      const [y,width,depth,offset]=profileAt(profile,v);
      const theta=(u-.5)*TAU,front=Math.cos(theta),side=Math.sin(theta);
      const pleat=(options.pleats??0)*v*(.58*Math.cos(theta*12)+.42*Math.cos(theta*19));
      const scallop=(options.scallop??0)*v**6*Math.cos(theta*13);
      const overlap=(options.wrap??0)*Math.exp(-((side+.35)**2)/.062)*Math.max(0,front)*v;
      const slit=(options.slit??0)*Math.abs(side)**24*v**5;
      const neckline=(options.neckline??0)*Math.max(0,front)**9*(1-v)**13;
      return [(width+pleat)*side,y+scallop+slit-neckline,offset+(depth+pleat+overlap)*front];
  }
  function shell(name,material,profile,weights,options={}){
    surface(name,material,(profile.length-1)*5,segmentCount,(u,v)=>shellPoint(profile,options,u,v),weights);
  }
  function stitchedTop(name,material,profile,options={}){
    const {sleeve=material,short=false,flare=.003,collar,neckline=0,weights=body}=options;
    const rows=(profile.length-1)*5,high=4,low=11;
    const skin=new THREE.MeshStandardMaterial({color:female?'#e5a879':'#e4a775',roughness:.88,side:THREE.DoubleSide});
    const surface=createGarmentSurface(base);
    const torso=(u,v)=>shellPoint(profile,options,u,v);
    surface.patch(material,rows,segmentCount,torso,{skip:(row,column)=>row>=high&&row<low&&((column>=8&&column<16)||(column>=32&&column<40))});
    surface.patch(collar??skin,4,segmentCount,(u,v)=>{
      const [x,y,z]=torso(u,0),theta=(u-.5)*TAU;
      const top=collar?.606:.612;
      return [lerp(x,.036*Math.sin(theta),v),lerp(y,top,v),lerp(z,(female?.047:.037)+.035*Math.cos(theta),v)];
    },{reverse:true});
    if(collar)surface.patch(skin,2,segmentCount,(u,v)=>{
      const theta=(u-.5)*TAU;
      return [.036*Math.sin(theta),lerp(.606,.616,v),(female?.047:.037)+.035*Math.cos(theta)];
    },{reverse:true});
    for(const sign of [-1,1]){
      const start=sign>0?32:8,end=start+8,center=start+4;
      const border=[];
      for(let column=center;column<end;column++)border.push([high,column]);
      for(let row=high;row<low;row++)border.push([row,end]);
      for(let column=end;column>start;column--)border.push([low,column]);
      for(let row=low;row>high;row--)border.push([row,start]);
      for(let column=start;column<=center;column++)border.push([high,column]);
      const sections=border.length-1;
      const midZ=female?.051:.036;
      const wrist=[wristX(sign),wristY,wristZ(sign),(female?.032:.030)+flare,female?.046:.041];
      const upper=[female?(sign>0?.132:.112):.136,.518,midZ,.033,.043];
      const elbow=[female?(sign>0?.163:.142):.143,female?.456:.433,midZ,.031,.039];
      const cuff=[elbow[0],.463,wristZ(sign),.029,.038];
      function armRing(index,shape){
        const [row,column]=border[index%sections];
        const theta=Math.PI/2+sign*Math.atan2((column-center)/4,1-2*(row-high)/(low-high));
        const [x,y,z,radius,depth]=shape,radial=Math.sin(theta)*radius;
        const outward=radial/Math.hypot(1,cuffSlope);
        return [sign*(x+outward),y+outward*cuffSlope,z+depth*Math.cos(theta)];
      }
      surface.patch(sleeve,18,sections,(_,v,row,index)=>{
        const [ring,segment]=border[index];
        const seam=torso(segment/segmentCount,ring/rows);
        const target=armRing(index,profileAt(short?[upper,cuff]:[upper,elbow,wrist],v));
        return seam.map((coordinate,axis)=>lerp(coordinate,target[axis],smoothstep(v,0,.49)));
      });
      if(short)surface.patch(skin,12,sections,(_,v,row,index)=>{
        const target=[wrist[0],wrist[1],wrist[2],.023,.030];
        return armRing(index,profileAt([cuff,target],v));
      });
    }
    const {geometry,materials}=surface.finish();
    setSkin(geometry,(x,level,z)=>topWeights(weights,x,level,z));
    outfit.add(boundMesh(source,geometry,materials,name));
  }
  function trousers(material,{wide=false,covered=0,cropped=false}={}){
    for(const sign of [-1,1]){
      const side=sign>0?'left':'right';
      const legs=cropped?[[.191,.083,.034,.040,.036],[.128,.083,.036,.043,.036],[.076,.082,.041,.040,.036]]:
        wide?[[.371,.067,.040,.050,.044],[.270,.073,.045,.054,.041],[.201,.085,.054,.060,.040],[.127,.086,.051,.051,.040],[.076,.082,.034,.041,.039]]:
        [[.376,.067,.041,.057,.040],[.270,.079,.044,.052,.040],[.171,.083,.042,.048,.036],[.076,.082,.042,.041,.036]];
      surface(`${side} trousers`,material,(legs.length-1)*7,32,(u,v)=>{
        const [y,center,radius,depth,z]=profileAt(legs,v);
        const theta=(u-.5)*TAU,crease=wide?.008*Math.cos(theta*6+y*72)*Math.sin(Math.PI*v):.0025*Math.cos(theta*5);
        return [sign*center+(radius+crease)*Math.sin(theta),y,z+(depth+crease)*Math.cos(theta)];
      },(x,level)=>blend(legWeights(side,level),longBody(x,level),covered?smoothstep(level,covered-.039,covered+.003):0));
    }
  }
  function button(name,x,y,z,size,material=metal){
    const geometry=new THREE.SphereGeometry(size,12,7).scale(1,1,.55).translate(x,y+base,z);
    setSkin(geometry,(_,level)=>bodyWeights(level));
    outfit.add(boundMesh(source,geometry,material,name));
  }
  function piping(name,points,radius,material=metal){
    const curve=new THREE.CatmullRomCurve3(points.map(([x,y,z])=>new THREE.Vector3(x,y+base,z)));
    const geometry=new THREE.TubeGeometry(curve,24,radius,6);
    setSkin(geometry,(_,level)=>bodyWeights(level));
    outfit.add(boundMesh(source,geometry,material,name));
  }
  function frogs(rows,material,offset=0){
    for(const [y,z,length] of rows){
      piping('Knotted fastening',[[offset-length,y,z-.004],[offset,y,z+.004],[offset+length,y,z-.004]],.0040,material);
      button('Silk knot',offset,y,z+.010,.007,material);
    }
  }
  const ladiesTop=[[.594,.043,.040,.044],[.553,.111,.066,.052],[.498,.110,.074,.055],[.445,.092,.071,.047],[.385,.101,.077,.043]];
  const menTop=[[.597,.045,.045,.034],[.548,.116,.070,.041],[.495,.115,.077,.044],[.428,.102,.080,.043],[.360,.108,.081,.042]];
  const clothSkirt=[[.401,.087,.061,.046],[.327,.099,.071,.044],[.249,.112,.092,.042],[.175,.125,.126,.039],[.098,.132,.150,.037]];
  switch(id){
    case 'kebaya':{
      const top=cloth('ivory','small');
      shell('Pleated gold skirt',cloth('gold','small'),clothSkirt,skirtWeights,{pleats:.013,wrap:.008});
      stitchedTop('Scalloped kebaya',top,[...ladiesTop,[.322,.122,.089,.044]],{neckline:.026,scallop:.006,flare:.010,weights:longBody});
      for(const sign of [-1,1])piping('Embroidered placket',[[sign*.027,.566,.096],[sign*.013,.504,.127],[sign*.009,.447,.120],[sign*.012,.330,.131]],.0030);
      button('Kerosang brooch',0,.462,.127,.015);
      break;
    }
    case 'cheongsam':{
      const dress=cloth('peony','small'),scarlet=cloth('scarlet','small');
      trousers(cloth('scarlet'),{cropped:true,covered:.133});
      stitchedTop('Fitted peony dress',dress,[...ladiesTop,[.302,.119,.092,.042],[.214,.129,.122,.040],[.105,.140,.151,.038]],{sleeve:scarlet,short:true,collar:scarlet,weights:longBody,pleats:.004,slit:.060});
      piping('Diagonal gold binding',[[.006,.595,.086],[.037,.567,.106],[.066,.541,.111],[.075,.515,.106]],.004);
      frogs([[.566,.104,.017],[.545,.112,.016],[.523,.111,.014]],metal,.052);
      break;
    }
    case 'baju-melayu':{
      const navy=cloth('navy');trousers(navy,{covered:.219});
      stitchedTop('Cekak Musang shirt',navy,menTop,{collar:navy,weights:longBody});
      shell('Woven samping',cloth('samping','broad'),[[.387,.119,.088,.044],[.345,.127,.094,.043],[.284,.140,.105,.042],[.219,.146,.119,.041]],longBody,{pleats:.005,wrap:.023});
      for(let row=0;row<4;row++)button('Silver shirt button',0,.577-row*.023,.093+row*.009,.0055);
      break;
    }
    case 'baju-kurung':{
      const green=cloth('emerald','broad');
      shell('Woven songket skirt',cloth('songket','broad'),clothSkirt,skirtWeights,{pleats:.008});
      stitchedTop('Long Baju Kurung tunic',green,[...ladiesTop,[.301,.121,.102,.042],[.243,.132,.115,.043]],{collar:cloth('emerald','small'),neckline:.007,flare:.005,weights:longBody});
      break;
    }
    case 'sari':{
      const wrap=cloth('orange','broad');
      shell('Pleated sari',wrap,clothSkirt,skirtWeights,{pleats:.017,wrap:.016});
      stitchedTop('Sari blouse',cloth('scarlet'),ladiesTop,{neckline:.019,sleeve:cloth('orange','small'),short:true,weights:longBody});
      surface('Draped pallu',cloth('pallu','broad'),30,14,(u,v)=>{
        const [x,y,z,width,rise]=profileAt([[-.084,.190,.147,.069,.028],[-.074,.346,.148,.075,.040],[-.020,.451,.144,.080,.048],[.038,.545,.131,.071,.023],[.061,.581,.101,.057,.017],[.059,.593,.049,.055,.016],[.063,.579,-.013,.059,.016],[.079,.533,-.038,.065,.015],[.106,.415,-.061,.077,-.015],[.115,.265,-.098,.075,-.015]],v);
        const fold=.003*Math.cos(u*TAU*4);
        return [x+(u-.5)*width,y-(u-.5)*rise,z+fold*(1-2*smoothstep(v,.5,.75))];
      },(x,level,z)=>topWeights(longBody,x,level,z));
      break;
    }
    case 'achkan':{
      const silver=cloth('silver','small');trousers(cloth('slate'),{wide:true,covered:.235});
      stitchedTop('Brocade achkan coat',silver,[...menTop,[.288,.137,.112,.043],[.235,.150,.124,.043]],{collar:silver,weights:longBody,wrap:.011,slit:.030});
      piping('Asymmetric placket',[[-.057,.565,.095],[-.044,.486,.119],[-.026,.405,.128],[.016,.323,.130]],.0025,darkKnot);
      for(let row=0;row<6;row++)button('Achkan button',-.055+row*.009,.555-row*.035,.102+Math.min(row,3)*.007,.0065,darkKnot);
      break;
    }
    case 'changshan':{
      const red=cloth('ruby','small'),jacket=cloth('charcoal','small'),scarlet=cloth('scarlet','small');
      trousers(cloth('black'),{cropped:true,covered:.131});
      shell('Long red robe',red,[[.381,.093,.067,.043],[.343,.104,.075,.043],[.220,.140,.115,.040],[.105,.145,.146,.040]],longBody,{pleats:.004,slit:.030});
      stitchedTop('Medallion jacket',jacket,[...menTop,[.345,.118,.094,.042]],{sleeve:scarlet,collar:scarlet,weights:longBody});
      frogs([[.552,.108,.029],[.502,.123,.031],[.452,.126,.031],[.402,.127,.031],[.358,.128,.027]],cloth('scarlet'));
      break;
    }
    case 'tang-jacket':{
      const indigo=cloth('indigo','small');trousers(cloth('black'));
      stitchedTop('Indigo brocade jacket',indigo,[...menTop,[.347,.122,.090,.042]],{collar:indigo,flare:.007,weights:longBody});
      frogs([[.553,.109,.027],[.510,.120,.030],[.469,.125,.031],[.420,.127,.030],[.366,.129,.029]],darkKnot);
      break;
    }
  }

  const original=source.geometry,positions=original.attributes.position,visible=[];
  const skinIndices=original.attributes.skinIndex,skinWeights=original.attributes.skinWeight;
  const handBones=new Set(['left_elbow','right_elbow','left_wrist','right_wrist'].map(name=>bones.get(name)));
  for(let index=0;index<original.index.count;index+=3){
    const triangle=[original.index.getX(index),original.index.getX(index+1),original.index.getX(index+2)];
    const x=triangle.reduce((sum,vertex)=>sum+positions.getX(vertex),0)/3;
    const y=triangle.reduce((sum,vertex)=>sum+positions.getY(vertex)-base,0)/3;
    const z=triangle.reduce((sum,vertex)=>sum+positions.getZ(vertex),0)/3;
    const head=y>(female?.601:.602)||(female&&y>.585&&Math.abs(x)>.126);
    const sign=Math.sign(x),wristEdge=wristY+cuffSlope*(Math.abs(x)-wristX(sign));
    const hands=y>(female?.305:.275)&&y<wristEdge+.008&&Math.abs(x)>(female?.141:.129)&&Math.abs(z-wristZ(sign))<(female?.059:.049)&&triangle.every(vertex=>{
      let grip=0;
      for(let slot=0;slot<4;slot++)if(handBones.has(skinIndices.getComponent(vertex,slot)))grip+=skinWeights.getComponent(vertex,slot);
      return grip>.54;
    });
    const shoes=y<(female?.068:.077)||(female&&y<.081&&z>.066&&Math.abs(x)>.037);
    if(head||shoes||hands)visible.push(...triangle);
  }
  const exposed=new THREE.BufferGeometry();
  for(const [name,attribute] of Object.entries(original.attributes))exposed.setAttribute(name,attribute);
  exposed.setIndex(visible);
  outfit.add(boundMesh(source,exposed,source.material,'Avatar face, hands and footwear'));
  return outfit;
}
