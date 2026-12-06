export function createFrameLoop(tick,clearInput){
  let frame=0, last=0, running=false;
  let appHidden=Boolean(window.__hi3dHidden);
  function sync(){
    clearInput();last=0;
    if(frame){cancelAnimationFrame(frame);frame=0;}
    if(running&&!document.hidden&&!appHidden)frame=requestAnimationFrame(animate);
  }
  function animate(time){
    frame=0;
    const dt=last?Math.min(.075,(time-last)/1000):0;
    last=time;
    tick(dt);
    if(running&&!document.hidden&&!appHidden&&!frame)frame=requestAnimationFrame(animate);
  }
  window.addEventListener('hi3d:visibilitychange',event=>{appHidden=Boolean(event.detail?.hidden);sync();});
  document.addEventListener('visibilitychange',sync);
  return {
    get hidden(){return document.hidden||appHidden;},
    start(){running=true;sync();},
    stop(){running=false;sync();}
  };
}
