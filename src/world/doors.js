// The hush doors on the island, and the small lanterns that open them.
import * as THREE from 'three'; import {MODEL,model} from './delve.js'; import {PLACES,isOpen,isDone,lampsLit} from '../data/places.js'; import {disposeTree} from '../core/toon.js'; import {haloSprite} from './furniture.js';
export class Doors{
  constructor(scene,T,solids){ this.T=T;this.t=0;this.list=PLACES.map(p=>{const g=new THREE.Group(),y=T.height(p.x,p.z),a=Math.atan2(p.lamps[0][0]-p.x,p.lamps[0][1]-p.z);g.position.set(p.x,y,p.z);g.rotation.y=a;g.scale.setScalar(1.35);scene.add(g);solids.add(p.x,p.z,.9);const lamps=p.lamps.map(([x,z])=>{const o=new THREE.Group();o.position.set(x,T.height(x,z),z);scene.add(o);solids.add(x,z,.4);return{o,x,z,on:null};});return{p,g,on:null,lamps};}); }
  // match what is standing out there to this journey
  sync(S){ for(const q of this.list){const on=isOpen(S,q.p)?isDone(S,q.p)?2:1:0;if(q.on!==on){q.on=on;disposeTree(q.g);q.g.clear();q.g.add(model(MODEL.door(q.p.c,on>0),.02));if(on){const h=haloSprite(q.p.c,4,.55);h.position.set(0,1.35,.2);q.g.add(h);}}
    q.lamps.forEach((l,i)=>{const lit=!!S.places?.[q.p.id+i];if(l.on!==lit){l.on=lit;disposeTree(l.o);l.o.clear();l.o.add(model(MODEL.lamp(lit,q.p.c),.02));const h=haloSprite(lit?q.p.c:'#8a78c8',lit?3.2:2,lit?.7:.4);h.position.y=1.6;l.o.add(h);l.h=h;}});}}
  targets(S,add){ for(const q of this.list){if(q.p.r>S.beacons)continue;q.lamps.forEach((l,i)=>{if(!l.on)add({t:'Light the small lantern',small:[q,i]},l.x,l.z,2.7);});if(isOpen(S,q.p))add({t:(q.on===2?'Visit ':'Enter ')+q.p.name,place:q.p},q.p.x,q.p.z,3);else add({t:'Look at the sealed door',sealed:q.p},q.p.x,q.p.z,2.8);} }
  update(dt,pos){this.t+=dt;for(const q of this.list){const near=Math.hypot(q.p.x-pos.x,q.p.z-pos.z)<75;q.g.visible=near;q.lamps.forEach((l,i)=>{l.o.visible=near;if(near&&l.h&&!l.on)l.h.material.opacity=.3+Math.sin(this.t*2.4+i)*.18;});}}
  static left(S,p){return p.lamps.length-lampsLit(S,p);}
}
