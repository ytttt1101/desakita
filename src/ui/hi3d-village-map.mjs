import {bridge,displays,entrance,futureStalls,homeGarden,houses,outerLots,outerPaths,riverCenter,riverDeck,roadWidth,stage,stalls,villageBounds} from '../world/hi3d-village-layout.mjs';

export function createVillageMap(svg){
  const namespace='http://www.w3.org/2000/svg';
  function add(tag,attributes,text){
    const element=document.createElementNS(namespace,tag);
    for(const [key,value] of Object.entries(attributes))element.setAttribute(key,value);
    if(text)element.textContent=text;
    svg.append(element);
    return element;
  }
  const side=Math.ceil(villageBounds.x),top=Math.ceil(villageBounds.near),bottom=Math.floor(villageBounds.far),height=top-bottom;
  svg.setAttribute('viewBox',`${-side-1} ${-top-1} ${2*side+2} ${height+2}`);
  const waypoints=Array.from({length:2*side+1},(_,index)=>index-side);
  add('rect',{x:-side,y:-top,width:side*2,height,rx:4,fill:'#dbe5cc'});
  add('path',{d:`M0 ${-entrance.z} V${-stage.z}`,stroke:'#bd9e76','stroke-width':roadWidth,'stroke-linecap':'round'});
  for(const route of Object.values(outerPaths))add('polyline',{points:route.map(([x,z])=>`${x},${-z}`).join(' '),stroke:'#bd9e76','stroke-width':1.55,fill:'none','stroke-linejoin':'round','stroke-linecap':'round'});
  add('polyline',{points:waypoints.map(x=>`${x},${-riverCenter(x)}`).join(' '),fill:'none',stroke:'#82bbc0','stroke-width':4});
  add('rect',{x:-bridge.halfWidth,y:-bridge.near,width:2*bridge.halfWidth,height:bridge.near-bridge.far,rx:.35,fill:'#ab7652'});
  add('rect',{x:riverDeck.x-riverDeck.width/2,y:-riverDeck.z-riverDeck.depth/2,width:riverDeck.width,height:riverDeck.depth,rx:.28,fill:'#ab7652'});
  for(const {x,z} of [...Object.values(stalls),...futureStalls]){
    add('rect',{x:x-1.35,y:-z-.65,width:2.7,height:1.3,rx:.4,fill:futureStalls.some(stall=>stall.x===x&&stall.z===z)?'#f7f1dd':'#b06758'});
  }
  function label(point,name,fill,width=7){
    const {x,z}=point;
    add('rect',{x:x-width/2,y:-z-1.75,width,height:3.5,rx:.7,fill});
    add('text',{x,y:-z+.59,'text-anchor':'middle','font-size':1.45,fill:'#fff9e8','font-weight':750},name);
  }
  label(houses.character,'My house','#587f6f',8);label(houses.malay,'Malay','#975b4d');
  label(homeGarden,'Kebun','#687a4f',5.8);
  label(houses.indian,'Indian','#875e7a');label(houses.chinese,'Chinese','#a75349');
  label(outerLots.malay,outerLots.malay.name,'#975b4d',10.3);label(outerLots.chinese,outerLots.chinese.name,'#a75349',8.5);
  label(outerLots.indian,outerLots.indian.name,'#875e7a',9.9);label(outerLots.bicycle,outerLots.bicycle.name,'#587f6f',7.5);
  label(stage,'Stage','#875348',9);label({x:0,z:entrance.gateZ},'Gate','#706245',5.5);
  add('circle',{cx:displays.kolam.x,cy:-displays.kolam.z,r:1.25,fill:'#ba7993'});
  for(const point of [displays.wau,displays.congkak])add('circle',{cx:point.x,cy:-point.z,r:.76,fill:'#976f52'});
  const marker=add('circle',{r:.84,fill:'#273e40',stroke:'#fffdf4','stroke-width':.35});
  return function update({x,z}){
    marker.setAttribute('cx',x.toFixed(2));marker.setAttribute('cy',(-z).toFixed(2));
  };
}
