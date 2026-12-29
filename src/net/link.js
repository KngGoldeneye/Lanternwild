// Two players, one battle. One side keeps the rules and tells the other everything that happens, seen from their side of the field.
import {MOVES} from '../data/moves.js'; import {clamp,MAX_GLOW} from '../core/glim.js';
const flipG=(b,g)=>{for(const s of[0,1]){const i=b.sides[s].team.indexOf(g);if(i>=0)return{G:[1-s,i]};}return null;};
export function pack(b,ev){return ev.map(e=>{const o={...e};if(e.s!=null)o.s=1-e.s;if(e.m&&typeof e.m==='object')o.m={M:e.m.id};if(e.g)o.g=flipG(b,e.g);return o;});}
export const snap=b=>({i:[b.sides[1].i,b.sides[0].i],t:[1,0].map(s=>b.sides[s].team.map(g=>[g.hp,g.status||0])),f:[1,0].map(s=>{const f=b.act(s);return{glow:f.glow,st:{...f.st}};}),over:b.over?{won:'lost',lost:'won'}[b.over]||'won':null});
// what the other player's screen thinks is the battle
export class Mirror{
  constructor(party,foes){this.sides=[{team:party,i:0,used:new Set([0]),f:{glow:2,st:{atk:0,def:0,spi:0,res:0,spd:0}}},{team:foes,i:0,used:new Set([0]),f:{glow:2,st:{atk:0,def:0,spi:0,res:0,spd:0}}}];this.over=null;this.night=false;}
  act(s){return this.sides[s].f;} glim(s){return this.sides[s].team[this.sides[s].i];} usable(s){return this.glim(s).moves.filter(m=>MOVES[m].cost<=this.act(s).glow);} estimate(s,m){return MOVES[m].pow||0;} catchChance(){return 0;}
  apply(q){ if(!q||typeof q!=='object')return;const n=(v,a,b)=>Number.isFinite(v)?clamp(Math.round(v),a,b):a;for(const s of[0,1]){const S=this.sides[s];S.i=n(q.i?.[s],0,S.team.length-1);S.team.forEach((g,j)=>{const v=q.t?.[s]?.[j];if(!v)return;g.hp=n(v[0],0,999);g.status=typeof v[1]==='string'&&['scorch','snare','jolt','chill','dread','drowse'].includes(v[1])?v[1]:null;});const f=q.f?.[s]||{};S.f.glow=n(f.glow,0,MAX_GLOW);for(const k in S.f.st)S.f.st[k]=n(f.st?.[k],-3,3);}if(q.over)this.over=q.over==='won'?'won':'lost'; }
  unpack(ev){ return(Array.isArray(ev)?ev.slice(0,80):[]).map(e=>{if(!e||typeof e!=='object')return null;const o={...e};if(o.s!=null)o.s=o.s?1:0;if(o.m&&typeof o.m==='object'){o.m=typeof o.m.M==='string'&&Object.hasOwn(MOVES,o.m.M)?MOVES[o.m.M]:null;if(!o.m)return null;}else if(typeof o.m==='string')o.m=o.m.slice(0,140);if(e.g){const[s,i]=e.g.G||[];o.g=this.sides[s?1:0]?.team[i|0];if(!o.g)return null;}if(typeof o.why==='string')o.why=o.why.slice(0,80);for(const k of['d','hp','v','glow','skill','eff'])if(k in o&&!Number.isFinite(o[k]))o[k]=0;return o;}).filter(Boolean); }
}
// an action from the other side, checked against what they could really do
export function legal(b,a){ const g=b.glim(1);if(a?.k==='move'&&g.moves.includes(a.id)&&MOVES[a.id].cost<=b.act(1).glow)return{k:'move',id:a.id,flare:!!a.flare&&!b.flared&&!!MOVES[a.id].pow&&b.turn>3};if(a?.k==='switch'){const i=a.i|0,t=b.sides[1].team;if(t[i]?.hp>0&&i!==b.sides[1].i&&g.status!=='snare')return{k:'switch',i};}return{k:'brace'}; }
// a queue of messages that can be waited on, and that fails cleanly if the other player goes
export class Line{
  constructor(send){this.out=send;this.q=[];this.w=[];this.gone=false;}
  send(m){if(!this.gone)this.out(m);} push(m){const i=this.w.findIndex(w=>w.k===m.k);if(i>=0){const w=this.w.splice(i,1)[0];clearTimeout(w.t);w.res(m);}else if(this.q.length<60)this.q.push(m);}
  wait(k,ms=60000){const i=this.q.findIndex(m=>m.k===k);if(i>=0)return Promise.resolve(this.q.splice(i,1)[0]);if(this.gone)return Promise.resolve(null);return new Promise(res=>{const w={k,res};w.t=setTimeout(()=>{this.w=this.w.filter(x=>x!==w);res(null);},ms);this.w.push(w);});}
  close(){if(this.gone)return;this.gone=true;for(const w of this.w.splice(0)){clearTimeout(w.t);w.res(null);}this.onGone?.();}
}
