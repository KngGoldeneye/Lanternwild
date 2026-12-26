// Six travel with you; everyone else lives at your house and can be called on whenever you are not in a battle.
import {store,fetch} from './spring.js';
export const TEAM=6;
const able=(S,skip)=>S.party.some((g,i)=>i!==skip&&g.hp>0);
// each returns '' when it worked, or the reason it could not
export function stow(S,i){ if(!S.party[i])return'That glim isn’t with you.';if(S.party.length<2)return'Keep at least one with you.';if(!able(S,i))return'Someone has to be able to fight.';S.box.push(store(S,S.party.splice(i,1)[0]));return''; }
export function bring(S,j){ if(!S.box[j])return'That glim isn’t at home.';if(S.party.length>=TEAM)return'Your team is full. Pick someone to swap with.';S.party.push(fetch(S,S.box.splice(j,1)[0]));return''; }
export function swap(S,i,j){ if(!S.party[i]||!S.box[j])return'Pick one from each side.';const g=S.box[j],full=(S.wins||0)-(g.dw??-99)>=4;if(!able(S,i)&&g.hp<=0&&!full)return'Someone has to be able to fight.';const out=S.party[i];S.party[i]=fetch(S,g);S.box[j]=store(S,out);return''; }
