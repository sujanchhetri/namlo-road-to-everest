// Sound effects and an original 6/8 madal and flute loop, all synthesised.
import { game } from './state.ts';
import { fighting } from './boss.ts';
import { read, write } from './store.ts';
declare const webkitAudioContext:typeof AudioContext;          // the name in old Safari
const KEY='namlo.sound';
export const sound:{on:boolean;music:number;effects:number}={on:true,music:1,effects:1,...read(KEY)};   // remembered; the two volumes run from 0 to 1
let A:AudioContext|undefined,out:GainNode,mus:GainNode,fx:GainNode,next=0,beat=0,hear=0;                         // hear: play the music until then, to set its volume by ear
function mix(){if(!A)return;out.gain.value=sound.on?.5:0;mus.gain.value=.5*sound.music**2;fx.gain.value=sound.effects**2}
export function startAudio(){if(A){A.resume();return}try{A=new(window.AudioContext||webkitAudioContext)();out=A.createGain();out.connect(A.destination);mus=A.createGain();mus.connect(out);fx=A.createGain();fx.connect(out);mix();next=A.currentTime+.1;setInterval(music,60)}catch{}}
function note(f:number,t:number,d:number,type:OscillatorType,v:number,to?:number,dst=fx){const o=A!.createOscillator(),g=A!.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+.02)}
const hz=(n:number)=>293.66*2**(n/12),TUNE=[12,,9,7,,5, 7,,9,7,,, 5,,2,5,,7, 9,,,,,, 12,,14,12,,9, 7,,5,9,,7, 5,,2,0,,2, 5,,,,,,];
function music(){if(!A||A.state!=='running')return;if(next<A.currentTime)next=A.currentTime+.05;const{step=.165,root=293.66,notes=TUNE as(number|undefined)[]}=game.level.data.music??{};while(next<A.currentTime+.2){if(game.mode==='play'||game.mode==='win'||A.currentTime<hear){const b=beat%6,n=notes[beat%48],hz=(k:number)=>root*2**(k/12);
  if(b===0||b===4)note(130,next,.22,'sine',.5,62,mus);if(b===2||b===3||b===5)note(410,next,.09,'triangle',b===3?.22:.13,300,mus);
  if(n!==undefined&&Math.floor(beat/48)%4!==3)note(hz(n),next,.42,'triangle',.17,0,mus);if(b===0)note(hz(0)/2,next,.9,'sine',.1,0,mus);beat++}next+=step*(fighting(game.boss)?.84:1)}}
export type Sound='jump'|'gold'|'hurt'|'stomp'|'roar'|'slam'|'hook'|'honk'|'gust'|'bark'|'bounce'|'splash'|'camp'|'leap'|'crack'|'rumble'|'dash'|'win';
export function sfx(k:Sound){if(!A||A.state!=='running')return;const t=A.currentTime;({jump:()=>note(300,t,.14,'triangle',.2,560),gold:()=>{note(hz(12),t,.08,'sine',.2);note(hz(19),t+.06,.16,'sine',.2)},hurt:()=>note(260,t,.3,'sawtooth',.16,80),stomp:()=>note(200,t,.14,'square',.13,70),roar:()=>{note(170,t,.7,'sawtooth',.2,70);note(240,t+.05,.5,'square',.08,90)},slam:()=>note(120,t,.3,'sine',.5,36),hook:()=>note(700,t,.1,'triangle',.2,1100),honk:()=>{note(415,t,.12,'square',.07);note(415,t+.17,.2,'square',.07)},gust:()=>{note(190,t,1.1,'sine',.16,420);note(285,t+.15,.9,'triangle',.05,610)},bark:()=>{note(230,t,.09,'sawtooth',.13,120);note(250,t+.16,.11,'sawtooth',.15,110)},bounce:()=>note(180,t,.24,'triangle',.3,620),splash:()=>note(500,t,.35,'triangle',.2,60),camp:()=>[0,4,7].forEach((n,i)=>note(hz(n+12),t+i*.08,.22,'sine',.2)),leap:()=>note(420,t,.16,'triangle',.2,840),crack:()=>note(1500,t,.09,'square',.06,500),rumble:()=>{note(70,t,1.2,'sawtooth',.16,38);note(48,t,1.4,'sine',.4,30)},dash:()=>{note(150,t,.26,'sawtooth',.13,330);note(90,t,.2,'sine',.3,50)},win:()=>[0,5,9,12,17].forEach((n,i)=>note(hz(n),t+i*.13,.5,'triangle',.25))})[k]()}
export function toggleSound(){sound.on=!sound.on;mix();write(KEY,sound)}
export function hush(quiet:boolean){if(A)quiet?A.suspend():A.resume()}          // while an ad plays
export function setVolume(k:'music'|'effects',v:number){sound[k]=v;sound.on=true;startAudio();mix();write(KEY,sound);if(k==='music'&&A)hear=A.currentTime+1.5}
