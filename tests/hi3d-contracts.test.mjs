import assert from 'node:assert/strict';
import {test} from 'node:test';
import {exhibits,nearbyExhibits,points,stops,stopsById} from '../src/content/hi3d-trail.mjs';
import {workshops} from '../src/activities/hi3d-activities.mjs';
import {sow} from '../src/activities/hi3d-congkak-rules.mjs';
import {modelFactories} from '../src/models/hi3d-exhibit-models.mjs';
import {createPassport,passportKey,stampLabels} from '../src/state/hi3d-passport.mjs';
import {canWalk,movePlayer,posePlayer,walkCycleDistance} from '../src/world/hi3d-player-motion.mjs';
import {hostDesigns} from '../src/world/hi3d-host-appearance.mjs';
import {avatarKey,createAvatarPreference} from '../src/state/hi3d-avatar-preference.mjs';
import {outfits,fitsAvatar} from '../src/content/hi3d-outfits.mjs';
import {outfitKey,createOutfitPreference} from '../src/state/hi3d-outfit-preference.mjs';
import {bridge,entrance,futureStalls,homeGarden,houseFootprint,housePoint,houses,outerLots,outerPaths,riverCenter,riverDeck,stage,stalls,villageBounds} from '../src/world/hi3d-village-layout.mjs';
import {clampCameraPitch,createCameraRig,defaultCameraPitch} from '../src/world/hi3d-camera.mjs';
import {PerspectiveCamera} from '../vendor/three.module.min.js';

test('each exhibit has a unique marker, matching stop, and model module',async()=>{
  assert.equal(new Set(stops.map(stop=>stop.id)).size,stops.length);
  assert.equal(new Set(points.map(point=>point.id)).size,points.length);
  assert.deepEqual(points.map(point=>point.id).sort(),Object.keys(exhibits).sort());
  assert.deepEqual(Object.keys(modelFactories).sort(),Object.keys(exhibits).sort());
  for(const {stop,id} of points){
    assert.ok(stopsById[stop]);
    assert.ok(nearbyExhibits[stop].includes(id));
    assert.equal(typeof (await modelFactories[id]()).buildModel,'function');
  }
  assert.deepEqual(Object.keys(workshops).sort(),Object.keys(stampLabels).sort());
  for(const id of Object.keys(workshops))assert.ok(exhibits[id].action);
});

test('passport preserves the prototype save format and does not award duplicates',()=>{
  const values=new Map([[passportKey,'["batik","unknown","batik"]']]);
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)});
  const passport=createPassport(storage);
  assert.equal(passport.size,1);
  assert.equal(passport.award('batik'),false);
  assert.equal(passport.award('unknown'),false);
  assert.equal(passport.award('wau'),true);
  assert.equal(createPassport(storage).size,2);
  assert.deepEqual(JSON.parse(values.get(passportKey)),['batik','wau']);
});

test('passport is usable when browser storage is unavailable or contains invalid JSON',()=>{
  const cannotRead=()=>{throw Error('unavailable');};
  const malformed=()=>({getItem:()=>'{',setItem:()=>{}});
  for(const storage of [cannotRead,malformed]){
    const passport=createPassport(storage);
    assert.equal(passport.size,0);
    assert.equal(passport.award('kolam'),true);
    assert.equal(passport.temporary,storage===cannotRead);
  }
});

test('avatar preference remembers valid choices without changing the passport',()=>{
  const values=new Map([[passportKey,'["congkak"]'],[avatarKey,'constructor']]);
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)});
  const preference=createAvatarPreference(storage);
  assert.equal(preference.selected,'male');
  preference.select('female');
  preference.select('toString');
  assert.equal(createAvatarPreference(storage).selected,'female');
  assert.equal(values.get(passportKey),'["congkak"]');
  const unavailable=createAvatarPreference(()=>{throw Error('unavailable');});
  unavailable.select('female');
  assert.equal(unavailable.selected,'female');
});

test('congkak sowing returns a new board and preserves all 56 seeds',()=>{
  const board=Object.freeze(Array.from({length:16},(_,index)=>index%8===7?0:4));
  const turn=sow(board,3,0);
  assert.equal(turn.extra,true);
  assert.equal(turn.pits[7],1);
  assert.equal(turn.pits.reduce((total,seeds)=>total+seeds,0),56);
});

test('player movement is collision-limited and works without rendering',()=>{
  const blocks=[[-1,1,8,9]];
  const player={x:0,z:10,angle:0,playing:true};
  const forward=new Set(['up']);
  assert.ok(canWalk(blocks,0,10));
  assert.equal(canWalk(blocks,0,8.5),false);
  for(let frame=0;frame<30;frame++)movePlayer(player,1/60,forward,blocks);
  assert.ok(player.z<10&&player.z>=9.26);
});

test('the entrance and stage are connected by a walkable bridge across the river',()=>{
  assert.ok(entrance.z>entrance.gateZ);
  assert.ok(houses.character.x<0&&houses.malay.x>0&&houses.indian.x<0&&houses.chinese.x>0);
  assert.ok(houses.character.z>bridge.near&&houses.malay.z>bridge.near);
  assert.ok(houses.indian.z<bridge.far&&houses.chinese.z<bridge.far&&stage.z<houses.chinese.z);
  for(let z=entrance.z;z>=stage.viewZ;z-=.12)assert.ok(canWalk([],entrance.x,z));
  for(const x of [-18,-7.5,8,18])assert.equal(canWalk([],x,riverCenter(x)),false);
  for(const {x,z} of futureStalls)assert.ok(canWalk([],x,z));
  for(const stop of stops)assert.ok(canWalk([],...(stop.arrival??[stop.x,stop.z+1.6])),stop.id);
});

