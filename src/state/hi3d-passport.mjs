export const stampLabels={batik:'Batik maker',wau:'Wau flyer',congkak:'Congkak player',kolam:'Kolam artist'};
export const passportKey='culturemy.kampung-kita.passport.v1';

export function createPassport(getStorage=()=>globalThis.localStorage){
  let earned=new Set(), temporary=false;
  try{
    const saved=JSON.parse(getStorage().getItem(passportKey)||'[]');
    if(Array.isArray(saved))earned=new Set(saved.filter(id=>Object.hasOwn(stampLabels,id)));
  }catch{temporary=true;}

  return {
    get size(){return earned.size;},
    get temporary(){return temporary;},
    has:id=>earned.has(id),
    award(id){
      if(!Object.hasOwn(stampLabels,id)||earned.has(id))return false;
      earned.add(id);
      try{getStorage().setItem(passportKey,JSON.stringify([...earned]));temporary=false;}
      catch{temporary=true;}
      return true;
    }
  };
}
