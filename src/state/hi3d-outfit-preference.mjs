import {fitsAvatar} from '../content/hi3d-outfits.mjs';

export const outfitKey='culturemy.desa-kita.outfits.v1';

export function createOutfitPreference(getStorage=()=>globalThis.localStorage){
  const selections={female:'original',male:'original'};
  try{
    const saved=JSON.parse(getStorage().getItem(outfitKey));
    for(const avatar of Object.keys(selections))if(fitsAvatar(avatar,saved?.[avatar]))selections[avatar]=saved[avatar];
  }catch{}
  return {
    get(avatar){return selections[avatar]??'original';},
    select(avatar,id){
      if(!Object.hasOwn(selections,avatar)||!fitsAvatar(avatar,id))return false;
      selections[avatar]=id;
      try{getStorage().setItem(outfitKey,JSON.stringify(selections));}catch{}
      return true;
    }
  };
}
