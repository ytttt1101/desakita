import {exhibits,nearbyExhibits,points,stops} from '../content/hi3d-trail.mjs';
import {stampLabels} from '../state/hi3d-passport.mjs';
import {houses} from '../world/hi3d-village-layout.mjs';

const homeAnchor={...houses.character,y:5.72};

export function createTrailUI({visit,inspect,meet,passport}){
  const markers=document.getElementById('markers');
  const homeLabel=document.getElementById('my-house');
  const trail=document.getElementById('stops');
  const nearby=document.getElementById('nearby');
  const interact=document.getElementById('interact');
  const stampCount=document.getElementById('stamp-count');
  const toast=document.getElementById('toast');
  let nearest=null, toastTimer=0;
  const buttons=new Map();

  const items=stops.map(stop=>{
    const choice=document.createElement('button');choice.type='button';choice.className='marker';choice.dataset.stop=stop.id;choice.style.setProperty('--accent',stop.accent);
    choice.innerHTML=`<span class="disc" aria-hidden="true">${stop.icon}</span>${stop.name}`;
    choice.onclick=()=>visit(stop);markers.append(choice);
    const button=document.createElement('button');button.type='button';button.className='stop';button.dataset.visit=stop.id;button.style.setProperty('--accent',stop.accent);
    button.innerHTML=`<span class="disc" aria-hidden="true">${stop.icon}</span><span><strong>${stop.name}</strong><small>${stop.place}</small></span>`;
    button.onclick=()=>visit(stop);trail.append(button);buttons.set(stop.id,button.querySelector('strong'));
    return {choice,point:stop};
  });
  for(const point of points){
    const choice=document.createElement('button');choice.type='button';choice.className='marker artifact-marker';choice.dataset.exhibit=point.id;choice.hidden=true;
    choice.textContent=point.name;choice.setAttribute('aria-label',`Inspect ${exhibits[point.id].name}`);choice.onclick=()=>inspect(point.id,point.stop);
    markers.append(choice);items.push({choice,point,artifact:true});
  }
  function interactNearby(){if(nearest)meet(nearest);}
  interact.onclick=interactNearby;
  function update(game){
    const {x,z,playing}=game.state;
    const home=game.marker(homeAnchor);
    homeLabel.hidden=!home.visible||(playing&&Math.hypot(x-homeAnchor.x,z-homeAnchor.z)>28);
    if(!homeLabel.hidden){homeLabel.style.left=`${home.x}%`;homeLabel.style.top=`${home.y}%`;}
    let closest=2.6;nearest=null;
    for(const {point,choice,artifact} of items){
      const distance=Math.hypot(x-point.x,z-point.z);const anchor=game.marker(point);
      choice.hidden=!anchor.visible || (artifact?(!playing||distance>7.4):(playing&&distance>20));
      if(!choice.hidden){choice.style.left=`${anchor.x}%`;choice.style.top=`${anchor.y}%`;}
      if(!artifact&&distance<closest){closest=distance;nearest=point;}
    }
    nearby.hidden=!playing||!nearest;
    if(nearest)interact.querySelector('span').textContent=`Meet ${nearest.host}`;
  }
  function updatePassport(){
    for(const stop of stops){
      const activities=nearbyExhibits[stop.id].filter(id=>Object.hasOwn(stampLabels,id));
      const done=activities.length>0&&activities.every(id=>passport.has(id));
      const title=buttons.get(stop.id);title.classList.toggle('done',done);title.textContent=done?`${stop.name} ✓`:stop.name;
    }
    stampCount.textContent=`${passport.size} / ${Object.keys(stampLabels).length}`;
  }
  function notify(message){clearTimeout(toastTimer);toast.textContent=message;toastTimer=setTimeout(()=>{toast.textContent='';},4300);}
  function loseWorld(){markers.replaceChildren();homeLabel.hidden=true;nearby.hidden=true;nearest=null;}
  return {update,updatePassport,notify,interactNearby,loseWorld};
}
