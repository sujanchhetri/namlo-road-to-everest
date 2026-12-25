// Ground, buildings, checkpoints, boats, bridge and pickups.
import { T, TAU, MOVE, calm } from '../config.js';
import { game } from '../state.js';
import { bridgeY } from '../world.js';
import { x, view, poly, rect, ell, rr, line, rnd } from './canvas.js';
import { flagpole } from './flag.js';
import { paving } from './city.js';
import { strata } from './mustang.js';
const { sin, abs } = Math;

export function rock(s,top=0){                    // stonework, or rock layers, without the grass
  const {W,H}=view,{cam}=game,L=game.level.data.look,[mortar,...stone]=L.ground,b=Math.min(cam.y+H+4,s.y+s.h);
  if(L.strata)return strata(s);
  rect(mortar,s.x,s.y,s.w,b-s.y);
  for(let yy=s.y+top,r=0;yy<b;yy+=20,r++)for(let xx=s.x-(r%2)*17;xx<s.x+s.w;xx+=34){if(xx>cam.x+W||xx<cam.x-40)continue;const l=Math.max(xx+1,s.x),q=Math.min(xx+32,s.x+s.w);if(q-l>3)rr(stone[Math.floor(rnd(xx*.13+yy)*4)],l,yy,q-l,Math.min(18,b-yy),4)}
}
export function ground(s){
  const {W}=view,{cam}=game,L=game.level.data.look,[dark,light,blade]=L.grass,top=s.y;
  rock(s,16);
  if(L.paved)return paving(s);
  rect(dark,s.x,top,s.w,14);rect(light,s.x,top,s.w,6);
  for(let i=s.x+6;i<s.x+s.w-4;i+=13){if(i<cam.x-20||i>cam.x+W+20)continue;const h=5+rnd(i)*7,near=i-game.p.x-11,w=sin(game.clock*2+i*.03)*2+(abs(near)<26&&abs(game.p.y+38-top)<6?Math.sign(near||1)*(26-abs(near))*.22:0);line(blade,2,i,top+1,i+w,top-h);poly(dark,i-5,top+13,i+7,top+13,i+1,top+19+rnd(i)*5)}
}
export function house(a,b,s=1){x.save();x.translate(a,b);x.scale(s,s);
  for(let i=0;i<4;i++){const q=(game.clock*.25+i/4)%1;x.globalAlpha=.45*(1-q);ell('#fff4e6',74+sin(q*5+a)*6+q*16,-116-q*52,4+q*9);x.globalAlpha=1}rect('#8a4a3a',69,-120,10,16);
  rect('#b9492f',0,-38,96,38);rect('#fbeed6',0,-78,96,40);poly('#46324f',-12,-76,14,-112,82,-112,108,-76);poly('#5d4566',-12,-76,14,-112,20,-112,0,-76);
  rect('#5a2c22',38,-30,20,30);for(const i of[12,66]){rect('#5a2c22',i,-64,18,18);rect('#ffcf6b',i+3,-61,12,12);line('#5a2c22',2,i+9,-62,i+9,-48);rect('#5a2c22',i,-28,16,14)}
  rect('#7a4530',-4,-41,104,5);for(let i=0;i<7;i++)ell(i%2?'#ffb21e':'#e8730c',8+i*13,-33,4);x.restore()}
export function tree(a,b,s=1){x.save();x.translate(a,b);x.scale(s,s);poly('#5b3a35',-9,0,-5,-60,6,-60,10,0);line('#5b3a35',7,0,-46,-24,-76);line('#5b3a35',6,2,-50,26,-80);
  const w=sin(game.clock+a)*2;for(let i=0;i<3;i++){const q=(game.clock*.16+i/3+a*.01)%1;x.globalAlpha=1-q;ell('#8fd05a',-24+i*24+sin(q*9+i)*9,-70+q*68,2.6,1.5,q*8);x.globalAlpha=1}
  ell('#2c6650',-26+w,-84,32,26);ell('#2c6650',28+w,-86,32,26);ell('#397d56',0+w,-104,40,30);ell('#58a35c',-10+w,-114,22,14);ell('#58a35c',26+w,-98,16,9);x.restore()}
