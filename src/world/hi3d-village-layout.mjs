export const entrance={x:0,z:25.8,angle:0,gateZ:23.4};
export const villageBounds={x:35,near:27.4,far:-31.5};
export const roadWidth=4.95;
export const bridge={halfWidth:2.72,near:4.65,far:-1.65};
export const riverHalfWidth=2;
export const riverDeck={x:-10,z:1.63,width:4.04,depth:3};

export function riverCenter(x){
  return 1.5+1.05*Math.sin(x*.155)+.033*x;
}

export function onDryLand(x,z){
  return (Math.abs(x)<=bridge.halfWidth&&z>=bridge.far&&z<=bridge.near)||
    (Math.abs(x-riverDeck.x)<riverDeck.width/2&&Math.abs(z-riverDeck.z)<riverDeck.depth/2)||
    Math.abs(z-riverCenter(x))>=riverHalfWidth+.18;
}

export const houses={
  character:{x:-14.3,z:15.5,turn:1,width:6.5,depth:5},
  malay:{x:15.9,z:11.9,turn:-1,width:7.4,depth:5.5},
  indian:{x:-15.7,z:-13.4,turn:1,width:6.7,depth:5.2},
  chinese:{x:16.5,z:-14.4,turn:-1,width:6.2,depth:5.6}
};

export function housePoint({x,z,turn},along,forward){
  return {x:x+turn*forward,z:z-turn*along};
}

export function houseFootprint(house,halfWidth,back,front){
  const a=housePoint(house,-halfWidth,back),b=housePoint(house,halfWidth,front);
  return [Math.min(a.x,b.x),Math.max(a.x,b.x),Math.min(a.z,b.z),Math.max(a.z,b.z)];
}

export const homeGarden={...housePoint(houses.character,7.3,.85),width:4.55,depth:3.5};
const chineseStallRow=-6.7;

export const stalls={
  ketupat:{x:7.9,z:15.9},murukku:{x:-8.5,z:-5.9},angpau:{x:12.6,z:chineseStallRow},newYear:{x:7.5,z:chineseStallRow}
};
export const futureStalls=[
  {x:-18.1,z:-5.8,accent:'#ad7482'}, {x:19.7,z:chineseStallRow,accent:'#ad4a44'}
];
export const displays={batik:{x:6.35,z:9.65},wau:{x:9.65,z:9.65},congkak:{x:11.75,z:16.45},kolam:{x:-9.25,z:-12.8}};
export const stage={x:0,z:-24.65,viewZ:-18.9,width:11.2,depth:6.1,lanternX:3.74,lanternZ:-2.28};
export const cookingSpot={x:10.35,z:21.0};

export const outerLots={
  malay:{x:28.65,z:13.45,turn:-1,width:6.0,depth:4.45,name:'Dapur Dodol'},
  chinese:{x:29.05,z:-13.15,turn:-1,width:6.25,depth:4.55,name:'Kopitiam'},
  indian:{x:-28.10,z:-11.45,turn:1,width:4.55,depth:3.32,name:'Gerai Tosai'},
  bicycle:{x:-26.15,z:19.85,turn:1,width:2.58,depth:.9,name:'Bicycle'}
};

export const outerPaths={
  malay:[[13.7,17.9],[22.8,18.28],[24.55,16.42],[24.55,13.45]],
  chinese:[[16.8,-3.85],[18.6,-3.32],[23.0,-3.32],[24.63,-6.9],[24.63,-13.15]],
  indian:[[-17.8,-3.85],[-22.25,-4.48],[-24.2,-6.65],[-24.2,-11.45]],
  bicycle:[[-2.1,21.12],[-10.64,21.34],[-17.20,20.52],[-21.96,21.05],[-26.25,21.02]]
};
