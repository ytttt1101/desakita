import * as batik from './hi3d-batik-stop.mjs';
import * as congkak from './hi3d-congkak-stop.mjs';
import * as kolam from './hi3d-kolam-stop.mjs';
import * as lion from './hi3d-lion-stop.mjs';
import * as food from './hi3d-food-stop.mjs';
import * as newYear from './hi3d-new-year-stop.mjs';

const districts=[batik,congkak,kolam,lion,food,newYear];
export const stops=districts.map(district=>district.stop);
export const stopsById=Object.fromEntries(stops.map(stop=>[stop.id,stop]));
export const exhibits=Object.assign({},...districts.map(district=>district.exhibits));
export const points=districts.flatMap(district=>district.points);
export const nearbyExhibits=Object.fromEntries(districts.map(district=>[district.stop.id,Object.keys(district.exhibits)]));
