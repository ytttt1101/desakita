import {colors,palette,frame,updatePalette,feedback,makeActivatable} from './hi3d-workshop-ui.mjs';

export function batik(container,stamp){
  const petal='M 0 -14 C -20 -34 -26 -62 0 -94 C 26 -62 20 -34 0 -14 Z';
  const motif=Array.from({length:8},(_,index)=>`<path class="batik-piece" tabindex="0" role="button" aria-label="Paint petal ${index+1}" data-petal="${index}" d="${petal}" transform="translate(230 118) rotate(${index*45})" fill="#bd9e70"/>`).join('');
  container.innerHTML=frame('Paint a batik motif','BALAI SENI  /  WORKSHOP 01','Batik can use wax to resist dye and preserve lines. In this digital exercise, pick a dye and fill the eight petals inside their wax-outline guides.',`<div class="work"><svg class="craft-art" viewBox="0 0 460 236" aria-label="Batik fabric with eight paintable petals"><defs><pattern id="cloth" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M 9 0 L 18 9 L 9 18 L 0 9 Z" fill="none" stroke="#d5b584" stroke-opacity=".25"/></pattern></defs><rect x="3" y="3" width="454" height="230" rx="8" fill="#69533f"/><rect x="8" y="8" width="444" height="220" rx="6" fill="url(#cloth)" stroke="#e9c88e" stroke-width="2"/>${motif}<circle cx="230" cy="118" r="12" fill="#e3b961" stroke="#fff0ba" stroke-width="3"/></svg><div class="bar" aria-label="Dye colors">${palette()}<button class="primary" id="finish" disabled>Finish batik</button></div><div class="feedback" role="status">0 of 8 petals painted</div></div>`);
  const finished=new Set(); let current=colors[0][1];
  const finish=container.querySelector('#finish');
  updatePalette(container,next=>{current=next;});
  for(const piece of container.querySelectorAll('.batik-piece')) makeActivatable(piece,()=>{
    piece.setAttribute('fill',current); finished.add(piece.dataset.petal);
    finish.disabled=finished.size!==8; feedback(container,`${finished.size} of 8 petals painted`);
  });
  finish.onclick=()=>{stamp('batik');feedback(container,'Your batik motif is finished. Passport stamp earned!');};
}
