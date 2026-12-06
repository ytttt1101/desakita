import {nearbyExhibits,stops} from '../content/hi3d-trail.mjs';
import {avatars} from '../content/hi3d-avatars.mjs';
import {createWorld} from '../world/hi3d-world.mjs';
import {createPassport,stampLabels} from '../state/hi3d-passport.mjs';
import {createAvatarPreference} from '../state/hi3d-avatar-preference.mjs';
import {createOutfitPreference} from '../state/hi3d-outfit-preference.mjs';
import {createTrailUI} from '../ui/hi3d-trail-ui.mjs';
import {createPanels} from '../ui/hi3d-exhibit-panels.mjs';
import {bindControls} from '../input/hi3d-controls.mjs';
import {createFrameLoop} from './hi3d-frame-loop.mjs';
import {entrance,stage} from '../world/hi3d-village-layout.mjs';
import {createVillageMap} from '../ui/hi3d-village-map.mjs';
import {closetAnchor} from '../world/hi3d-home-interior.mjs';

export function mountApp(){
  const get=id=>document.getElementById(id);
  const canvas=get('world'), viewport=canvas.parentElement, loadNote=get('load-note');
  const passport=createPassport();
  const avatarPreference=createAvatarPreference();
  const outfitPreference=createOutfitPreference();
  const avatarPicker=get('avatar-picker'),avatarStatus=get('avatar-status'),villageMap=get('village-map');
  const closetMarker=get('closet-marker'),closetButton=get('open-closet');
  const updateMap=createVillageMap(get('map-diagram'));
  villageMap.addEventListener('toggle',()=>{if(game&&villageMap.open)updateMap(game.state);});
  const avatarButtons=[...avatarPicker.querySelectorAll('[data-avatar]')];
  let avatarRequest=0;
  let activeAvatar;
  let changingAvatar=false;
  let game=null;
  const panels=createPanels({canvas,passport,stamp,pauseInput:()=>controls.clear(),performLionDance});
  const trail=createTrailUI({passport,visit,inspect:panels.showExhibit,meet:panels.showStop,enterHome});
  const controls=bindControls(canvas,{
    active:()=>Boolean(game)&&!panels.open&&!loop.hidden,
    start,
    interact:()=>{if(game.state.inside)openCloset();else trail.interactNearby();},
    turn:(yaw,pitch)=>game.turn(yaw,pitch),
    zoom:amount=>game.zoom(amount),
    pick:(x,y)=>{
      if(game.state.inside){if(game.pickCloset(x,y))openCloset();return;}
      const hit=game.pick(x,y);if(hit)panels.showExhibit(hit.id,hit.stop);
    }
  });
  const loop=createFrameLoop(dt=>{
    if(game&&!panels.open)renderWorld(dt,controls.movement);
  },controls.clear);

  function start(focus=false){
    if(!game)return;
    game.state.playing=true;get('intro').classList.add('dismissed');viewport.classList.add('playing');
    if(focus)canvas.focus({preventScroll:true});
  }
  function enterHome(){
    if(!game)return;
    start(true);villageMap.open=false;game.enterHome();
    viewport.classList.add('inside');
    get('enter-house').hidden=true;get('exit-house').hidden=false;get('interior-title').hidden=false;
    renderNow();trail.notify('Welcome home. Click the closet to try on traditional outfits.');
  }
  function exitHome(){
    if(!game||!game.state.inside)return;
    game.exitHome();viewport.classList.remove('inside');
    get('enter-house').hidden=false;get('exit-house').hidden=true;get('interior-title').hidden=true;
    renderNow();trail.notify('Back outside at the village house.');
  }
  function renderWorld(dt,keys){
    game.update(dt,keys);trail.update(game);
    const anchor=game.state.inside?game.marker(closetAnchor):null;
    closetButton.hidden=!game.state.inside;
    closetMarker.hidden=!anchor?.visible;
    if(anchor?.visible){closetMarker.style.left=`${anchor.x}%`;closetMarker.style.top=`${anchor.y}%`;}
    if(villageMap.open)updateMap(game.state);
  }
  function renderNow(){if(game&&!loop.hidden)renderWorld(0,new Set());}
  async function chooseAvatar(id){
    if(!game||!Object.hasOwn(avatars,id))return;
    const world=game,request=++avatarRequest;
    const {label,defaultOutfit}=avatars[id];
    changingAvatar=true;
    avatarStatus.textContent=`Loading ${label.toLowerCase()} avatar…`;
    try{
      const model=await world.avatar.load(defaultOutfit.file);
      if(world!==game||request!==avatarRequest)return;
      try{await world.avatar.dress(model,id,outfitPreference.get(id));}
      catch{await world.avatar.dress(model,id,'original');outfitPreference.select(id,'original');}
      if(world!==game||request!==avatarRequest)return;
      world.avatar.show(model);
      activeAvatar=model;
      avatarPreference.select(id);
      avatarButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.avatar===id)));
      avatarStatus.textContent='';
      if(!game.state.playing)renderNow();
    }catch(error){
      if(world!==game||request!==avatarRequest)return;
      avatarStatus.textContent='Avatar unavailable. Try again.';
      console.warn(`Could not load avatar: ${id}`,error);
    }finally{if(request===avatarRequest)changingAvatar=false;}
  }
  function openCloset(){
    if(!game?.state.inside)return;
    if(!activeAvatar||changingAvatar){trail.notify('Wait for your avatar to finish loading.');return;}
    const world=game,model=activeAvatar,id=avatarPreference.selected;
    panels.showWardrobe({avatar:id,worn:outfitPreference.get(id),async apply(item){
      if(world!==game||!world.state.inside||model!==activeAvatar||!await world.avatar.dress(model,id,item.id))return false;
      outfitPreference.select(id,item.id);
      renderNow();trail.notify(`Now wearing ${item.name}.`);
      return true;
    }});
  }
  function visit(stop){
    if(game){if(game.state.inside)exitHome();start();game.place(...(stop.arrival??[stop.x,stop.z+1.6]));renderNow();}
    const items=nearbyExhibits[stop.id];
    if(items.length===1)panels.showExhibit(items[0],stop.id);else panels.showStop(stop);
  }
  function stamp(id){
    if(!passport.award(id))return;
    trail.updatePassport();
    trail.notify(passport.size===Object.keys(stampLabels).length?'All four passport stamps earned!':`Passport stamp: ${stampLabels[id]}`);
  }
  function performLionDance(){
    if(game){if(game.state.inside)exitHome();start();game.place(stage.x,stage.viewZ);game.state.showTime=0;game.state.showing=true;renderNow();trail.notify('Lion dance performance • Lantern Courtyard');}
    else trail.notify('The 3D performance requires WebGL.');
  }

  get('explore').onclick=()=>{
    if(game){start(true);trail.notify('Walk up to a host, or click an exhibit to inspect it.');}
    else panels.showStop(stops[0]);
  };
  get('home').onclick=()=>{
    if(game){if(game.state.inside)exitHome();start(true);game.place(entrance.x,entrance.z);renderNow();}
    else trail.notify('Use the trail buttons to browse the village exhibits.');
  };
  get('exit-house').onclick=exitHome;
  get('enter-house').onclick=enterHome;
  closetMarker.onclick=closetButton.onclick=openCloset;
  get('rotate').onclick=()=>{if(game){start(true);game.turn(Math.PI/3);}};
  get('zoom-in').onclick=()=>{if(game){start(true);game.zoom(-.12);}};
  get('zoom-out').onclick=()=>{if(game){start(true);game.zoom(.12);}};
  avatarButtons.forEach(button=>{button.onclick=()=>chooseAvatar(button.dataset.avatar);});
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();game=null;loop.stop();trail.loseWorld();loadNote.hidden=false;
    avatarPicker.hidden=true;
    get('enter-house').hidden=true;get('exit-house').hidden=true;get('interior-title').hidden=true;
    closetMarker.hidden=closetButton.hidden=true;
    loadNote.textContent='The 3D view stopped. Reload to restore it, or use the trail below to browse exhibits.';
  });
  trail.updatePassport();
  try{
    game=createWorld(canvas);loadNote.hidden=true;
    avatarPicker.hidden=false;
    chooseAvatar(avatarPreference.selected);
    const observer=new ResizeObserver(()=>{if(game){game.resize();renderNow();}});observer.observe(canvas);
    renderNow();loop.start();
  }catch(error){
    loadNote.textContent='3D view is unavailable on this device. Use the village trail below to browse exhibits and play the workshops.';
    console.warn('3D initialization failed:',error);
  }
}