test('outer lots flank their districts while the deck has no crossing into the river',()=>{
  for(const [name,house] of Object.entries({malay:houses.malay,chinese:houses.chinese,indian:houses.indian,bicycle:houses.character})){
    const {x,z,depth,width}=outerLots[name],halfSpan=(name==='bicycle'?width:depth)/2;
    assert.ok(Math.sign(house.x)===Math.sign(x)&&Math.sign(house.z)===Math.sign(z),name);
    assert.ok(Math.abs(x)-halfSpan>24.5&&Math.abs(x)+halfSpan<villageBounds.x,name);
    for(const [startX,startZ] of outerPaths[name])assert.ok(canWalk([],startX,startZ),name);
  }
  for(let z=riverDeck.z+1.5;z>=riverDeck.z-1.35;z-=.08)assert.ok(canWalk([],riverDeck.x,z));
  assert.equal(canWalk([],riverDeck.x,riverDeck.z-riverDeck.depth/2-.07),false);
  assert.ok(stage.width>10&&stage.z-stage.depth/2>villageBounds.far);
});

test('camera pitch is bounded and tilting preserves the horizontal bearing',()=>{
  const state={x:3,z:8,angle:.67,pitch:defaultCameraPitch,playing:true};
  const camera=new PerspectiveCamera(48,1.6,.15,160);
  const {positionCamera,snap}=createCameraRig(camera,state);
  const measure=pitch=>{
    state.pitch=clampCameraPitch(pitch);snap();positionCamera(0);
    return {height:camera.position.y,bearing:Math.atan2(camera.position.x-state.x,camera.position.z-state.z)};
  };
  const low=measure(-1),normal=measure(defaultCameraPitch),high=measure(2);
  assert.ok(low.height>1.55&&low.height<normal.height&&normal.height<high.height);
  assert.deepEqual(measure(-100),low);
  assert.deepEqual(measure(100),high);
  for(const {bearing} of [low,normal,high])assert.ok(Math.abs(bearing-state.angle)<1e-9);
});

test('the kebun sits off the right end of the home and the Chinese stall fronts align',()=>{
  const home=houses.character;
  assert.ok(homeGarden.z+homeGarden.depth/2<housePoint(home,home.width/2,0).z);
  assert.equal(stalls.angpau.z,stalls.newYear.z);
  assert.equal(stalls.angpau.z,futureStalls[1].z);
});

test('house entries face the corridor and the character-house side has no stalls',()=>{
  for(const house of Object.values(houses)){
    const door=housePoint(house,0,house.depth/2);
    assert.equal(door.z,house.z);
    assert.ok(Math.abs(door.x)<Math.abs(house.x));
    const [left,right,back,front]=houseFootprint(house,house.width/2,-house.depth/2,house.depth/2);
    assert.ok(Math.abs((right-left)-house.depth)<1e-8);
    assert.ok(Math.abs((front-back)-house.width)<1e-8);
  }
  assert.ok([...Object.values(stalls),...futureStalls].every(({x,z})=>x>=0||z<0));
  assert.ok(stalls.ketupat.x<housePoint(houses.malay,0,houses.malay.depth/2).x);
});

test('the gait follows distance traveled and returns to idle when blocked',()=>{
  const state={x:0,z:0,walkPhase:0,walkWeight:0};
  const avatar={group:{rotation:{y:0},position:{set(){}}},feet:[],arms:[]};
  const shadow={position:{set(){}}};
  posePlayer(state,avatar,shadow,.2,0,walkCycleDistance/4);
  assert.equal(state.walkPhase,.25);
  assert.ok(state.walkWeight>.9);
  posePlayer(state,avatar,shadow,.4,0,0);
  assert.equal(state.walkPhase,.25);
  assert.ok(state.walkWeight<.01);
});

test('the six host stops share three specific character designs',()=>{
  assert.deepEqual(Object.keys(hostDesigns).sort(),stops.map(stop=>stop.id).sort());
  for(const design of ['malay','chinese','indian'])assert.equal(Object.values(hostDesigns).filter(value=>value===design).length,2);
});
test('heritage outfits retain the reference numbering and save independently per avatar',()=>{
  assert.deepEqual(outfits.filter(outfit=>outfit.avatar==='female').map(outfit=>outfit.number),[1,2,4,5]);
  assert.deepEqual(outfits.filter(outfit=>outfit.avatar==='male').map(outfit=>outfit.number),[3,6,7,8]);
  for(const outfit of outfits){
    assert.ok(outfit.description.length>30);
    assert.ok(fitsAvatar(outfit.avatar,outfit.id));
    assert.equal(fitsAvatar(outfit.avatar==='female'?'male':'female',outfit.id),false);
  }
  const values=new Map([[outfitKey,'{"male":"sari"}'],[avatarKey,'female'],[passportKey,'["batik"]']]);
  const getStorage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)});
  const wardrobe=createOutfitPreference(getStorage);
  assert.equal(wardrobe.get('male'),'original');
  assert.equal(wardrobe.select('male','sari'),false);
  assert.equal(wardrobe.select('female','sari'),true);
  assert.equal(wardrobe.select('male','baju-melayu'),true);
  assert.equal(createOutfitPreference(getStorage).get('female'),'sari');
  assert.equal(createOutfitPreference(getStorage).get('male'),'baju-melayu');
  assert.equal(wardrobe.select('female','original'),true);
  assert.equal(createOutfitPreference(getStorage).get('female'),'original');
  assert.equal(values.get(avatarKey),'female');
  assert.equal(values.get(passportKey),'["batik"]');
});
