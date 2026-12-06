const keymap={w:'up',a:'left',s:'down',d:'right',arrowup:'up',arrowleft:'left',arrowdown:'down',arrowright:'right'};

export function bindControls(canvas,{active,start,interact,turn,zoom,pick}){
  const movement=new Set();
  let drag=null;
  function clear(){movement.clear();drag=null;}
  window.addEventListener('keydown',event=>{
    if(!active()||event.ctrlKey||event.metaKey||event.altKey)return;
    const key=event.key.toLowerCase();
    if(keymap[key]){event.preventDefault();start();movement.add(keymap[key]);}
    else if(key==='e'&&!event.repeat)interact();
  });
  window.addEventListener('keyup',event=>{const key=keymap[event.key.toLowerCase()];if(key)movement.delete(key);});
  window.addEventListener('blur',clear);
  for(const button of document.querySelectorAll('.touch button')){
    button.onpointerdown=event=>{
      if(!active())return;
      event.preventDefault();button.setPointerCapture(event.pointerId);start();movement.add(button.dataset.key);
    };
    button.onpointerup=button.onpointercancel=button.onlostpointercapture=()=>movement.delete(button.dataset.key);
  }
  canvas.addEventListener('wheel',event=>{
    if(!active())return;
    event.preventDefault();start();zoom(Math.sign(event.deltaY)*.08);
  },{passive:false});
  canvas.onpointerdown=event=>{
    if(!active()||event.button!==0||drag)return;
    const {clientX:x,clientY:y,pointerId}=event;
    canvas.setPointerCapture(pointerId);drag={pointerId,startX:x,startY:y,x,y,moved:false};
  };
  canvas.onpointermove=event=>{
    if(drag?.pointerId!==event.pointerId||!active())return;
    const {clientX:x,clientY:y}=event;
    if(!drag.moved&&Math.hypot(x-drag.startX,y-drag.startY)<=4)return;
    drag.moved=true;start();turn((drag.x-x)*.007,(drag.y-y)*.006);
    drag.x=x;drag.y=y;
  };
  canvas.onpointerup=event=>{
    if(drag?.pointerId!==event.pointerId)return;
    const clicked=!drag.moved;drag=null;
    if(clicked&&active())pick(event.clientX,event.clientY);
  };
  canvas.onpointercancel=canvas.onlostpointercapture=event=>{if(drag?.pointerId===event.pointerId)drag=null;};
  return {movement,clear};
}