const FL=['#2f6fc4','#fdf6e8','#d2303c','#3c9a50','#f6c433'];
export function prayerFlags(a,b,c,d,sag=26){const n=Math.max(5,Math.round((c-a)/17)),f=t=>[a+(c-a)*t,b+(d-b)*t+sin(t*Math.PI)*sag];x.strokeStyle='#5a3a4a';x.lineWidth=1.5;x.beginPath();for(let i=0;i<=n;i++)x.lineTo(...f(i/n));x.stroke();
  for(let i=0;i<n;i++){const[q,w]=f((i+.5)/n),v=calm?0:sin(game.clock*4+i*.8)*3;poly(FL[i%5],q-6,w,q+6,w,q+6+v,w+13,q-6+v,w+13)}}
export function pagoda(a,b){
  rr('#e6d8cc',a-120,b-20,240,20,3);rr('#fdf6ea',a-104,b-36,208,17,3);rr('#e6d8cc',a-86,b-52,172,17,3);
  x.fillStyle='#fffaf0';x.beginPath();x.moveTo(a-66,b-52);x.bezierCurveTo(a-74,b-128,a-34,b-142,a,b-142);x.bezierCurveTo(a+34,b-142,a+74,b-128,a+66,b-52);x.fill();
  x.fillStyle='#d9cbd0';x.beginPath();x.moveTo(a-66,b-52);x.bezierCurveTo(a-74,b-128,a-34,b-142,a-8,b-142);x.bezierCurveTo(a-46,b-126,a-44,b-90,a-36,b-52);x.fill();
  rr('#e2a21f',a-17,b-112,34,42,17);rr('#8c1a34',a-13,b-106,26,36,13);ell('#f8c94a',a,b-92,6,7);rr('#f8c94a',a-8,b-86,16,14,5);
  rect('#e2a21f',a-14,b-156,28,15);for(let i=0;i<7;i++)rr(i%2?'#f8c94a':'#e2a21f',a-13+i*1.5,b-163-i*7,26-i*3,7,2);poly('#f8c94a',a-3,b-210,a+3,b-210,a,b-232)}
export function item(i){const y=i.y+sin(game.clock*3+i.x*.02)*3;
  if(i.k==='gold'){for(let k=0;k<7;k++){const a=k/7*TAU+game.clock*.6;ell('#ffb21e',i.x+Math.cos(a)*6,y+sin(a)*6,4.4)}ell('#f08a12',i.x,y,5.5);ell('#ffd766',i.x-1,y-1,2.2)}
  else if(i.k==='momo'){ell('#fff6d855',i.x,y,21);x.fillStyle='#fff6e6';x.beginPath();x.moveTo(i.x-15,y+7);x.quadraticCurveTo(i.x-13,y-9,i.x,y-13);x.quadraticCurveTo(i.x+13,y-9,i.x+15,y+7);x.quadraticCurveTo(i.x,y+14,i.x-15,y+7);x.fill();for(let k=-2;k<3;k++)line('#d8bf9f',1.6,i.x,y-12,i.x+k*5,y-1)}
  else{ell('#fff6d855',i.x,y,21);poly('#c77a3c',i.x-8,y-7,i.x+8,y-7,i.x+6,y+11,i.x-6,y+11);rect('#e7b27a',i.x-8,y-8,16,4);x.strokeStyle='#ffffffb0';x.lineWidth=1.5;x.strokeRect(i.x-8,y-11,16,22);for(let k=-1;k<2;k+=2)line('#ffffffcc',2,i.x+k*3,y-14,i.x+k*3+sin(game.clock*4)*2,y-19,i.x+k*3,y-24)}}

