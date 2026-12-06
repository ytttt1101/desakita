import * as THREE from '../../vendor/three.module.min.js';

const palette={
  ivory:['#f9deb0','#a64b4c','#d5a14c','embroidery'],
  gold:['#e4a951','#fae0a1','#aa6d2c','silk'],
  peony:['#bf202a','#f3a7aa','#e5a656','peony'],
  scarlet:['#b82022','#e45042','#edbe6e','silk'],
  navy:['#273753','#415579','#89a5cb','plain'],
  samping:['#edc780','#9c713f','#fff0b2','lattice'],
  emerald:['#0d5b41','#deae48','#f3cb64','medallion'],
  songket:['#14563d','#d5a64a','#f0cd72','lattice'],
  orange:['#d45114','#ee9228','#ffce62','sari'],
  pallu:['#d6551a','#f6a637','#ffda7a','pallu'],
  silver:['#8191b1','#b9c7db','#d8e1ed','brocade'],
  slate:['#6d7e9d','#aec0d4','#b8c6da','plain'],
  charcoal:['#202331','#d32932','#bd1b23','medallion'],
  ruby:['#b21623','#841521','#eac16f','medallion'],
  indigo:['#2c4482','#516aab','#93a2cc','brocade'],
  black:['#272833','#444550','#7d8092','plain']
};

export function weaveCloth(style,edge=''){
  const [base,figure,trim,pattern]=palette[style];
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=512;
  const ctx=canvas.getContext('2d'), width=canvas.width,height=canvas.height;
  ctx.fillStyle=base;ctx.fillRect(0,0,width,height);
  for(let thread=0;thread<width;thread+=3){
    ctx.fillStyle=thread%9===0?'#00000010':'#ffffff0c';ctx.fillRect(thread,0,1,height);
  }
  for(let thread=0;thread<height;thread+=4){ctx.fillStyle='#ffffff09';ctx.fillRect(0,thread,width,1);}
  function leaf(x,y,rotation,rx,ry,color){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);ctx.fill();
  }
  function flower(x,y,r,rose){
    for(let layer=0;layer<2;layer++)for(let petal=0;petal<6;petal++){
      const angle=(petal+.43*layer)*Math.PI/3, scale=layer?.61:1;
      leaf(x+Math.sin(angle)*r*.51*scale,y+Math.cos(angle)*r*.51*scale,-angle,r*.28*scale,r*.54*scale,rose?(layer?'#ffe1ce':figure):(layer?trim:figure));
    }
    leaf(x,y,0,r*.22,r*.22,rose?'#a2374a':trim);
  }
  function branch(x,y,scale,reverse){
    const sign=reverse?-1:1;
    ctx.strokeStyle=trim;ctx.lineWidth=1.8*scale;ctx.beginPath();ctx.moveTo(x-16*scale*sign,y+74*scale);ctx.quadraticCurveTo(x+53*scale*sign,y+29*scale,x,y-41*scale);ctx.stroke();
    for(let row=0;row<6;row++)leaf(x+(10+Math.sin(row*.68)*22+(row%2?-10:10))*scale*sign,y+(row*17-30)*scale,sign*(row%2?.88:-.60),5*scale,12*scale,trim);
    flower(x,y,17*scale,true);flower(x+28*scale*sign,y+38*scale,13*scale,true);flower(x+8*scale*sign,y-35*scale,8*scale,true);
  }
  if(pattern==='peony'){
    branch(410,263,1.60,true);branch(357,385,1.22,false);branch(640,140,1.12,false);
  }else if(pattern==='embroidery'){
    for(let column=18;column<width;column+=49)branch(column,414+Math.sin(column)*17,.65,column%2===0);
    for(const x of [345,423])for(let row=74;row<376;row+=37)flower(x+Math.sin(row)*6,row,7,true);
  }else if(pattern==='lattice'||pattern==='brocade'){
    ctx.globalAlpha=pattern==='brocade'?.53:.77;
    for(let row=0;row<12;row++)for(let col=0;col<14;col++){
      const x=col*59+(row%2?30:0),y=row*46;
      ctx.strokeStyle=figure;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x-30,y);ctx.lineTo(x,y-46);ctx.lineTo(x+30,y);ctx.lineTo(x,y+46);ctx.closePath();ctx.stroke();
      flower(x,y,pattern==='brocade'?9:13,false);
    }
    ctx.globalAlpha=1;
  }else if(pattern==='medallion'){
    for(let row=0;row<7;row++)for(let col=0;col<10;col++){
      const x=col*78+(row%2?39:0),y=40+row*75;
      leaf(x,y,0,13,13,figure);flower(x,y,9,false);
      ctx.strokeStyle=trim;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x,y,15,0,Math.PI*2);ctx.stroke();
    }
  }else if(pattern==='sari'||pattern==='pallu'){
    ctx.fillStyle=figure;ctx.globalAlpha=.54;
    for(let column=0;column<width;column+=56)ctx.fillRect(column,0,27,height);
    for(let row=0;row<height;row+=56)ctx.fillRect(0,row,width,18);
    ctx.globalAlpha=1;
    if(pattern==='pallu'){
      for(const x of [8,width-118]){
        ctx.fillStyle=figure;ctx.fillRect(x,0,107,height);
        ctx.strokeStyle=trim;ctx.lineWidth=8;ctx.strokeRect(x,0,107,height);
        for(let row=24;row<height;row+=40)flower(x+53,row,14,false);
      }
    }
  }
  if(edge){
    const band=edge==='broad'?45:22;
    ctx.fillStyle=figure;ctx.fillRect(0,height-band,width,band);
    ctx.fillStyle=trim;ctx.fillRect(0,height-band-4,width,4);ctx.fillRect(0,height-7,width,6);
    for(let x=0;x<width;x+=20){ctx.beginPath();ctx.moveTo(x-8,height-10);ctx.lineTo(x,height-band+5);ctx.lineTo(x+8,height-10);ctx.fill();}
  }
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  return new THREE.MeshStandardMaterial({map:texture,roughness:.78,side:THREE.DoubleSide});
}
