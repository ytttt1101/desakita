import {displays} from '../world/hi3d-village-layout.mjs';

export const stop={...{id:'batik', name:'Batik & Wau', place:'Malay House Yard', icon:'✿', accent:'#f2bc73', x:7.8,z:11.3, host:'Encik Azlan', signX:7.9,signZ:9.65},intro:'Encik Azlan, a Malay Malaysian maker, has set out a cloth sample and a wau. Pick one to take a closer look.'};

export const exhibits={
  batik:{name:'Batik canting',kind:'TEXTILE CRAFT',description:'In hand-drawn batik, a tool called a canting lays hot wax onto cloth. The wax keeps dye from spreading across the lines, letting the maker color different parts of a motif.',source:['Kraftangan Malaysia','https://kraftangan.gov.my/en/services/download/pdf/jenis-tekstil/152-malaysian-batik/file#page=3'],action:'Paint batik'},
  wau:{name:'Wau bulan',kind:'KITE MAKING',description:'Look for the crescent-shaped tail of this traditional kite. Makers shape its bamboo frame and decorate it with colorful paper. Wau bulan is closely associated with Kelantan.',source:['Department of National Culture and Arts','https://pemetaanbudaya.jkkn.gov.my/senibudaya/detail/696'],action:'Decorate and fly a wau'},
};

export const points=[
  {id:'batik',name:'Batik',...displays.batik,y:1.45,z:displays.batik.z+.1,stop:'batik'},
  {id:'wau',name:'Wau',...displays.wau,y:2.12,stop:'batik'},
];
