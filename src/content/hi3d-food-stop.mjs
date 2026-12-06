import {stalls} from '../world/hi3d-village-layout.mjs';

export const stop={...{id:'food', name:'Food Stalls', place:'Pasar Warisan', icon:'◆', accent:'#c6dc94', x:stalls.murukku.x-.8,z:stalls.murukku.z+1.85, host:'Uncle Ravi',signX:stalls.murukku.x,signZ:stalls.murukku.z},intro:'Uncle Ravi is sharing murukku by the Indian house. Across the bridge, look for ketupat beside the Malay house. You can inspect both from here.'};

export const exhibits={
  ketupat:{name:'Ketupat',kind:'FOOD HERITAGE',description:'Rice is cooked inside a pouch woven from leaves, such as young coconut leaves. The rice expands to fill the pouch. Ketupat is a familiar part of many Hari Raya tables.',source:['Department of National Heritage','https://www.heritage.gov.my/en/koleksi-penerbitan.html?download=8%3Abab-dalam-buku-siri-1-pelestarian-warisan-makanan-tradisional-melayu#page=39']},
  murukku:{name:'Murukku',kind:'FOOD HERITAGE',description:'Murukku is a crisp, savory spiral snack. In Malaysia, it is among the snacks served by some families for Deepavali.',source:['Ministry of Health Malaysia','https://www.moh.gov.my/images/04-penerbitan/rujukan/pemakanan/589d763e4e042eng.pdf#page=19']},
};

export const points=[
  {id:'ketupat',name:'Ketupat',x:stalls.ketupat.x-.25,y:1.86,z:stalls.ketupat.z+.69,stop:'food'},
  {id:'murukku',name:'Murukku',x:stalls.murukku.x-.07,y:1.86,z:stalls.murukku.z+.69,stop:'food'},
];
