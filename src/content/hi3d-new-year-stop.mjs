import {stalls} from '../world/hi3d-village-layout.mjs';

const newYear='https://www.mkn.gov.my/web/ms/2024/02/13/menjelang-hari-ke-15-tahun-baru-cina/';

export const newYearMarket=stalls.newYear;
export const stop={id:'new-year',name:'New Year Market',place:'Lantern Market',icon:'福',accent:'#f0b674',x:newYearMarket.x,z:newYearMarket.z+1.7,host:'Wei Ming',signX:newYearMarket.x,signZ:newYearMarket.z+.65,markerY:3.45,markerZ:newYearMarket.z+.3,intro:'Wei Ming is preparing a Chinese New Year display. Look closely at his mandarin oranges and the red-and-gold firecracker-shaped ornament.'};

export const exhibits={
  mandarin:{name:'Mandarin oranges',kind:'FESTIVAL FOOD',description:'Wei Ming has set out whole mandarins and peeled segments at the Chinese New Year stall. Look for the dimpled skin and the pale veins of the fruit.',source:['National Security Council: Chinese New Year',newYear]},
  ornament:{name:'Firecracker ornament',kind:'FESTIVAL DECORATION',description:'Red and gold hanging decorations adorn the stall. This one evokes a string of firecrackers, but it is an inert ornament with a decorative plaque and tassel.',source:['National Security Council: Chinese New Year',newYear]},
};

export const points=[
  {id:'mandarin',name:'Mandarins',x:newYearMarket.x+.58,y:1.99,z:newYearMarket.z+.59,stop:stop.id},
  {id:'ornament',name:'Firecracker ornament',x:newYearMarket.x-1.03,y:2.39,z:newYearMarket.z+.81,stop:stop.id},
];
