// Everything that arrives from another player goes through here first. Nothing they send is trusted.
import {SPECIES} from '../data/species.js'; import {MOVES} from '../data/moves.js'; import {TEMPERS,STATS,stat,defaultMoves,xpFor} from '../core/glim.js';
export const NAME_MAX=16,SAY_MAX=120,DUEL_LV=50;
const str=(v,n)=>typeof v==='string'?v.normalize('NFKC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,'').replace(/\s+/g,' ').trim().slice(0,n):'';
// words nobody needs in a gym, matched through spacing, doubled letters and number-for-letter tricks
const BAD=['fuck','shit','bitch','cunt','nigger','nigga','faggot','fag','slut','whore','rape','rapist','penis','vagina','dildo','porn','hentai','retard','kys','kill yourself','asshole','bastard','wank','twat','tits','boobs','cock','dick','cum','sex','nazi','hitler','paki','spic','chink','kike','tranny','molest','pedo','suicide'];
const LEET={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i','+':'t'};const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[013457@$!+]/g,c=>LEET[c]);
const LONG=new Set(['fuck','nigger','nigga','faggot','bitch','porn','hentai','cunt','rapist','penis','vagina','dildo','whore','asshole','hitler','molest','kill yourself']);
export function rude(s){ const w=plain(s).replace(/scunthorpe|penistone/g,'').replace(/[^a-z ]/g,' ').split(/\s+/).filter(Boolean),sq=x=>x.replace(/(.)\1+/g,'$1');for(const b of BAD){const q=sq(b.replace(/ /g,''));if(w.some(x=>sq(x)===q||sq(x)===q+'s'||sq(x)===q+'ing'||sq(x)===q+'er'||sq(x)===q+'ed'))return true;if(LONG.has(b)&&w.some(x=>sq(x).includes(q)))return true;}
  // s p e l l e d  o u t
  let run='';for(const x of[...w,'  ']){if(x.length===1)run+=x;else{if(run.length>2&&BAD.some(b=>sq(run).includes(sq(b.replace(/ /g,'')))))return true;run='';}}return w.join(' ').includes('kill yourself'); }
export const personal=s=>/(https?:|www\.|\b[a-z0-9-]+\.(com|net|org|gg|io|co|me|ly|tv|app|xyz|link|uk|us|ru)\b)|[^\s@]+@[^\s@]+|\bdiscord\b|\bsnap(chat)?\b|\binsta(gram)?\b|\bwhats ?app\b|\btelegram\b/i.test(s)||(s.replace(/[\s().+-]/g,'').match(/\d{7,}/)!=null);
// returns {ok,text,why}
export function chat(v){ const text=str(v,SAY_MAX);if(!text)return{ok:false,why:''};if(personal(text))return{ok:false,why:'Links, phone numbers and usernames for other sites aren’t allowed. Keep yourself safe.'};if(rude(text))return{ok:false,why:'Let’s keep it friendly. That one wasn’t sent.'};return{ok:true,text}; }
export function alias(v,fallback='Quiet Lantern'){const n=str(v,NAME_MAX).replace(/[<>&"'`]/g,'');return n.length>1&&!rude(n)&&!personal(n)?n:fallback;}
const hex=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d,one=(v,a)=>a.includes(v)?v:a[0];
export const HAIRS=['ponytail','bob','bun','braids','long','pixie','curls','short','swept','buzz'],FITS=['trail','harbour','orchard','festival','scholar','storm','frost','warden'];
export function look(v){v=v&&typeof v==='object'?v:{};return{body:one(v.body,['feminine','masculine']),skin:hex(v.skin,'#dfa679'),hair:one(v.hair,HAIRS),hairColor:hex(v.hairColor,'#5a3524'),outfit:one(v.outfit,FITS),palette:Array.isArray(v.palette)&&v.palette.length===3?v.palette.map(c=>hex(c,'#6a5fa0')):null};}
export const pid=v=>typeof v==='string'&&/^[a-z0-9]{6,16}$/.test(v)?v:null;
const has=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);const num=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d;
export const at=v=>Array.isArray(v)?[num(v[0],-5,60,10),num(v[1],-5,60,10),num(v[2],-7,7,0)]:[10,10,0];
export function who(v){ if(!v||typeof v!=='object')return null;const id=pid(v.id);if(!id)return null;return{id,name:alias(v.name),look:look(v.look),lead:has(SPECIES,v.lead)?v.lead:'larklet',lv:Math.round(num(v.lv,1,75,5)),wins:Math.round(num(v.wins,0,99999,0)),at:at(v.at)}; }
// a glim sent for a duel: everyone fights at the same level, with only moves it could really know
export function fighter(v){ if(!v||typeof v!=='object'||!has(SPECIES,v.id))return null;const s=SPECIES[v.id],g={uid:'d'+Math.random().toString(36).slice(2),id:v.id,level:DUEL_LV,xp:xpFor(DUEL_LV),name:v.name?alias(v.name,null):null,seed:{},temper:has(TEMPERS,v.temper)?v.temper:'steady',gilded:!!v.gilded,status:null,bond:0};for(const k of['hp',...STATS])g.seed[k]=8;
  const can=new Set(s.learn.map(x=>x[1]));g.known=s.learn.filter(x=>x[0]<=DUEL_LV).map(x=>x[1]);g.moves=[...new Set(Array.isArray(v.moves)?v.moves:[])].filter(m=>has(MOVES,m)&&can.has(m)).slice(0,4);if(!g.moves.some(m=>MOVES[m].cost===0)||g.moves.length<2)g.moves=defaultMoves(g.known);g.hp=stat(g,'hp');return g; }
export function team(v){const t=(Array.isArray(v)?v.slice(0,3):[]).map(fighter).filter(Boolean);return t.length?t:null;}
export const pack=g=>({id:g.id,name:g.name,temper:g.temper,gilded:g.gilded,moves:g.moves});
