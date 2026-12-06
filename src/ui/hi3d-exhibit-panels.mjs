import {exhibits,nearbyExhibits,stopsById} from '../content/hi3d-trail.mjs';
import {loadExhibit} from '../models/hi3d-load-exhibit.mjs';
import {disposePreviewModel,mountPreview} from '../viewer/hi3d-model-preview.mjs';
import {workshops} from '../activities/hi3d-activities.mjs';
import {stampLabels} from '../state/hi3d-passport.mjs';
import {mountWardrobe} from './hi3d-wardrobe-ui.mjs';

const heading=(title,part)=>`<div class="overline">${part}</div><h2 id="panel-title" tabindex="-1">${title}</h2>`;

export function createPanels({canvas,pauseInput,passport,stamp,performLionDance}){
  const panel=document.getElementById('panel'), body=document.getElementById('panel-body');
  let opener=null, disposeModel=null, revision=0;
  function cleanup(){
    revision++;
    if(disposeModel){disposeModel();disposeModel=null;}
  }
  function view(setup){
    cleanup();
    if(!panel.open){opener=document.activeElement;panel.showModal();}
    pauseInput();setup(revision);body.querySelector('#panel-title')?.focus();
  }
  document.getElementById('close').onclick=()=>panel.close();
  panel.addEventListener('close',()=>{
    if(panel.open)return;
    cleanup();
    if(opener instanceof HTMLElement&&!opener.hidden&&opener!==document.body)opener.focus({preventScroll:true});
    else canvas.focus({preventScroll:true});
  });
  function showStop(stop){
    view(()=>{
      body.innerHTML=`${heading(stop.place,`MEET YOUR HOST  /  ${stop.host.toUpperCase()}`)}<p>${stop.intro}</p><div class="work exhibit-list">${nearbyExhibits[stop.id].map(id=>`<button type="button" class="quiet" data-item="${id}">◇ ${exhibits[id].name}</button>`).join('')}</div><p class="about-note">Desa Kita is a fictional fair. The exhibits share a village, not one holiday.</p>`;
      for(const item of body.querySelectorAll('[data-item]'))item.onclick=()=>showExhibit(item.dataset.item,stop.id);
    });
  }
  function showExhibit(id,stopId){
    const item=exhibits[id];
    view(ticket=>{
      body.innerHTML=`${heading(item.name,`OBJECT STUDY  /  ${item.kind}`)}<div class="exhibit-view"><canvas id="item-canvas" tabindex="0" aria-label="Rotate ${item.name} with the arrow keys or drag"></canvas><div class="model-hint" role="status">LOADING 3D MODEL…</div></div><p>${item.description}</p><a class="source" href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${item.source[0]} ↗</a><div class="bar activity-nav"><button class="quiet" id="more">${nearbyExhibits[stopId].length>1?'More at this stop':'Back to the host'}</button>${item.action?`<button class="primary" id="activity">${item.action} ↗</button>`:''}</div>`;
      const modelView=body.querySelector('.exhibit-view'), modelCanvas=modelView.querySelector('canvas');
      loadExhibit(id).then(({model,detail,credit})=>{
        if(!panel.open||ticket!==revision){disposePreviewModel(model);return;}
        try{disposeModel=mountPreview(modelCanvas,id,model);}catch(error){disposePreviewModel(model);throw error;}
        modelView.querySelector('.model-hint').textContent='DRAG OR USE ARROW KEYS TO ROTATE';
        const label=document.createElement('p');label.className='model-credit';
        label.textContent=detail==='photo'?`Hi3D model · ${credit??'Photo supplied by the project team'}`:detail==='fallback'?'Detailed model unavailable · showing the village illustration':'Illustrated 3D model';
        modelView.after(label);
        modelView.dataset.detail=detail;
        modelView.dataset.ready='true';
      }).catch(()=>{
        if(panel.open&&ticket===revision)modelView.innerHTML='<p>3D preview unavailable. The introduction and any activity are still available.</p>';
      });
      body.querySelector('#more').onclick=()=>showStop(stopsById[stopId]);
      if(item.action)body.querySelector('#activity').onclick=()=>{
        if(id==='lion'){panel.close();performLionDance();return;}
        view(()=>{
          workshops[id](body,stamp);
          const navigation=document.createElement('div');navigation.className='bar activity-nav';
          const back=document.createElement('button');back.className='quiet';back.type='button';back.textContent=`Back to ${item.name}`;back.onclick=()=>showExhibit(id,stopId);
          navigation.append(back);body.append(navigation);
        });
      };
    });
  }
  function openPassport(){
    view(()=>{
      body.innerHTML=`${heading('Your village passport','TRAIL PROGRESS')}<p>${passport.size} of ${Object.keys(stampLabels).length} stamps earned. ${passport.temporary?'Progress is available for this visit only.':'Progress is saved in this browser; no account is needed.'}</p><div class="legend-grid">${Object.entries(stampLabels).map(([id,label])=>`<div class="stamp ${passport.has(id)?'earned':''}">${passport.has(id)?'✓':'◇'} ${label}</div>`).join('')}</div>`;
    });
  }
  document.getElementById('passport').onclick=openPassport;
  function showWardrobe(options){
    view(()=>{disposeModel=mountWardrobe(body,{...options,close:()=>panel.close()});});
  }
  return {get open(){return panel.open;},showStop,showExhibit,showWardrobe};
}
