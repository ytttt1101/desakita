import {avatars,defaultAvatarId} from '../content/hi3d-avatars.mjs';

export const avatarKey='culturemy.kampung-kita.avatar.v1';

export function createAvatarPreference(getStorage=()=>globalThis.localStorage){
  let selected=defaultAvatarId;
  try{
    const saved=getStorage().getItem(avatarKey);
    if(Object.hasOwn(avatars,saved))selected=saved;
  }catch{}
  return {
    get selected(){return selected;},
    select(id){
      if(!Object.hasOwn(avatars,id))return;
      selected=id;
      try{getStorage().setItem(avatarKey,id);}catch{}
    }
  };
}