// Chautari: the stone rest seat under a tree that serves as a checkpoint.
export function campsite(c,i,plant){
  plant(c.x+4,c.y-8,.9);rr('#9a8b88',c.x-42,c.y-13,92,13,3);rr('#c4b4a8',c.x-46,c.y-17,100,7,3);
  const u=game.raised[i];flagpole(c.x+60,c.y,104,34,u*u*(3-2*u),game.clock+i);
}
export function boat(b){
  const t=game.clock,y=b.y+bobAt(b),st=sin(t*2.6+b.a),wx=b.x+12;
  // boatman and paddle
  line('#8a5a38',3,wx+5+st*7,y-24,wx-9-st*9,y+20);poly('#a8702c',wx-13-st*9,y+14,wx-6-st*9,y+13,wx-9-st*11,y+27,wx-15-st*11,y+26);
  rr('#3c7a5c',wx-6,y-24,13,20,5);ell('#c98659',wx+1+st,y-30,6);poly('#e6c98a',wx-10+st,y-32,wx+1+st,y-40,wx+12+st,y-32);line('#3c7a5c',4,wx+2,y-19,wx+5+st*7,y-18);
  poly(b.color,b.x-14,y-3,b.x+b.w+14,y-3,b.x+b.w-4,y+24,b.x+4,y+24);rect('#fff3dc',b.x-10,y+2,b.w+20,4);rr('#8a5a38',b.x-2,y-2,b.w+4,7,2);
  for(let i=0;i<4;i++){const q=(t*.8+i/4)%1,side=b.dir>0?-1:1;x.globalAlpha=.7*(1-q);rect('#fff0d8',(side<0?b.x-10:b.x+b.w-6)+side*q*46,game.level.water-1+i,18-q*8,2);x.globalAlpha=1}
}
export const bobAt=b=>b.rath?0:sin(game.clock*1.9+b.a)*2;
export function ledge(l){for(const o of[8,l.w-8])line('#6b4030',5,l.x+o,l.y+8,l.x+o,l.y+l.legs);rr('#b57a45',l.x,l.y,l.w,12,3);rect('#dca56c',l.x+3,l.y+1,l.w-6,4)}
export function lake(){
  const {W,H}=view,{cam,clock:t}=game,y0=game.level.water;if(cam.y+H<=y0)return;
  const g=x.createLinearGradient(0,y0,0,y0+150);const [c0,c1,c2,w1,w2,glint]=game.level.data.look.water;g.addColorStop(0,c0);g.addColorStop(.25,c1);g.addColorStop(1,c2);
  const wave=(c,dy,a,k,s)=>{x.fillStyle=c;x.beginPath();x.moveTo(cam.x,cam.y+H);for(let i=0;i<=W+10;i+=10){const w=cam.x+i;x.lineTo(w,y0+dy+sin(w/k+t*s)*a)}x.lineTo(cam.x+W+10,cam.y+H);x.fill()};
  wave(g,0,1.6,26,1.6);wave(w1,16,2.4,38,-1.1);wave(w2,38,3,52,.8);
  for(let i=0;i<26;i++){const q=cam.x+((i*97-cam.x*.4+sin(t+i)*14)%(W+80)+W+80)%(W+80)-40;x.globalAlpha=.25+.3*sin(t*2+i*1.7)**2;rect(glint,q,y0+7+(i*13)%90,26-(i%5)*4,2);x.globalAlpha=1}
}
export function rings(){const p=game.p;for(const h of game.level.rings){const near=!p.g&&Math.hypot(h.x-p.x,h.y-p.y)<MOVE.hookReach,sw=p.hook===h?p.vx*.012:sin(game.clock*1.7+h.x)*1.2;line('#5b3a35',3,h.x,h.y-20,h.x+sw,h.y-6);if(near)ell('#fff6d866',h.x+sw,h.y,17+sin(game.clock*8)*2);x.strokeStyle=near?'#fff3dc':'#ffb21e';x.lineWidth=4.5;x.beginPath();x.arc(h.x+sw,h.y,8.5,0,TAU);x.stroke()}}
export function bridge(b){
  const y=i=>bridgeY(b,i),n=b.planks;
  if(!b.snow)for(const o of[-34,0]){x.strokeStyle='#5b3a35';x.lineWidth=3;x.beginPath();for(let i=0;i<=n*2;i++)x.lineTo((b.x+i/2)*T,y(i/2)+o);x.stroke()}
  if(!b.snow)for(let i=0;i<=n;i++)line('#5b3a35',2,(b.x+i)*T,y(i)-34,(b.x+i)*T,y(i));
  for(const q of game.level.planks){if(q.x<b.x*T||q.x>=(b.x+n)*T)continue;const w=q.t>=0&&q.t<.55?sin(game.clock*60)*1.5:0;x.save();x.translate(q.x+20+w,q.y+q.dy+4);x.rotate(q.dy*.006);if(b.snow){rr('#8fc6e2',-20,2,40,15,5);rr('#fff',-21,-6,42,15,6)}else{rr('#b57a45',-18,-4,36,9,2);rect('#d9a066',-16,-4,32,3)}x.restore()}
}
