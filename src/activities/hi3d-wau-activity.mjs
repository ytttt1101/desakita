import {colors,palette,frame,updatePalette,feedback} from './hi3d-workshop-ui.mjs';

export function wau(container,stamp){
  container.innerHTML=frame('Decorate a wau bulan','BALAI SENI  /  WORKSHOP 02','This Malaysian kite is named for its moon-like tail. Choose a color and a decoration, then launch your design.',`<div class="work"><div id="kite-preview"><svg class="craft-art" viewBox="0 0 460 245" aria-label="Wau bulan kite preview"><rect width="460" height="245" rx="12" fill="#233d36"/><path d="M30 70 Q105 45 151 68 M311 183 Q383 171 432 195 M39 190 Q98 179 142 193" fill="none" stroke="#789b87" stroke-width="2"/><path id="kite-wing" d="M230 42 Q192 43 70 88 Q112 146 230 111 Q348 146 390 88 Q268 43 230 42Z" fill="${colors[0][1]}" stroke="#fbdfaa" stroke-width="3"/><path d="M230 102 Q204 136 119 154 Q136 209 230 224 Q324 209 341 154 Q256 136 230 102Z" fill="#be6f66" stroke="#fbdfaa" stroke-width="3"/><path d="M147 162 Q230 198 313 162 Q282 199 230 200 Q178 199 147 162Z" fill="#2a433a" stroke="#f1c183" stroke-width="2"/><path d="M230 23 V220 M80 90 Q231 60 381 90" fill="none" stroke="#fbdfaa" stroke-width="2"/><path d="M222 40 Q230 8 238 40 M120 158 L103 175 M339 158 L353 175" fill="none" stroke="#ffdb86" stroke-width="3"/><g id="kite-motif" fill="#fff2b5" stroke="#9a6647" stroke-width="1"></g></svg></div><div class="bar">${palette()}</div><div class="bar" aria-label="Kite decorations"><button class="quiet" data-motif="stars">Stars</button><button class="quiet" data-motif="floral">Flowers</button><button class="quiet" data-motif="diamonds">Diamonds</button><button class="primary" id="launch" disabled>Launch wau</button></div><div class="feedback" role="status">Pick a decoration to prepare for flight.</div></div>`);
  const preview=container.querySelector('#kite-preview');
  const launch=container.querySelector('#launch');
  updatePalette(container,color=>{container.querySelector('#kite-wing').setAttribute('fill',color);});
  for(const button of container.querySelectorAll('[data-motif]')) button.onclick=()=>{
    const motifs={stars:'M0 -14 L4 -4 L15 0 L4 4 L0 14 L-4 4 L-15 0 L-4 -4Z',floral:'M0 -16 C9 -21 9 -7 5 -5 C17 -12 22 1 8 3 C17 13 8 19 0 9 C-8 19 -17 13 -8 3 C-22 1 -17 -12 -5 -5 C-9 -7 -9 -21 0 -16Z',diamonds:'M0 -14 L13 0 L0 14 L-13 0Z'};
    container.querySelector('#kite-motif').innerHTML=[126,168,292,334].map((x,index)=>`<path d="${motifs[button.dataset.motif]}" transform="translate(${x} ${index%3===0?91:85})"/>`).join('');
    launch.disabled=false;feedback(container,`${button.textContent} added. Your wau is ready to fly.`);
  };
  launch.onclick=()=>{
    preview.classList.remove('launch'); void preview.offsetWidth; preview.classList.add('launch');
    stamp('wau'); feedback(container,'Your wau is in the air. Passport stamp earned!');
  };
}
