import * as THREE from '../../vendor/three.module.min.js';

export function createGarmentSurface(base){
  const positions=[],uvs=[],indices=[],materials=[],groups=[];
  function patch(material,rows,columns,sample,{skip,reverse}={}){
    const start=positions.length/3,firstIndex=indices.length;
    for(let row=0;row<=rows;row++)for(let column=0;column<=columns;column++){
      const u=column/columns,v=row/rows;
      const [x,y,z]=sample(u,v,row,column);
      positions.push(x,y+base,z);uvs.push(u,1-v);
      if(row===rows||column===columns||skip?.(row,column))continue;
      const index=start+row*(columns+1)+column,next=index+columns+1;
      if(reverse)indices.push(index,next,next+1,index,next+1,index+1);
      else indices.push(index,next+1,next,index,index+1,next+1);
    }
    if(!materials.includes(material))materials.push(material);
    groups.push([firstIndex,indices.length-firstIndex,materials.indexOf(material)]);
  }
  function finish(){
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    geometry.setIndex(indices);
    for(const group of groups)geometry.addGroup(...group);
    geometry.computeVertexNormals();
    const normals=geometry.attributes.normal,seams=new Map();
    for(let vertex=0;vertex<normals.count;vertex++){
      const key=positions.slice(vertex*3,vertex*3+3).map(value=>Math.round(value*1e6)).join(',');
      if(!seams.has(key))seams.set(key,[]);
      seams.get(key).push(vertex);
    }
    const average=new THREE.Vector3(),normal=new THREE.Vector3();
    for(const vertices of seams.values()){
      if(vertices.length===1)continue;
      average.set(0,0,0);
      for(const vertex of vertices)average.add(normal.fromBufferAttribute(normals,vertex));
      average.normalize();
      for(const vertex of vertices)normals.setXYZ(vertex,average.x,average.y,average.z);
    }
    return {geometry,materials};
  }
  return {patch,finish};
}
