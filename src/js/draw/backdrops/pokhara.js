// Sky, Machhapuchhre, hills and everything in the distance.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
import { range, woods, tile, sun, clouds } from '../nature.js';
const { sin, abs, floor } = Math;
const DAWN=['#ffe9d6','#9d86b4','#e09a86','#5c4f7c','#e8a79c'];

export function pokhara(){
  const {W,H}=view,{cam}=game;
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f5fa8');g.addColorStop(.35,'#e58f9a');g.addColorStop(.62,'#ffd08a');g.addColorStop(1,'#ffe6b4');rect(g,0,0,W,H);
  const hz=H*.66-clamp((cam.y-60)*.06,-30,16), o=cam.x;
  if(!game.level.data.look.rain)sun(x,W*.82,hz-120,31,'#fff6d8','#ffe2a0');
  tile(x,range('annapurna',{peaks:[[90,150,210],[270,118,150],[420,168,190],[610,132,170],[790,176,200],[960,128,160],[1130,160,200]],snow:.3,seed:4},DAWN),o*.022,hz+34,W);
  const m=range('fishtail',{w:560,h:310,res:1.5,peaks:[[262,292,230],[292,276,120],[110,110,150],[450,120,150]],snow:.26,seed:11,rough:7,haze:.8},DAWN);   // Machhapuchhre, the fishtail
  x.drawImage(m,Math.min(W*.42,330)-262-o*.034,hz+40-310,560,310);
  clouds(x,game.clock,o,hz-20,W,'#fff0dc','#d58fa0');
  tile(x,woods('pok1',{seed:2,size:5,swell:38,haze:.72},['#3f4a6e','#6a6d92','#b48fa0','#c79aa8']),o*.1,hz+116,W);tile(x,woods('pok2',{seed:5,size:7,swell:32,haze:.5},['#2c4a55','#4c7468','#a59a78','#9a8c98']),o*.18,hz+146,W);
  tile(x,woods('pok3',{seed:9,size:10,swell:26,h:190,haze:.22},['#1f4a3c','#3f7a4a','#a4b45c','#7f8f86']),o*.32,hz+196,W);village(o*.32,hz+70);
  if(!game.level.data.look.rain)flyers(o,hz);
}
export function village(o,y){                      // brick and whitewashed farmhouses among the trees
  const {W}=view;
  for(let i=floor(o/210);i<(o+W)/210+1;i++){const s=i*210+rnd(i)*90-o,h=y+rnd(i+4)*22,k=.8+rnd(i+2)*.4;x.save();x.translate(s,h);x.scale(k,k);
    rect('#7d3a2a',0,-8,26,10);rect('#b5583c',9,-8,17,10);rect('#cbb89a',0,-19,26,11);rect('#f3e2c4',9,-19,17,11);poly('#3a2e40',-5,-18,7,-29,22,-29,32,-18);poly('#5d4c60',9,-18,17,-29,22,-29,32,-18);for(const q of[4,13,20])rect('#4a2a22',q,-16,3,5);x.restore()}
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
