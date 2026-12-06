import {frame,feedback} from './hi3d-workshop-ui.mjs';

import {sow} from './hi3d-congkak-rules.mjs';

export function congkak(container,stamp){
  container.innerHTML=frame('Play congkak','SERAMBI CONGKAK  /  WORKSHOP 04','A short practice match with Pak Rahim, using four seeds per pit. Pick a pit on your side to sow its seeds around the board. Land in your store for another turn; land in an empty pit on your side to capture the seeds opposite. This version skips relay sowing.',`<div class="work"><div class="board-label">Pak Rahim’s row</div><div class="congkak-board"></div><div class="board-label">Your row • your store is on the right</div><div class="bar"><button class="quiet" id="reset-board">New match</button></div><div class="feedback" role="status"></div></div>`);
  const board=container.querySelector('.congkak-board');
  const pits=()=>Array.from({length:16},(_,index)=>index===7||index===15?0:4);
  let seeds=pits(), done=false;
  function draw(){
    const buttons=[15,14,13,12,11,10,9,8,7,0,1,2,3,4,5,6];
    board.innerHTML=buttons.map(index=>{
      const own=index<7, store=index===7||index===15;
      if(store) return `<output class="store" style="grid-row:1 / 3;grid-column:${index===7?9:1}" aria-label="${index===7?'Your':'Host'} store: ${seeds[index]} seeds">${seeds[index]}</output>`;
      return `<button class="pit ${own?'mine':''} ${seeds[index]?'':'empty'}" data-pit="${index}" type="button" aria-label="${own?'Your':'Host'} pit ${own?index+1:15-index}: ${seeds[index]} seeds" ${!own||!seeds[index]||done?'disabled':''}>${seeds[index]}</button>`;
    }).join('');
    for(const button of board.querySelectorAll('button:not(:disabled)')) button.onclick=()=>move(Number(button.dataset.pit));
  }
  function move(origin){
    const turn=sow(seeds,origin,0); seeds=turn.pits;done=turn.done;
    const narration=[`You sowed pit ${origin+1}${turn.captured?` and captured ${turn.captured}`:''}.`];
    if(!done&&turn.extra)narration.push('You earned another turn.');
    else if(!done){
      let extra=true;
      while(extra&&!done){
        const choices=Array.from({length:7},(_,index)=>index+8).filter(index=>seeds[index]);
        const moves=choices.map(pit=>({pit,...sow(seeds,pit,1)})).sort((left,right)=>(Number(right.extra)*5+right.captured)-(Number(left.extra)*5+left.captured));
        const host=moves[0]; seeds=host.pits;done=host.done;extra=host.extra;
        narration.push(`Pak Rahim sowed pit ${15-host.pit}${host.captured?` and captured ${host.captured}`:''}.`);
      }
      if(!done)narration.push('Your turn.');
    }
    if(done){stamp('congkak');narration.push(`${seeds[7]===seeds[15]?'A tie!':seeds[7]>seeds[15]?'You won!':'Pak Rahim wins!'} ${seeds[7]}–${seeds[15]}. Passport stamp earned.`);}
    draw(); feedback(container,narration.join(' '));
    (board.querySelector(`button[data-pit="${origin}"]:enabled`)||board.querySelector('button:enabled')||container.querySelector('#reset-board')).focus();
  }
  container.querySelector('#reset-board').onclick=()=>{seeds=pits();done=false;draw();feedback(container,'Your turn. Choose a pit on the bottom row.');};
  draw();feedback(container,'Your turn. Choose a pit on the bottom row.');
}
