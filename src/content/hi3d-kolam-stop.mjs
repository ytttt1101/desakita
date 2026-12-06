import {displays} from '../world/hi3d-village-layout.mjs';

export const stop={...{id:'kolam', name:'Kolam', place:'Laman Kolam', icon:'✦', accent:'#d7a9e2', x:displays.kolam.x-1,z:displays.kolam.z+3.1, host:'Arun',signX:displays.kolam.x,signZ:displays.kolam.z},intro:'Arun, a Malaysian Indian artist, has made a floor pattern for the fair. Look closely and then try tracing one.'};

export const exhibits={
  kolam:{name:'Kolam',kind:'FLOOR ART',description:'Kolam patterns are drawn on the floor, often near an entrance. Rice flour can be used to make the design. In Malaysia you may see kolam during Deepavali, though the art is not limited to the festival.',source:['Tourism Malaysia','https://www.tourism.gov.my/index.php/media/view/deepavali-open-house-2007'],action:'Trace a kolam'},
};

export const points=[
  {id:'kolam',name:'Kolam',...displays.kolam,y:.66,stop:'kolam'},
];
