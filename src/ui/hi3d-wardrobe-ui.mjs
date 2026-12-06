import {avatarHeight,avatars} from '../content/hi3d-avatars.mjs';
import {outfits} from '../content/hi3d-outfits.mjs';
import {mountPreview} from '../viewer/hi3d-model-preview.mjs';

const previewAvatars=new Map();
function loadPreviewAvatar(id){
  if(!previewAvatars.has(id)){
    previewAvatars.set(id,Promise.all([import('../world/hi3d-character-model.mjs'),import('../models/hi3d-wardrobe-fit.mjs')]).then(async([{loadCharacterModel},{createOutfitController}])=>{
      const {model}=await loadCharacterModel(avatars[id].defaultOutfit.file,avatarHeight);
      return {model,clothes:createOutfitController(model,id)};
    }).catch(error=>{previewAvatars.delete(id);throw error;}));
  }
  return previewAvatars.get(id);
}

const original={id:'original',name:'Original Outfit',description:'Return to the clothes your avatar wore at the start of the trail.'};

export function mountWardrobe(body,{avatar,worn,apply,close}){
  const choices=[...outfits.filter(outfit=>outfit.avatar===avatar),original];
  body.innerHTML=`<div class="overline">MY HOUSE / WARDROBE</div><h2 id="panel-title" tabindex="-1">The Heritage Closet</h2>
    <p class="wardrobe-intro">Choose an outfit to see it on your ${avatars[avatar].label.toLowerCase()} avatar. Select <strong>Wear this outfit</strong> to change clothes.</p>
    <div class="wardrobe-layout">
      <div class="wardrobe-options" aria-label="Outfits for ${avatars[avatar].label.toLowerCase()} avatar" role="group">${choices.map(item=>
        `<button type="button" class="wardrobe-option" data-outfit="${item.id}" aria-pressed="false">${item.number?`<img src="./assets/wardrobe/hi3d-outfit-${item.number}.webp" alt="" width="56" height="66"><small>NO. ${String(item.number).padStart(2,'0')}</small>`:'<small>DEFAULT</small>'}<strong>${item.name}</strong></button>`).join('')}
      </div>
      <div class="wardrobe-detail">
        <div class="exhibit-view wardrobe-view"><canvas id="outfit-canvas" tabindex="0" aria-label="Rotate the outfit preview with the arrow keys or drag"></canvas><div class="model-hint" role="status"></div></div>
        <p class="wardrobe-tag" id="outfit-label"></p><h3 id="outfit-name"></h3>
        <p id="outfit-description"></p><a class="source" id="outfit-source" target="_blank" rel="noopener noreferrer" hidden></a>
      </div>
    </div>
    <div class="bar wardrobe-actions"><span id="outfit-status" role="status"></span><button type="button" class="primary" id="wear-outfit">Wear this outfit</button></div>`;
  const buttons=[...body.querySelectorAll('[data-outfit]')];
  const wear=body.querySelector('#wear-outfit'),status=body.querySelector('#outfit-status');
  const canvas=body.querySelector('#outfit-canvas'),view=canvas.parentElement,hint=view.querySelector('.model-hint');
  const reference=body.querySelector('#outfit-source');
  let selected,disposePreview,closed=false,applying=false;
  async function select(item){
    selected=item;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.outfit===item.id));
    body.querySelector('#outfit-label').textContent=item.number?`LOOK ${String(item.number).padStart(2,'0')} / ${avatars[avatar].label.toUpperCase()} AVATAR`:'ORIGINAL LOOK';
    body.querySelector('#outfit-name').textContent=item.name;
    body.querySelector('#outfit-description').textContent=item.description;
    reference.hidden=!item.source;
    if(item.source){reference.href=item.source[1];reference.textContent=`Read more · ${item.source[0]} ↗`;}
    wear.disabled=true;wear.textContent=item.id===worn?'Currently wearing':'Wear this outfit';
    status.textContent='';hint.textContent='FITTING OUTFIT…';view.dataset.ready='false';
    disposePreview?.();disposePreview=null;
    try{
      const {model,clothes}=await loadPreviewAvatar(avatar);
      if(closed||selected!==item)return;
      if(!clothes.apply(item.id))throw Error('Outfit does not fit this avatar');
      disposePreview=mountPreview(canvas,item.id,model,{dispose:()=>model.removeFromParent(),pitch:.06,frameHeight:avatarHeight});
      view.dataset.ready='true';hint.textContent='DRAG OR USE ARROW KEYS TO ROTATE';
    }catch{
      if(closed||selected!==item)return;
      hint.textContent='3D PREVIEW UNAVAILABLE';
      const output=canvas.getContext('2d');output?.clearRect(0,0,canvas.width,canvas.height);
    }
    wear.disabled=item.id===worn;
  }
  for(const button of buttons)button.onclick=()=>{if(!applying)select(choices.find(item=>item.id===button.dataset.outfit));};
  wear.onclick=async()=>{
    if(applying||!selected||selected.id===worn)return;
    applying=true;wear.disabled=true;
    const item=selected;
    try{
      if(!await apply(item))throw Error('Could not wear outfit');
      if(!closed)close();
    }catch{
      if(!closed){status.textContent='Could not equip this outfit. Your previous outfit is still on.';wear.disabled=false;}
    }finally{applying=false;}
  };
  select(choices.find(item=>item.id===worn)??choices[0]);
  return ()=>{closed=true;disposePreview?.();};
}
