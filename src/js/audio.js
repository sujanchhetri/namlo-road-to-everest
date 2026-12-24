// Sound effects and an original 6/8 madal and flute loop, all synthesised.
import { game } from './state.js';
import { fighting } from './boss.js';
let A,out,mus,on=true,next=0,beat=0;
export function startAudio(){if(A){A.resume();return}try{A=new(window.AudioContext||webkitAudioContext)();out=A.createGain();out.gain.value=on?.5:0;out.connect(A.destination);mus=A.createGain();mus.gain.value=.5;mus.connect(out);next=A.currentTime+.1;setInterval(music,60)}catch{}}
function note(f,t,d,type,v,to,dst=out){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+.02)}
const hz=n=>293.66*2**(n/12),TUNE=[12,,9,7,,5, 7,,9,7,,, 5,,2,5,,7, 9,,,,,, 12,,14,12,,9, 7,,5,9,,7, 5,,2,0,,2, 5,,,,,,];
function music(){if(!A||A.state!=='running')return;if(next<A.currentTime)next=A.currentTime+.05;const{step=.165,root=293.66,notes=TUNE}=game.level.data.music??{};while(next<A.currentTime+.2){if(game.mode==='play'||game.mode==='win'){const b=beat%6,n=notes[beat%48],hz=k=>root*2**(k/12);
  if(b===0||b===4)note(130,next,.22,'sine',.5,62,mus);if(b===2||b===3||b===5)note(410,next,.09,'triangle',b===3?.22:.13,300,mus);
  if(n!==undefined&&Math.floor(beat/48)%4!==3)note(hz(n),next,.42,'triangle',.17,0,mus);if(b===0)note(hz(0)/2,next,.9,'sine',.1,0,mus);beat++}next+=step*(fighting(game.boss)?.84:1)}}
export function sfx(k){if(!A||A.state!=='running')return;const t=A.currentTime;({jump:()=>note(300,t,.14,'triangle',.2,560),gold:()=>{note(hz(12),t,.08,'sine',.2);note(hz(19),t+.06,.16,'sine',.2)},hurt:()=>note(260,t,.3,'sawtooth',.16,80),stomp:()=>note(200,t,.14,'square',.13,70),roar:()=>{note(170,t,.7,'sawtooth',.2,70);note(240,t+.05,.5,'square',.08,90)},slam:()=>note(120,t,.3,'sine',.5,36),hook:()=>note(700,t,.1,'triangle',.2,1100),honk:()=>{note(415,t,.12,'square',.07);note(415,t+.17,.2,'square',.07)},bounce:()=>note(180,t,.24,'triangle',.3,620),splash:()=>note(500,t,.35,'triangle',.2,60),camp:()=>[0,4,7].forEach((n,i)=>note(hz(n+12),t+i*.08,.22,'sine',.2)),win:()=>[0,5,9,12,17].forEach((n,i)=>note(hz(n),t+i*.13,.5,'triangle',.25))})[k]()}
export function toggleSound(){on=!on;if(out)out.gain.value=on?.5:0;return on}
