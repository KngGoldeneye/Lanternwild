// Badges are for the big moments. Achievements come in three steps, so there is always a next one.
import {PLACES} from '../data/places.js'; import {SPECIES_LIST,SPECIES} from '../data/species.js'; import {BEACONS} from '../data/world.js';
const got=S=>Object.keys(S.dex||{}).filter(k=>S.dex[k]===2),all=S=>[...(S.party||[]),...(S.box||[])],t=(S,k)=>S.tally?.[k]||0;
export const BADGES=[
 ...BEACONS.map((b,i)=>({id:'b'+i,name:b.name,d:'Relight it',c:b.c,ic:'lantern',ok:S=>S.beacons>i})),
 ...PLACES.map(p=>({id:'p.'+p.id,name:p.name,d:'Wake what was sealed there',c:p.c,ic:['dawn','bloom','tide','shade','ember','frost','storm'][p.r],ok:S=>!!S.places?.[p.id]})),
 {id:'escape',name:'Out Of The Dark',d:'Escape the Snuffer’s labyrinth',c:'#9fb8c9',ic:'shade',ok:S=>(S.pall||0)>=3},
 {id:'pall',name:'The Harbour Lamps',d:'Read Ambrose Pall his father’s last words',c:'#8fd0ff',ic:'dawn',ok:S=>(S.pall||0)>=5},
 {id:'cups',name:'Three Cups',d:'Win the ground, undersea and sky cups',c:'#ffcf4d',ic:'stone',ok:S=>!!S.cups?.all},
 {id:'morning',name:'Every Morning Since',d:'Finish the story',c:'#ff9ad0',ic:'dawn',ok:S=>!!S.beat?.final},
];
export const FEATS=[
 {id:'friend',name:'Good Company',u:'kinds befriended',n:[10,30,60],v:S=>got(S).length},
 {id:'wins',name:'Bright Spark',u:'battles won',n:[10,60,200],v:S=>S.wins||0},
 {id:'evolve',name:'Growing Up',u:'evolutions seen',n:[1,8,25],v:S=>t(S,'evolve')},
 {id:'radiant',name:'Radiant',u:'radiant glims befriended',n:[1,5,15],v:S=>got(S).filter(k=>SPECIES[k]?.radiant).length},
 {id:'level',name:'Long Road',u:'highest level',n:[25,50,75],v:S=>Math.max(0,...all(S).map(g=>g.level))},
 {id:'perfect',name:'Right On Time',u:'perfect strikes and blocks',n:[10,60,250],v:S=>t(S,'perfect')},
 {id:'gilded',name:'Pure Gold',u:'gilded glims',n:[1,3,8],v:S=>all(S).filter(g=>g.gilded).length},
 {id:'types',name:'Every Colour',u:'Lights in your collection',n:[4,6,8],v:S=>new Set(got(S).flatMap(k=>SPECIES[k]?.types||[])).size},
 {id:'places',name:'Unsealed',u:'sealed places opened',n:[1,4,7],v:S=>PLACES.filter(p=>S.places?.[p.id]).length},
 {id:'lamps',name:'Lamplighter',u:'small lanterns lit',n:[3,8,17],v:S=>Object.keys(S.places||{}).filter(k=>/^[a-z]+\d$/.test(k)).length+t(S,'lamp')},
 {id:'chests',name:'Finders Keepers',u:'chests opened',n:[2,6,12],v:S=>t(S,'chest')},
 {id:'freed',name:'Open Doors',u:'caged glims freed',n:[1,2,3],v:S=>t(S,'freed')},
 {id:'rich',name:'Heavy Pockets',u:'coins at once',n:[2000,10000,40000],v:S=>Math.max(t(S,'coin'),S.coin||0)},
 {id:'gym',name:'Regular',u:'gym battles',n:[3,20,75],v:S=>t(S,'gym')},
 {id:'gymwin',name:'Top Of The Board',u:'gym battles won',n:[1,12,50],v:S=>t(S,'gymwin')},
 {id:'home',name:'Home Comforts',u:'cosiness at home',n:[30,80,160],v:S=>t(S,'cozy')},
];
export const TIER=['Bronze','Silver','Gold'],PAY=[150,600,2000];
export const step=(S,f)=>f.n.filter(n=>f.v(S)>=n).length;
export const total=()=>BADGES.length+FEATS.length*3;
export const earned=S=>BADGES.filter(b=>b.ok(S)).length+FEATS.reduce((a,f)=>a+step(S,f),0);
// everything newly earned since last time; quiet the first time an older journey is opened
export function check(S){ S.feats??={};const first=!S.feats._,out=[];S.feats._=1;for(const b of BADGES)if(!S.feats[b.id]&&b.ok(S)){S.feats[b.id]=1;if(!first)out.push({badge:b,t:b.name,d:b.d,c:b.c,ic:b.ic,pay:0});}
  for(const f of FEATS){const n=step(S,f),was=S.feats[f.id]||0;if(n>was){S.feats[f.id]=n;if(!first){let pay=0;for(let i=was;i<n;i++)pay+=PAY[i];S.coin+=pay;out.push({feat:f,t:`${f.name}, ${TIER[n-1].toLowerCase()}`,d:`${f.n[n-1].toLocaleString()} ${f.u}`,c:['#d9925c','#cfd8e6','#ffcf4d'][n-1],ic:'lantern',pay});}}}return out; }
