import * as THREE from '../../vendor/three.module.min.js';
import {houseFootprint} from './hi3d-village-layout.mjs';
import {tiledRoof} from './hi3d-tiled-roof.mjs';

const cedar='#92582e',dark='#583724',plank='#b47741',gold='#e4b074',stone='#b29a7a',green='#60734b';

export function buildTimberHouse(scene,kit,plot,raised=false){
  const {box,beam,mat,soft,col,shadow,batchStatic,blocks}=kit;
  const {x,z,turn,width,depth}=plot;
  const group=new THREE.Group();group.position.set(x,0,z);group.rotation.y=turn*Math.PI/2;scene.add(group);
  shadow(x+.32,z+.35,depth*.79,width*.72);
  const floor=raised?1.08:.47,front=depth/2,porch=front+(raised?1.38:1.13),wallTop=floor+2.38;
  const roof={width:width+.82,center:(porch-front)/2,span:(porch+front)/2+.45,eave:wallTop+.11,rise:raised?1.32:1.68,accent:dark};
  if(raised){
    for(const along of [-width*.42,0,width*.42])for(const row of [-front+.25,front-.45,porch-.11]){
      box(stone,along,.115,row,.56,.23,.54,group);
      box(dark,along,.52,row,.26,1.04,.26,group);
    }
    box(cedar,0,.84,-.09,width+.16,.19,depth,group);
  }else{
    box(stone,0,.19,.48,width+.13,.38,depth+.96,group);
    for(let block=0;block<12;block++){
      const along=(block-5.5)*width/12;
      box(block%3?'#c2a888':'#af9576',along,.18,porch-.136,width/12-.027,.34,.10,group);
    }
  }
  box(cedar,0,floor-.082,(porch-front)/2,width+.20,.164,porch+front,group);
  for(let board=0;board<13;board++){
    const along=(board-6)*width/13;
    box(board%3?plank:'#a76e40',along,floor-.015,front+.52,width/13-.024,.042,porch-front+.31,group);
  }
  box(cedar,0,(floor+wallTop)/2,0,width,wallTop-floor,depth,group);
  for(let level=0;level<12;level++){
    const height=floor+.10+level*.197,color=level%3?plank:'#a36939';
    for(const side of [-1,1]){
      box(color,0,height,side*front,width,.176,.074,group);
      box(color,side*width/2,height,0,.074,.176,depth,group);
    }
  }
  for(const side of [-1,1]){
    box(cedar,side*(width/2-.20),(floor+wallTop)/2,porch-.16,.20,wallTop-floor,.21,group);
    box(stone,side*(width/2-.20),floor+.048,porch-.16,.34,.10,.34,group);
    beam(dark,[side*(width/2-.20),wallTop-.49,porch-.16],[side*(width/2-.69),wallTop-.06,porch-.16],.13,group);
    beam(dark,[side*(width/2-.20),wallTop-.49,porch-.16],[side*(width/2-.20),wallTop-.03,porch-.66],.13,group);
  }
  function window(parent,along,y,z){
    box(dark,along,y,z,1.09,1.13,.11,parent);
    for(const side of [-1,1]){
      const shade=new THREE.Shape();const edge=along+side*.443;
      shade.moveTo(edge,y+.45);shade.lineTo(along+side*.085,y+.45);
      shade.quadraticCurveTo(along+side*.12,y+.06,along+side*.286,y-.10);
      shade.quadraticCurveTo(along+side*.32,y-.34,along+side*.273,y-.44);
      shade.lineTo(edge,y-.44);shade.closePath();
      const curtain=new THREE.Mesh(new THREE.ShapeGeometry(shade,10),mat(side<0?'#efcf9a':'#fae0b1'));
      curtain.position.z=z+.061;parent.add(curtain);
      box(dark,along+side*.674,y,z+.094,.309,1.00,.13,parent).rotation.y=side*.11;
      for(let slat=0;slat<6;slat++)box('#bb783c',along+side*.674,y+(slat-2.5)*.15,z+.17,.259,.119,.037,parent);
      box(gold,along+side*.505,y,z+.11,.071,1.05,.086,parent);
    }
    box(plank,along,y+.54,z+.105,1.15,.095,.17,parent);
    box(gold,along,y-.53,z+.134,1.22,.107,.225,parent);
  }
  for(const side of [-1,1]){
    window(group,side*1.87,floor+1.27,front+.051);
    const end=new THREE.Group();end.position.x=side*width*.50;end.rotation.y=side*Math.PI/2;group.add(end);
    window(end,0,floor+1.27,.041);
    batchStatic(end);
  }
  box(dark,0,floor+1.04,front+.067,1.40,2.10,.14,group);
  const leafCount=raised?2:1;
  for(let leaf=0;leaf<leafCount;leaf++){
    const along=(leaf-(leafCount-1)/2)*.589,span=raised?.558:1.10;
    box(cedar,along,floor+1.03,front+.154,span,1.91,.07,group);
    for(let panel=0;panel<(raised?2:4);panel++){
      const across=raised?along:(panel-1.5)*.257,height=raised?floor+.5+panel*.97:floor+1.03;
      box(plank,across,height,front+.199,raised?.40:.236,raised?.71:1.79,.036,group);
    }
    soft('#865327',raised?along*.28:.37,floor+.97,front+.256,.064,.061,.038,group);
  }
  const stepCount=raised?5:2,stepDepth=.235;
  for(let step=0;step<stepCount;step++){
    const height=floor*(step+1)/(stepCount+1);
    box(raised?plank:stone,0,height/2,porch+(stepCount-step-.5)*stepDepth,1.72,height,stepDepth+.003,group);
  }
  if(raised){
    for(const side of [-1,1]){
      beam(gold,[side*.92,.14,porch+stepCount*stepDepth],[side*.92,floor+.12,porch],.12,group);
      const start=side*1.10,end=side*(width*.50-.13);
      for(const h of [floor+.14,floor+.72])beam(gold,[start,h,porch-.029],[end,h,porch-.029],.105,group);
      for(let slat=0;slat<=8;slat++)box(slat%2?green:'#738151',start+(end-start)*slat/8,floor+.43,porch-.034,.211,.53,.09,group);
      for(const shift of [-.26,.26]){
        const center=(start+end)/2+shift;
        for(const direction of [-1,1])for(const level of [-1,1]){
          beam(gold,[center+direction*.22,floor+.43,porch+.045],[center,floor+.43+level*.194,porch+.045],.053,group);
        }
      }
    }
    for(const along of [-1.87,0,1.87]){
      box(dark,along,wallTop-.12,front+.090,1.14,.27,.10,group);
      for(let petal=-3;petal<=3;petal++){
        const carve=soft(plank,along+petal*.121,wallTop-.11-Math.abs(petal)*.014,front+.15,.029,.154,.026,group);
        carve.rotation.z=-petal*.38;
      }
    }
  }
  function gables({width,center,span,eave,rise},color){
    const silhouette=new THREE.Shape();silhouette.moveTo(-span,eave-.10);silhouette.lineTo(span,eave-.10);silhouette.lineTo(0,eave+rise-.038);silhouette.closePath();
    const material=new THREE.MeshStandardMaterial({color,side:THREE.DoubleSide,roughness:1});
    for(const side of [-1,1]){
      const end=new THREE.Mesh(new THREE.ShapeGeometry(silhouette),material);
      end.rotation.y=Math.PI/2;end.position.set(side*(width/2-.33),0,center);group.add(end);
      for(let line=1;line<6;line++){
        const fraction=line/7,across=span*(1-fraction);
        beam(dark,[side*(width/2-.319),eave+rise*fraction,center-across],[side*(width/2-.319),eave+rise*fraction,center+across],.04,group);
      }
    }
  }
  gables(roof,plank);tiledRoof(group,kit,roof);
  if(raised){
    const upper={width:width-.06,center:.10,span:2.46,eave:4.47,rise:1.42,accent:gold};
    box(cedar,0,4.43,.10,width-.15,.18,4.73,group);
    gables(upper,green);tiledRoof(group,kit,upper);
    for(const side of [-1,1])for(const offset of [-.27,.27])for(const direction of [-1,1])for(const half of [-1,1]){
      const end=side*(upper.width/2-.31),mid=.10+offset;
      beam(gold,[end,4.91,mid+direction*.22],[end,4.91+half*.24,mid],.06,group);
    }
  }
  for(const side of [-1,1]){
    const along=side*(raised?2.83:2.32),near=porch+.34;
    col('#9e5330',along,.20,near,.237,.39,group);
    col('#684631',along,.395,near,.246,.047,group);
    for(let leaf=0;leaf<6;leaf++){
      const angle=leaf*Math.PI/3;
      soft(leaf%2?'#688940':'#80a549',along+Math.sin(angle)*.18,.61+leaf%2*.07,near+Math.cos(angle)*.18,.095,.27,.17,group).rotation.set(Math.cos(angle)*.70,0,-Math.sin(angle)*.70);
    }
  }
  blocks.push(houseFootprint(plot,width/2+.12,-front-.11,porch+.17));
  blocks.push(houseFootprint(plot,.89,porch,porch+stepCount*stepDepth));
  batchStatic(group);
}
