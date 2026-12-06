import {frame,feedback,makeActivatable} from './hi3d-workshop-ui.mjs';

export function kolam(container,stamp){
  const columns=5;
  const pattern=[2,6,5,10,15,16,20,21,22,23,24,18,19,14,9,8,4,3,2];
  const point=index=>[39+Math.floor(index%columns)*45,25+Math.floor(index/columns)*45];
  const path=indices=>indices.map(point).map(pair=>pair.join(',')).join(' ');
  const dots=Array.from({length:25},(_,index)=>{
    const [x,y]=point(index);return `<g class="kolam-dot" data-dot="${index}" tabindex="0" role="button" aria-label="Dot ${index+1}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle cx="${x}" cy="${y}" r="5" fill="#ceb88e" pointer-events="none"/></g>`;
  }).join('');
  container.innerHTML=frame('Trace a kolam','LAMAN KOLAM  /  WORKSHOP 03','Arun uses dots to guide a floor design. Follow the highlighted dots to complete this simplified digital pattern.',`<div class="work"><svg class="craft-art kolam-art" viewBox="0 0 258 229" aria-label="Kolam dot grid"><rect width="258" height="229" rx="14" fill="#684b42"/><polyline points="${path(pattern)}" fill="none" stroke="#c8a886" stroke-width="2" stroke-dasharray="4 5"/><polyline id="kolam-line" fill="none" stroke="#ffdb8e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg><div class="bar"><button class="quiet" id="reset-kolam">Start over</button></div><div class="feedback" role="status"></div></div>`);
  const items=[...container.querySelectorAll('.kolam-dot')]; let index=0; let tracing=false;
  function refresh(){
    for(const item of items){
      const dot=Number(item.dataset.dot), next=pattern[index]===dot;
      item.querySelector('circle:last-child').setAttribute('fill',next?'#a6e2b1':'#ceb88e');
      item.querySelector('circle:last-child').setAttribute('r',next?'8':'5');
      item.setAttribute('aria-label',`Dot ${dot+1}${next?' (next)':''}`);
    }
    container.querySelector('#kolam-line').setAttribute('points',path(pattern.slice(0,index)));
  }
  function trace(dot){
    if(index===pattern.length)return;
    if(dot!==pattern[index]){if(dot!==pattern[index-1]) feedback(container,'Follow the mint-green dot.');return;}
    index++;refresh();
    if(index===pattern.length){stamp('kolam');feedback(container,'Your kolam is complete. Passport stamp earned!');}
    else feedback(container,`${index} of ${pattern.length} dots traced`);
  }
  for(const item of items) makeActivatable(item,()=>trace(Number(item.dataset.dot)));
  const svg=container.querySelector('svg');
  svg.style.touchAction='none';
  svg.addEventListener('pointerdown',event=>{tracing=true;const dot=event.target.closest('[data-dot]');if(dot) trace(Number(dot.dataset.dot));});
  svg.addEventListener('pointermove',event=>{
    if(!tracing||!event.buttons)return;
    const dot=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-dot]');if(dot&&svg.contains(dot)) trace(Number(dot.dataset.dot));
  });
  for(const name of ['pointerup','pointercancel','pointerleave'])svg.addEventListener(name,()=>{tracing=false;});
  container.querySelector('#reset-kolam').onclick=()=>{index=0;refresh();feedback(container,'Start at the mint-green dot.');};
  refresh(); feedback(container,'Start at the mint-green dot.');
}
