// The long way round to morning. Each chapter ends at a beacon; its steps come first.
// Step kinds: talk (someone tells you something), beat (win a battle), find (pick something up),
// kinds (befriend so many kinds), type (have a glim of a Light), cups, legend. Lines are [speaker, words]; 'me' is the hero.
const talk=(id,t,d,lines)=>({k:'talk',id,t,d,lines}),beat=(id,t,d)=>({k:'beat',id,t,d}),find=(id,x,z,look,t,d,lines)=>({k:'find',id,x,z,look,t,d,lines});
export const CHAPTERS=[
 {name:'A Quiet Morning',steps:[
  beat('rook1','Race Rook','Rook is waiting on the path north of the plaza'),
  {k:'kinds',n:2,x:-14,z:90,t:'Make a second friend',d:'Tire out a wild glim in the grass, then offer it a lantern'}]},
 {name:'The Lantern Song',steps:[
  talk('maren','Tell Maren the news','Elder Maren wants to hear about the beacon',[['maren','You lit it! I felt it in my knees.'],['maren','And it brought something back. A tune. There was a song the keepers sang at dusk, six verses, one for every beacon. The Hush took it along with the light.'],['me','You think the beacons remember it?'],['maren','I think each warden does, whether they know it or not. Get all six verses. When you reach whatever is in that spire, I’d like you to have more than a stick to wave at it.'],['maren','West next, to Whisperwood. And be careful. Hooded folk have been on that road.']]),
  beat('rook1b','Catch up with Rook','Rook has stopped on the west road'),
  beat('c1','Stop Captain Murmur','A captain of the Hush has the beacon’s wick. Look near Whisper Beacon')]},
 {name:'The Drowned Bell',steps:[
  talk('isolde','Ask around in Tidewick','Isolde in Tidewick has seen something',[['isolde','You’re the one with the lamps! Listen. Our harbour bell went into the sea the night it all went quiet.'],['isolde','I don’t mean it fell. Someone in grey rowed it out and let it go, ever so gently, like putting a baby down.'],['isolde','Marisol won’t light a beacon without the bell to answer it. She’s stubborn that way. I’d look where the tide leaves things, on the beach to the east.']]),
  beat('rook2','Rook, again','Rook is on the road between Hearthhaven and Tidewick'),
  {k:'type',type:'tide',x:150,z:78,t:'Befriend a Tide glim',d:'You’ll want someone who isn’t afraid of water. The coast is full of them'},
  find('bell',174,116,'bell','Find the drowned bell','Search the beach east of Tidewick',[['','Half buried in the sand, green and enormous, is the harbour bell. When you touch it, it hums one note, very low.'],['me','…That’s the second verse. It’s been humming it down here the whole time.']]),
  beat('cass1','Face Cass Flint','Someone is blocking the road and looking very pleased about it')]},
 {name:'The Fen That Sleeps',steps:[
  talk('pip','Someone is crying','A child is standing on the road south of Whisper Beacon',[['pip','I’m not lost. The fen is lost. I know exactly where I am.'],['pip','My gran hung three marsh lamps so nobody would walk into the deep bits. The hooded lady blew them out. She said sorry first.'],['me','I’ll light them again.'],['pip','You have to say goodnight to each one. Gran always does. It’s only manners.']]),
  find('lamp1',-116,-80,'lamp','Light the first marsh lamp','East along the fen path',[['','You light the lamp. It gutters, then steadies.'],['me','Goodnight, lamp.']]),
  find('lamp2',-179,-58,'lamp','Light the second marsh lamp','Out west, past Lullaby Beacon',[['','The second lamp catches at once, as if it had been holding its breath.'],['me','Goodnight.']]),
  find('lamp3',-199,-24,'lamp','Light the third marsh lamp','The furthest one, on the western edge',[['','The last lamp takes three tries. Far off, a frog says something. Then another answers.'],['me','Goodnight, everyone.']]),
  beat('rook3','Meet Rook in the fen','Rook is waiting north of Lullaby Beacon'),
  beat('c2','Stop Captain Sigh','The hooded lady is on the fen road')]},
 {name:'Iron and Fire',steps:[
  talk('edda','Find the forge-keeper','Edda keeps the road into Cinder Reach',[['edda','Beacon’s cracked. Bruna can hold a flame in her bare hands, but she can’t hold it in a broken bowl.'],['edda','I can mend it if I had an ember-heart. It’s a stone that never cooled. One rolled down the slope west of here, and nobody has been daft enough to fetch it.'],['me','I’m quite daft.'],['edda','Oh, good.']]),
  find('ember',101,-43,'ember','Fetch the ember-heart','On the slope west of Cinder Beacon',[['','The stone is almost too hot to hold. Inside it something beats, slow and stubborn.'],['me','Four verses in. It’s keeping time with the song.']]),
  beat('cass2','Cass wants a rematch','Cass is on the coast road, practising a victory speech'),
  beat('rook3b','Rook has been training','Rook is up on the ridge over the coast road')]},
 {name:'The Long Winter',steps:[
  talk('yrsa','Ask about Rook','Yrsa, up in the snow, saw Rook go by',[['yrsa','Your friend came through at dusk. Red scarf, talks too much. Went up the pass alone to “soften them up for you”.'],['yrsa','That was yesterday. The scarf came back on the wind. Rook didn’t.'],['me','Which way?'],['yrsa','East road. Take something warm. Take everything warm.']]),
  find('rooklamp',61,-118,'lantern','Follow Rook’s trail','Search the snow on the east road',[['','Rook’s lantern is lying in the snow. It’s out. You have never once seen it out.'],['me','Hold on. I’m coming.']]),
  beat('c3','Defeat Captain Still','The last captain is holding Rook near the northern village'),
  beat('rook3c','Rook needs to know','Rook is by the path to Crown Beacon')]},
 {name:'The Heart of the Hush',steps:[
  talk('maren','Bring Maren the song','You have all six verses. Take them home',[['maren','Sing it to me. No, go on, nobody’s listening.'],['maren','…'],['maren','I wrote that. I was eleven. I’d forgotten that I wrote that.'],['me','Maren, who did you write it for?'],['maren','I had a glim, my first. A little thing, all dusk and big eyes. It hated evenings, because every evening I went home. So I made up a song that meant I’d be back in the morning.'],['maren','Then I grew up. I got busy. One evening I went home, and I didn’t go back.'],['me','What was its name?'],['maren','Vesper. I called it Vesper.'],['maren','Don’t go in there to beat it, love. Go in there and tell it I’m late.']]),
  beat('cass3','Cass, one last time','Cass is waiting north of the plaza, and isn’t smiling'),
  beat('h5','Clear the way to the spire','Someone in the Hollow still wears a hood'),
  beat('rook4','Rook at the door','Rook is standing guard in front of the spire')]},
 {name:'Every Morning Since',steps:[
  talk('maren','Go and see Maren','She has been up since before dawn',[['maren','It sat on my roof all night. It’s the size of a barn now, and it sat on my roof and purred.'],['maren','It asked if I was going home. I said I am home, you great lump. We watched the sun come up.'],['me','And?'],['maren','And then it asked if there’d be another one tomorrow. So I sang it the song.'],['maren','Go and have some fun, keeper. You’ve earned a few mornings.']]),
  beat('rook5','Rook, for fun','Rook wants a real battle, just east of the plaza'),
  {k:'cups',x:-60.5,z:128.5,t:'Win all three cups',d:'Arena Keeper Vesna runs the ground, undersea and sky cups'},
  {k:'legend',id:'solenne',x:-14,z:2,t:'The golden visitor',d:'Something bright waits in the Hollow by day. Befriend it'},
  {k:'legend',id:'vesperoth',x:16,z:-4,t:'An old friend',d:'After dark, Vesperoth comes back to the Hollow. Offer it a lantern'}]},
];
// how each warden's beacon answers, one verse at a time
export const VERSES=['Lantern low and lantern bright,','I will only be a night.','Mind the dark and mind the door,','I’ve gone home this way before.','When the sky begins to burn,','that’s the sound of my return.'];
export const stage=S=>S.beat?.final?7:S.beacons;
export const key=(c,i)=>c+'.'+i;
export function done(S,c,i,TY){ const s=CHAPTERS[c].steps[i],at=stage(S);if(c<at)return true;if(c>at)return false;
  if(s.k==='talk')return !!S.story[key(c,i)];if(s.k==='find')return !!S.story[s.id];if(s.k==='beat')return !!S.beat[s.id];if(s.k==='kinds')return Object.values(S.dex).filter(v=>v===2).length>=s.n;if(s.k==='type')return [...S.party,...S.box].some(g=>TY(g.id).includes(s.type));if(s.k==='cups')return !!S.cups?.all;if(s.k==='legend')return S.dex[s.id]===2;return true; }
// the first thing still to do, or null when only the beacon (or nothing) is left
export function current(S,TY){ const c=stage(S);const i=CHAPTERS[c].steps.findIndex((s,n)=>!done(S,c,n,TY));return i<0?null:{c,i,...CHAPTERS[c].steps[i]}; }
