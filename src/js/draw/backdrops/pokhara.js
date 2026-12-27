// Sky, Machhapuchhre, hills and everything in the distance.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
import { at, range, tile, sun, clouds, glow } from '../nature.js';
import { hills } from '../land.js';
const { sin, abs } = Math;
const DAWN=['#ffe9d6','#9d86b4','#e09a86','#5c4f7c','#e8a79c'];

export function pokhara(){
  const {W,H}=view,{cam}=game;at('pokhara');
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f5fa8');g.addColorStop(.35,'#e58f9a');g.addColorStop(.62,'#ffd08a');g.addColorStop(1,'#ffe6b4');
  const hz=H*.66-clamp((cam.y-60)*.06,-30,16), o=cam.x;
  rect(g, 0, 0, W, hz + 60);   // the hills cover the rest
  if(!game.level.data.look.rain)sun(x,W*.82,hz-120,31,'#fff6d8','#ffe2a0');
  tile(x,range('annapurna',{peaks:[[90,150,210],[270,118,150],[420,168,190],[610,132,170],[790,176,200],[960,128,160],[1130,160,200]],snow:.3,seed:4},DAWN),o*.022,hz+34,W);
  const m=range('fishtail',{w:560,h:310,res:1.5,peaks:[[262,292,230],[292,276,120],[110,110,150],[450,120,150]],snow:.26,seed:11,rough:7,haze:.8},DAWN);   // Machhapuchhre, the fishtail
  x.drawImage(m,Math.min(W*.42,330)-262-o*.034,hz+40-310,560,310);
  clouds(x,game.clock,o,hz-20,W,'#fff0dc','#d58fa0');
  const FIELDS=['#5d7a4c','#a59a58','#d8c27c'];
  tile(x,hills('pok1',{h:122,haze:'#d0a0a6',rows:[{y:44,s:26,n:4,k:2,size:5,fog:.6,foot:.3,pal:['#3f4a6e','#6a6d92','#c49a9c']},{y:84,s:22,n:5,k:5,size:5.5,fog:.44,foot:.4,pal:['#3a4a68','#66708c','#c09c94'],alt:['#6a7080','#a09484','#d2b494'],patch:.42}]}),o*.1,hz+86,W);
  if(!game.level.data.look.rain)glow(x,W*.82,hz+16,280,84,.45);
  tile(x,hills('pok2',{h:102,haze:'#b0949e',rows:[{y:52,s:26,n:4,k:7,size:6.5,fog:.34,foot:.34,pal:['#2c4a55','#50756a','#b8a67e'],alt:FIELDS,patch:.5}]}),o*.18,hz+94,W);
  tile(x,hills('pok3',{h:190,haze:'#8c908c',deep:true,rows:[{y:54,s:22,n:3,k:9,size:9.5,fog:.22,foot:.3,gap:80,pal:['#1f4a3c','#3f7a4a','#a4b45c'],alt:['#4c7a40','#94a850','#d2c268'],patch:.5},{y:118,s:16,n:4,k:4,size:12,fog:.13,foot:.16,pal:['#1a4236','#357044','#90a850']}]},village),o*.32,hz+196,W);
  if(!game.level.data.look.rain)flyers(o,hz);
}
export function village(g,top,w){                 // brick and whitewashed farmhouses among the trees, painted onto the nearest hills
  for(let i=0;i<9;i++){const s=40+i*(w-80)/9+rnd(i)*60,k=.62+rnd(i+2)*.24,h=top(s+12,0)+20+rnd(i+4)*26;g.save();g.translate(s,h);g.scale(k,k);
    ell('#1a2c2c55',14,3,24,4);rect('#7d3a2a',0,-8,26,10);rect('#b5583c',9,-8,17,10);rect('#b8a68c',0,-19,26,11);rect('#eedcc0',9,-19,17,11);rect('#4a2a2255',0,-19,26,2.4);poly('#3a2e40',-5,-18,7,-29,22,-29,32,-18);poly('#6d5a68',9,-18,17,-29,22,-29,32,-18);line('#c8a89a',1,7,-29,22,-29);for(const q of[4,13,20])rect('#4a2a22',q,-16,3,5);rect('#4a2a22',12,-6,4,8);
    for(const[q,r]of[[-9,8],[-15,6],[36,9]]){ell('#1f4a38',q,-6,r,r*.95);ell('#4f8448',q+r*.2,-6-r*.3,r*.7,r*.6)}g.restore()}
}
// Paragliders over Sarangkot, and birds.
export function flyers(o,hz,gliders=1){
  const {W}=view,t=game.clock,wrap=(v,m)=>((v%m)+m)%m;
  [['#e8344c','#ffd766'],['#2f6fc4','#fff3dc']].slice(gliders?0:2).forEach(([a,b],i)=>{
    const px=wrap(W*(.2+i*.6)+t*(9+i*4)-o*.1,W+240)-120,py=hz-185+i*58+sin(t*.5+i*2)*14,r=sin(t*.6+i)*.12;
    x.save();x.translate(px,py);x.rotate(r);x.scale(1-i*.25,1-i*.25);
    x.fillStyle=a;x.beginPath();x.moveTo(-26,2);x.quadraticCurveTo(0,-24,26,2);x.quadraticCurveTo(0,-9,-26,2);x.fill();x.fillStyle=b;x.beginPath();x.moveTo(-9,-6);x.quadraticCurveTo(0,-17,9,-6);x.quadraticCurveTo(0,-6,-9,-6);x.fill();
    line('#3a103088',.8,-24,2,0,26,24,2);line('#3a103088',.8,-9,-5,0,26,9,-5);ell('#3a2348',0,26,2.6);line('#3a2348',3.4,0,29,4,33);x.restore()});
  for(let i=0;i<5;i++){const px=wrap(t*26+i*23-o*.14,W+500)-60,py=hz-130+abs(i-2)*9+sin(t+i)*4,w=sin(t*7+i)*4;line('#3a2348',1.8,px-7,py-w,px,py,px+7,py-w)}
}
