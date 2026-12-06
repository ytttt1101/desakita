import {loadCharacterModel} from './hi3d-character-model.mjs';

export const hostHeight=2.50;
export const hostDesigns={batik:'malay',congkak:'malay',lion:'chinese','new-year':'chinese',kolam:'indian',food:'indian'};

export function loadHostAppearances(hosts,stops){
  const designs=new Map();
  stops.forEach((stop,index)=>{
    const design=hostDesigns[stop.id];
    if(!design)return;
    if(!designs.has(design))designs.set(design,loadCharacterModel(`hi3d-npc-${design}.glb`,hostHeight));
    designs.get(design).then(({model})=>{
      const host=hosts[index];
      host.group.children.forEach(part=>{part.visible=false;});
      host.model=model.clone();
      host.group.add(host.model);
    }).catch(error=>console.warn(`Could not load host: ${stop.id}`,error));
  });
}
