import {displays} from '../world/hi3d-village-layout.mjs';

const heritage='https://www.heritage.gov.my/en/pengenalan-cawangan-adat-budaya/permainan-tradisi.html';

export const stop={...{id:'congkak', name:'Congkak', place:'Serambi Congkak', icon:'●', accent:'#e2d08a', x:displays.congkak.x+1.45,z:displays.congkak.z+1.4, host:'Pak Rahim',signX:displays.congkak.x,signZ:displays.congkak.z,arrival:[displays.congkak.x,displays.congkak.z+2.7]},intro:'Pak Rahim, a Malay Malaysian host, is ready to show you the board and play a short practice match.'};

export const exhibits={
  congkak:{name:'Congkak board',kind:'TRADITIONAL GAME',description:'Two players take turns sowing seeds or marbles into the holes of a board often carved to resemble a boat. The larger stores at either end collect seeds.',source:['Department of National Heritage',heritage],action:'Play a practice match'},
};

export const points=[
  {id:'congkak',name:'Congkak board',...displays.congkak,y:1.42,stop:'congkak'},
];
