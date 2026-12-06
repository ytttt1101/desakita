import {stage,stalls} from '../world/hi3d-village-layout.mjs';

const newYear='https://www.mkn.gov.my/web/ms/2024/02/13/menjelang-hari-ke-15-tahun-baru-cina/';

export const stop={...{id:'lion', name:'Lion Dance', place:'Lantern Courtyard', icon:'◈', accent:'#f0a58f', x:-1.8,z:stage.z+stage.depth/2+1.05, host:'Jia Wei',signX:stage.x,signZ:stage.z,arrival:[stage.x,stage.viewZ]},intro:'Jia Wei invites you to look at the lion costume and the stage lanterns before the performance. The ang pau stall is beside the Chinese house.'};

export const exhibits={
  lion:{name:'Lion dance costume',kind:'PERFORMANCE',description:'Performers coordinate their movements beneath a lion costume. In Malaysia, lion dance is seen at Chinese New Year and at other celebratory events. This model shows a stylized costume.',source:['Department of National Culture and Arts','https://pemetaanbudaya.jkkn.gov.my/senibudaya/detail/1250'],action:'Watch in the courtyard'},
  lantern:{name:'Red lantern',kind:'FESTIVAL DECORATION',description:'A ribbed, tasselled lantern from the village’s Chinese New Year display. The red lanterns mark the entrance to Jia Wei’s courtyard.',source:['National Security Council',newYear]},
  angpau:{name:'Ang pau',kind:'FESTIVAL GIFT',description:'An ang pau is a red envelope that holds money. Giving one, for example at Chinese New Year, is a way to share good wishes.',source:['National Security Council',newYear]},
};

export const points=[
  {id:'lion',name:'Lion costume',x:stage.x,y:2.52,z:stage.z+.44,stop:'lion'},
  {id:'lantern',name:'Lantern',x:stage.x+stage.lanternX,y:3.10,z:stage.z+stage.lanternZ,stop:'lion'},
  {id:'angpau',name:'Ang pau',x:stalls.angpau.x-.05,y:1.78,z:stalls.angpau.z+.56,stop:'lion'},
];
