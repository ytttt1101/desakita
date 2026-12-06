export const colors = [['Turmeric','#e8b659'],['Indigo','#6166ad'],['Hibiscus','#cb6477'],['Pandan','#6dac82'],['Lagoon','#62b9b1']];
export const palette = () => colors.map(([name,hex],index)=>`<button class="swatch" type="button" style="--chip:${hex}" data-color="${hex}" aria-label="${name}" aria-pressed="${index===0}"></button>`).join('');
export const frame = (title,caption,instructions,content) => `<div class="overline">${caption}</div><h2 id="panel-title" tabindex="-1">${title}</h2><p>${instructions}</p>${content}`;
export function updatePalette(container,paint){
  for(const button of container.querySelectorAll('.swatch')) button.onclick=()=>{
    container.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true'); paint(button.dataset.color);
  };
}
export function feedback(container,text){container.querySelector('.feedback').textContent=text;}
export function makeActivatable(element,activate){
  element.addEventListener('click',activate);
  element.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate();}});
}
