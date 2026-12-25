// Sky, Machhapuchhre, hills and everything in the distance.
import { clamp } from '../../config.js';
import { game } from '../../state.js';
import { x, view, poly, rect, ell, line, rnd } from '../canvas.js';
const { sin, abs } = Math;

export function peak(cx,base,w,h,lean=0){ // snow peak: lit east face, shaded west face, ridges
  const t=base-h,ax=cx+lean;
  poly('#7d6a9c',cx-w,base,cx-w*.45,base-h*.42,cx-w*.3,base-h*.5,ax,t,cx+w*.1,base);
  poly('#ffd9bd',ax,t,cx+w*.24,base-h*.6,cx+w*.4,base-h*.46,cx+w,base,cx+w*.1,base,cx+w*.02,base-h*.45);
  poly('#f2a58f',cx+w*.02,base-h*.45,cx+w*.2,base-h*.4,cx+w*.3,base-h*.2,cx+w*.5,base,cx+w*.1,base);
  poly('#a48db6',ax,t,cx-w*.12,base-h*.55,cx-w*.2,base-h*.3,cx-w*.02,base-h*.5);
  poly('#fff1e0',ax,t,cx+w*.15,base-h*.72,cx+w*.08,base-h*.62,cx+w*.05,base-h*.7);
}
export function pokhara(){
  const {W,H}=view,{cam}=game;
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f5fa8');g.addColorStop(.35,'#e58f9a');g.addColorStop(.62,'#ffd08a');g.addColorStop(1,'#ffe6b4');rect(g,0,0,W,H);
  const hz=H*.66-clamp((cam.y-60)*.06,-30,16), o=cam.x;
  ell('#fff0c033',W*.82,hz-120,95);ell('#fff0c055',W*.82,hz-120,62);ell('#fff6d8',W*.82,hz-120,34);
  let a=-o*.03;
  for(let i=0;i<9;i++)peak(a+i*210-120,hz+20,190,105+rnd(i)*70,rnd(i+9)*30-15);
  // Machhapuchhre, the fishtail
  const m=a*1.15+Math.min(W*.42,330);peak(m,hz+24,185,262,-6);poly('#ffe9d2',m-6,hz-238,m+5,hz-222,m+13,hz-234,m+30,hz-190,m+4,hz-196);
  for(let i=0;i<7;i++){const cx=((i*260-o*.06+game.clock*3)%1900+1900)%1900-160,cy=hz-60-rnd(i)*90;x.globalAlpha=.55;ell('#fff4e6',cx,cy,70,9);ell('#fff4e6',cx+30,cy-7,40,9);x.globalAlpha=1}
  hill('#8a6f9f',o*.12,hz+4,34,150);hill('#5c6f8d',o*.2,hz+34,30,105);
  hill('#3f7a6a',o*.32,hz+68,26,130,1);
  flyers(o,hz);
}
export function hill(c,o,y,a,l,vill){
  const {W,H}=view;
  const f=v=>y-sin(v/l)*a-sin(v/l*2.3+1)*a*.4;x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W+12;i+=12)x.lineTo(i,f(i+o));x.lineTo(W+12,H);x.fill();
  if(!vill)return;
  for(let k=1;k<4;k++){x.strokeStyle='#6fa06b88';x.lineWidth=3;x.beginPath();for(let i=0;i<=W+12;i+=14)x.lineTo(i,f(i+o)+k*16+sin((i+o)/40)*2);x.stroke()}
  for(let i=Math.floor(o/170);i<(o+W)/170+1;i++){const q=i*170+rnd(i)*80,h=f(q)+4,s=q-o;rect('#b5533a',s,h-6,22,9);rect('#f6e7cd',s,h-15,22,9);poly('#4a3a52',s-4,h-15,s+11,h-25,s+26,h-15)}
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
