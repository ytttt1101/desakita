export function sow(board,origin,side){
  const store=side===0?7:15, opponentStore=side===0?15:7;
  const own=side===0?[0,6]:[8,14];
  const pits=[...board]; let seeds=pits[origin]; let cursor=origin;
  pits[origin]=0;
  while(seeds){cursor=(cursor+1)%16;if(cursor===opponentStore)continue;pits[cursor]++;seeds--;}
  let captured=0;
  if(cursor>=own[0]&&cursor<=own[1]&&pits[cursor]===1&&pits[14-cursor]){
    captured=pits[14-cursor]+1; pits[store]+=captured; pits[cursor]=0;pits[14-cursor]=0;
  }
  const sum=(start,end)=>pits.slice(start,end).reduce((total,count)=>total+count,0);
  const playerSeeds=sum(0,7), hostSeeds=sum(8,15), done=!playerSeeds||!hostSeeds;
  if(done){pits[7]+=playerSeeds;pits[15]+=hostSeeds;for(let index=0;index<15;index++)if(index!==7)pits[index]=0;}
  return {pits,extra:cursor===store,done,captured};
}
