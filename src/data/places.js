import {makeGlim,healFull} from '../core/glim.js';
// Seven places the Hush sealed shut. Each has a door on the island and one or two small lanterns to light before it opens.
// Inside, every one plays by its own rules, and something is waiting at the end.
export const PLACES=[
 {id:'glow',name:'Glowworm Gallery',r:0,x:52,z:98,c:'#b6f27a',lamps:[[44,104]],lv:9,who:'bramblewing',prize:{brasslantern:3,glowberry:2},coin:220,badge:'worm',
  hint:'Gather eight glowworms. Each one makes your light bigger. The grey draughts will scatter them.',line:'A cave that used to be lit from the inside.',
  theme:{wall:'#4a5f4a',top:'#7fae5a',floor:'#5a5648',floor2:'#6a6452',deco:'moss',glow:'#b6f27a',fog:'#0f1a18',lit:'#2f5a48',hemi:.5},
  map:['###############','#######X#######','######...######','#######D#######','#g...#...#...g#','#..#.......#..#','#.##.g.#...##.#','#....#...#....#','#.#....g....#.#','#g#..#...#..#g#','#....#...#..g.#','#.##...#...##.#','#g....#.#.....#','####...S...####','###############']},
 {id:'root',name:'The Rootworks',r:1,x:-176,z:118,c:'#6fe09a',lamps:[[-164,108],[-150,120]],lv:17,who:'toadstoic',prize:{mosslantern:3,bigbalm:2},coin:320,badge:'root',
  hint:'Nine root-lamps. Pressing one turns it and the ones beside it. Light them all.',line:'Every tree in Whisperwood is plugged in down here.',
  theme:{wall:'#5a4334',top:'#6f8f45',floor:'#4a4a3a',floor2:'#565640',deco:'root',glow:'#6fe09a',fog:'#10180f',lit:'#2a5a3a',hemi:.7},
  map:['#############','######X######','#####...#####','######D######','#...........#','#..p..p..p..#','#...........#','##.........##','#..p..p..p..#','#...........#','##.........##','#..p..p..p..#','#...........#','#C....S....C#','#############']},
 {id:'choir',name:'The Drowned Choir',r:2,x:178,z:30,c:'#7fe0ff',lamps:[[168,24],[184,42]],lv:24,who:'medusolace',prize:{shelllantern:3,emberwick:1},coin:420,badge:'choir',
  hint:'Listen to the bells, then ring the same tune back. Three verses.',line:'Four bells and no one left who knows the tune. Except the bells.',
  theme:{wall:'#3f6f86',top:'#7fd0d8',floor:'#c9bd8f',floor2:'#b8ad82',deco:'shell',glow:'#7fe0ff',fog:'#0d2538',lit:'#2f7f9a',hemi:.8},
  map:['###############','#######X#######','######...######','#######D#######','###.........###','##...........##','#..b.......b..#','#.............#','#......L......#','#.............#','#..b.......b..#','##...........##','###C...S...C###','###############']},
 {id:'bog',name:'The Slow Bog',r:3,x:-186,z:-74,c:'#d0a8ff',lamps:[[-176,-80],[-190,-60]],lv:29,who:'boghemoth',prize:{starlantern:2,fullbalm:1},coin:520,badge:'bog',
  hint:'The pads sink a moment after you step on them. Keep moving. Bring back all three marsh lights.',line:'It isn’t trying to drown you. It just isn’t in a hurry.',
  theme:{wall:'#5a5f48',top:'#8a9a58',floor:'#6f6a4a',floor2:'#7a7550',deco:'reed',glow:'#d0a8ff',fog:'#1c1a2c',lit:'#4f5a7a',hemi:.75,pit:'#241f3a',pad:'#6fa35a'},
  map:['#################','########X########','#######...#######','########D########','#~~~~~~...~~~~~~#','#l.oo~~.o.~~oo.l#','#..~o~~~o~~~o~..#','#~~~oo~~o~~oo~~~#','#~~~~ooo.ooo~~~~#','#~~~~o~~o~~o~~~~#','#~ooo.~~o~~.ooo~#','#~o~~~~~oo~~~~o~#','#.l.~~~~~o~~~.C.#','#.o.~~oooo~~~.o.#','#~ooooo~~oooooo~#','#~~~~~...~~~~~~~#','#######.S.#######','#################']},
 {id:'kiln',name:'Bellows Kiln',r:4,x:158,z:-36,c:'#ff9a4a',lamps:[[150,-46]],lv:35,who:'pyralume',prize:{stormlantern:2,sunseed:1},coin:620,badge:'kiln',
  hint:'The vents breathe in, then out. Cross between breaths and turn all three valves.',line:'Bruna’s first forge. She says it holds a grudge.',
  theme:{wall:'#5a3a38',top:'#8a4f3f',floor:'#4a3f44',floor2:'#544850',deco:'coal',glow:'#ff9a4a',fog:'#25100f',lit:'#7a3f2a',hemi:.6},
  map:['###############','#######X#######','######...######','#######D#######','#v..f.....f..v#','#...f..#..f...#','#ff##..#..##ff#','#...f.....f...#','#...f..#..f...#','#.####.#.####.#','#.f.f.f.f.f.f.#','#.f.f.f.f.f.f.#','#.####.#.####.#','#C.....#.....C#','####fff.fff####','#v..f..f..f...#','#...f..f..f...#','######.S.######','###############']},
 {id:'ice',name:'Mirror Lake',r:5,x:-76,z:-180,c:'#a8f0ff',lamps:[[-56,-170],[-66,-162]],lv:41,who:'rimewyrm',prize:{sunlantern:1,fullbalm:2},coin:760,badge:'ice',
  hint:'You slide until something stops you. Gather three sun-crystals, then cross to the far shore.',line:'So still that the sky is still down there from the night the lights went out.',
  theme:{wall:'#8fb4d0',top:'#eef8ff',floor:'#dbe9f5',floor2:'#c9dcec',deco:'snow',glow:'#a8f0ff',fog:'#16283f',lit:'#7fb0d8',hemi:1,ice:'#9fd8ee'},map:'ice'},
 {id:'clock',name:'The Stopped Clock',r:6,x:46,z:-44,c:'#ffd97a',lamps:[[34,-38],[42,-30]],lv:46,who:'umbrarch',prize:{crownlantern:1,sunseed:2},coin:950,badge:'clock',
  hint:'Turn the mirrors until the light reaches the clock’s heart.',line:'It stopped at bedtime, seventy years ago.',
  theme:{wall:'#4a4068',top:'#8a7ab8',floor:'#3f3a58',floor2:'#48426a',deco:'gear',glow:'#ffd97a',fog:'#130f26',lit:'#5a4a8a',hemi:.65},
  map:['###############','#######X#######','######...######','#######D#######','#.....m.....m.#','#.#.........#.#','#...m.....m...#','#.............#','#.#..#...#..#.#','#...m.........#','#.........m...#','#.#.........#.#','#>....m.....m.#','#C.....S.....C#','###############'],
  beam:{src:[1,12],dir:[1,0],goal:[4,4]}},
];
export const place=id=>PLACES.find(p=>p.id===id);
// how strong its keeper is: never far below the player's team, never below the region
export const keeperLevel=(p,team)=>Math.min(75,Math.max(p.lv,team+1));
// it has been holding a place together on its own for years, so it takes some tiring out
export const keeperGlim=(id,lv)=>{const g=makeGlim(id,lv,{seed:15,gilded:false});g.seed.hp=lv<14?52:lv<40?110:175;healFull(g);return g;};
export const lampsLit=(S,p)=>p.lamps.filter((_,i)=>S.places?.[p.id+i]).length;
export const isOpen=(S,p)=>lampsLit(S,p)===p.lamps.length;
export const isDone=(S,p)=>!!S.places?.[p.id];
// ---- the man who puts out lanterns
export const PALL={id:'pall',name:'Ambrose Pall',title:'The Snuffer',aura:'#9fb8c9'};
export const NOTES=[['A page, neatly torn out','“Every lamp is a promise that somebody is coming back. I have waited beside enough of them. It is kinder to put them out.” Signed, A. P.'],['A guard’s rota','“Nights: Hob. Nights: Wick. Nights: also Hob. There is no days. Mr Pall says days are what we are here to prevent.”'],['A child’s drawing, carefully framed','A small boy and a lamplighter, holding hands. On the back: “Papa. He went to light the harbour lamps. I kept ours burning all winter.”']];
