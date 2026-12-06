export const modelFactories={
  wau:()=>import('./exhibits/hi3d-wau-model.mjs'),
  batik:()=>import('./exhibits/hi3d-batik-model.mjs'),
  congkak:()=>import('./exhibits/hi3d-congkak-model.mjs'),
  kolam:()=>import('./exhibits/hi3d-kolam-model.mjs'),
  ketupat:()=>import('./exhibits/hi3d-ketupat-model.mjs'),
  angpau:()=>import('./exhibits/hi3d-angpau-model.mjs'),
  lantern:()=>import('./exhibits/hi3d-lantern-model.mjs'),
  murukku:()=>import('./exhibits/hi3d-murukku-model.mjs'),
  lion:()=>import('./exhibits/hi3d-lion-model.mjs'),
  mandarin:()=>import('./exhibits/hi3d-market-model.mjs').then(({buildMandarin})=>({buildModel:buildMandarin})),
  ornament:()=>import('./exhibits/hi3d-market-model.mjs').then(({buildOrnament})=>({buildModel:buildOrnament})),
};
