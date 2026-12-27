// ----- Four heroes whose attack is the way the finger moves: draw a loop, swing a weight, kick a ball, let go.
// 25 loop, 26 load, 27 ball, 28 nap. Everything here is part of the simulation and only uses its own seeded numbers.
const napMax=()=>180+60*up('slack'),lineTime=()=>230+20*S.lv[25]+60*up('idol'),ropeLen=()=>30+3*S.lv[26]+5*up('mover');
const loopHit=()=>14+6*S.lv[25]+6*S.stage,loadHit=()=>4+2.4*S.lv[26]+2.2*S.stage,ballHit=()=>8+4*S.lv[27]+3*S.stage;
const lineHit=()=>3+2*S.lv[25]+2*S.stage,areaOf=q=>{let a=0;for(let i=0,j=q.length-1;i<q.length;j=i++)a+=(q[j].x+q[i].x)*(q[j].y-q[i].y);return abs(a/2)};
const shiftX=(q,m)=>m?{x:S.w-q.x,y:q.y}:{x:q.x,y:q.y};
// Everything inside a closed line is hit at once; the more there is, the harder.
function hoop(poly,dmg,echo,again){
 // A little outside the line counts too, so a quick loop around yourself is never wasted.
 const edge_=z=>poly.some((b,i)=>nearSegment(z,poly[i?i-1:poly.length-1],b,z.r+21)),list=S.enemies.filter(e=>e.hp>0&&(inside(e,poly)||edge_(e))),k=1+.05*min(16,list.length);
 S.hoops.push({poly,life:22,echo,n:list.length}); // 'Hold still': who is inside also stands still for a moment.
 for(const e of list){if(heavy_(e))e.chill=max(e.chill||0,60);else e.freeze=max(e.freeze||0,echo?25:55);damage(e,dmg*k,echo,25)}
 for(const o of S.orbs)if(!o.by&&inside(o,poly))o.by=S.p;
 if(!echo&&!again){S.hostile=S.hostile.filter(b=>!inside(b,poly));if(list.length)S.inv=max(S.inv,22)}
 if(list.length){sfx('explosion');S.shake=max(S.shake,2+min(4,list.length>>1))}sfx('snap');
 if(ult(25)&&!again){S.queue.push({t:S.tick+60,k:'hoop',poly,d:dmg*.8,echo});shout('u25',TXT.ult[25][1])}else if(!echo&&list.length>3)shout('s25','圈到 '+list.length+' 隻！')
}
function loopStep(p,t,idle,dozy){
 const l=S.line,last=l[l.length-1];
 if(last&&at(last,p)>40)l.length=0;
 if(t%3===0&&(!last||at(last,p)>2.4)){
 const z={x:p.x,y:p.y,t};l.push(z);while(l.length&&l[0].t<t-lineTime())l.shift();
 // Closed as soon as you come back near a spot you passed a good while ago.
 let far=0,j=l.length-1;for(;j>0;j--){far+=at(l[j],l[j-1]);if(far>70)break}
 for(let i=0;i<j;i++)if(at(l[i],z)<13){const poly=l.slice(i).map(origin);if(areaOf(poly)<520)continue;
 if(!idle)hoop(poly,loopHit()*strength(p),false);else S.hoops.push({poly,life:14,echo:false,n:0});S.loops.push({a:l[i].t,b:t});if(S.loops.length>12)S.loops.shift();S.line=[z];break}
 }
 // The line is sticky and stings: whoever runs after you over it falls behind.
 if(t%4===0&&!idle)for(const e of S.enemies)if(e.hp>0&&l.some((z,i)=>i<l.length-4&&at(z,e)<e.r+5)){if(small(e))e.chill=max(e.chill||0,30);if(t>=(e.stung||0)){e.stung=t+20;damage(e,lineHit()*strength(p),false,25)}}
 // Ghosts walk the same way, so they close the same loops again.
 if(dozy)return;const now=beat(t),step_=has('watch')?2:1;
 for(const e of S.echoes)if(e.loops&&t-e.born>4)for(const q of e.loops)if((now-q.b%PERIOD+PERIOD)%PERIOD<step_){const poly=[];for(let k=q.a;k<=q.b;k+=6)poly.push(shiftX(e.path[k%PERIOD],e.mirror));if(poly.length>4)hoop(poly,loopHit()*.7*strength(e),true)}
}
// A weight on a rope. It keeps its speed, and every turn of the one who pulls throws it outward.
function tow(o,a,len,w){
 if(!o||at(o,a)>150)return {x:a.x,y:a.y+10,px:a.x,py:a.y+10,ax:a.x,ay:a.y,avx:0,avy:0,v:0};
 const avx=a.x-o.ax,avy=a.y-o.ay;let vx=(o.x-o.px)*.972-(avx-o.avx)*w,vy=(o.y-o.py)*.972-(avy-o.avy)*w;const v=hypot(vx,vy);if(v>7){vx*=7/v;vy*=7/v}
 o.px=o.x;o.py=o.y;o.x+=vx;o.y+=vy;const d=at(o,a);if(d>len){o.x=a.x+(o.x-a.x)/d*len;o.y=a.y+(o.y-a.y)/d*len}
 const b=S.b;o.x=clamp(o.x,b.l-2,b.r+2);o.y=clamp(o.y,b.t,b.b+2);o.ax=a.x;o.ay=a.y;o.avx=avx;o.avy=avy;o.v=hypot(o.x-o.px,o.y-o.py);return o
}
function ram(o,dmg,echo,key,t){
 const k=clamp(o.v/1.6,.45,2.8);for(const e of S.enemies)if(e.hp>0&&t>=(e[key]||0)&&at(e,o)<e.r+9){e[key]=t+15;if(!echo)sfx('loadHit');damage(e,dmg*k,echo,26);if(small(e)){const w=e.type==='brute'?2:5;e.x+=(o.x-o.px)*w;e.y+=(o.y-o.py)*w;shove(e,o,4)}if(o.v>2.6&&!echo){S.shake=max(S.shake,2)}burst(e.x,e.y,echo?'#7fffea':'#dfe8ff',4,44)}
}
function loadStep(p,t,idle,dozy){
 const len=ropeLen();S.load=tow(S.load,p,len,1.15);if(!idle)ram(S.load,loadHit()*strength(p),false,'sw1',t);
 S.hostile=S.hostile.filter(b=>{if(at(b,S.load)>11)return true;burst(b.x,b.y,'#dfe8ff',4,40);return false});
 if(ult(26)){S.load2=tow(S.load2,S.load,24,.9);if(!idle)ram(S.load2,loadHit()*.8*strength(p),false,'sw2',t)}
 if(!dozy)for(const e of S.echoes){e.load=tow(e.load,e,len*.85,1.15);ram(e.load,loadHit()*.55*strength(e),true,'sw3',t)}
}
// Balls lie around until somebody runs into them. A slow ball rolls back to the hero.
function kick(o,who,t,power=1){
 const own=who===S.p,near=S.enemies.filter(e=>e.hp>0&&at(e,o)<150);let a=null;
 if(own&&hypot(who.vx,who.vy)>.3){a=Math.atan2(who.vy,who.vx);let best=.75;for(const e of near){const d=abs(((Math.atan2(e.y-o.y,e.x-o.x)-a)%TAU+TAU+PI)%TAU-PI);if(d<best){best=d;o.aim=e}}if(best<.75)a=Math.atan2(o.aim.y-o.y,o.aim.x-o.x)}
 else{const q=nearestTo(o,near)||(own?null:S.p);if(!q)return;a=Math.atan2(q.y-o.y,q.x-o.x)}
 const v=(4.7+.12*S.lv[27])*power;o.vx=cos(a)*v;o.vy=sin(a)*v;o.chain=t<o.chainAt?o.chain+1:1;o.chainAt=t+170;o.cool=t+13;o.by=who;o.hits=[];o.fire=ult(27)&&o.chain%3===0;if(o.fire)shout('u27',TXT.ult[27][1]);
 halo(o.x,o.y,own?'#ffd45a':'#7fffea');sfx('kick')
}
function ballStep(p,t,idle,dozy){
 const want=1+(S.lv[27]>2)+up('ball'),b=S.b;while(S.balls.filter(o=>!o.tmp).length<want)S.balls.push({x:p.x+14,y:p.y-12-8*S.balls.length,vx:0,vy:0,cool:0,chain:0,chainAt:0,by:p,hits:[]});
 for(const o of S.balls){
 if(at(o,p)>210){o.x=p.x+12;o.y=p.y;o.vx=o.vy=0}
 if(t>=o.cool){if(at(o,p)<13)kick(o,p,t);else if(!dozy){const e=S.echoes.find(e=>at(e,o)<12&&(o.by!==e||t>o.cool+30));if(e)kick(o,e,t,.92)}}
 let v=hypot(o.vx,o.vy);if(v<.9){const d=at(o,p)||1;if(d>16){o.vx+=(p.x-o.x)/d*.05;o.vy+=(p.y-o.y)/d*.05}v=hypot(o.vx,o.vy);if(v>.85){o.vx*=.85/v;o.vy*=.85/v}}else{o.vx*=.986;o.vy*=.986}
 o.x+=o.vx;o.y+=o.vy;o.roll=(o.roll||0)+v;
 if(o.x<b.l+3||o.x>b.r-3){o.vx*=-1;o.x=clamp(o.x,b.l+3,b.r-3);o.hits=[]}if(o.y<b.t+5||o.y>b.b-3){o.vy*=-1;o.y=clamp(o.y,b.t+5,b.b-3);o.hits=[]}
 if(v>1.3&&!(idle&&o.by===p))for(const e of S.enemies)if(e.hp>0&&!o.hits.includes(e)&&at(e,o)<e.r+6){
 o.hits.push(e);damage(e,ballHit()*(1+.2*min(5,o.chain-1))*strength(o.by===p||S.echoes.includes(o.by)?o.by:p),o.by!==p,27);shove(e,{x:e.x-o.vx,y:e.y-o.vy},9);burst(e.x,e.y,'#fff6de',5,50);
 if(o.fire){sfx('goal');o.fire=false;explode(o,44,16+7*S.stage,false,'#ff8a3c',27);S.shake=max(S.shake,4)}
 if(!small(e)){const d=at(o,e)||1,n={x:(o.x-e.x)/d,y:(o.y-e.y)/d},q=o.vx*n.x+o.vy*n.y;if(q<0){o.vx-=2*q*n.x;o.vy-=2*q*n.y}o.hits=[];o.cool=min(o.cool,t);o.x+=o.vx*2;o.y+=o.vy*2;o.hits=[e]}}
 if(o.tmp)o.tmp--
 }
 S.balls=S.balls.filter(o=>o.tmp===undefined||o.tmp>0)
}
// Let go of the screen and the room slows down to a quarter; the ghosts do not. Moving again is a stretch that pushes everybody away.
function napStep(p){
 if(!S.lv[28])return;const m=napMax();
 if(!p.moving&&S.nap>0&&(S.napping||S.nap>=40)){if(!S.napping){S.napping=true;S.napT=0;sfx('nap')}S.nap--;S.napT++}
 else{if(S.napping)stretch(p);S.napping=false;if(p.moving)S.nap=min(m,S.nap+.8)}
 // Three ticks out of four stand still, marks on the floor and burning fuses included.
 S.slow=S.napping&&S.tick%4!==0;
 if(S.slow){for(const z of S.zones){z.at++;z.hit++}const q=S.place;if(q){q.next++;for(const c of q.cars)c.at++;for(const z of q.tanks)if(z.lit)z.lit++}}
}
function stretch(p){
 const u=min(1,S.napT/120);S.napT=0;if(u<.12)return;const r=32+30*u,d=(10+6*S.lv[28]+5*S.stage)*(.35+.65*u);S.blasts.push({...origin(p),r,col:'#9fd0ff',life:18});
 if(!(S.rule==='seal'))for(const e of S.enemies)if(e.hp>0&&at(e,p)<r+e.r){damage(e,d*strength(p),false,28);shove(e,p,18)}
 if(ult(28)){if(S.hostile.length)shout('u28',TXT.ult[28][1]);S.hostile=[]}S.shake=max(S.shake,3);sfx('stretch')
}
function moves(p,t,idle,dozy){
 if(S.lv[25])loopStep(p,t,idle,dozy);if(S.lv[26])loadStep(p,t,idle,dozy);if(S.lv[27])ballStep(p,t,idle,dozy);
 if(S.hoops.length)S.hoops=S.hoops.filter(h=>--h.life>0)
}
// Furniture and balls share their artwork with the awakened attacks.
const fridgeArt=['.kkkkkkkkk.','kwwwwwwwwdk','kwbbbbbbbdk','kwbyybbkbdk','kwbybbbkkdk','kkkkkkkkkkk','kwwwwwwwbdk','kwbbbbbkbdk','kwbbbbbkkdk','kwbbbbbkkdk','kwbwwbbkbdk','kwbbbbbbbdk','kdddddddddk','.kk.....kk.'],
 washArt=['.kkkkkkkkk.','kwwwwbyygbk','kwddwbbbbdk','kwbkkkkkbdk','kwkkccckkdk','kwkcwccckdk','kwkccddckdk','kwkkbwwkkdk','kwbkkkkkbdk','kdddddddddk','.kk.....kk.'],
 fridgeMap={k:'#181330',w:'#fff7df',b:'#b6daeb',d:'#5c6798',y:'#f89c55',c:'#64bdff',g:'#7dffb0'},washMap=fridgeMap,ghostBox={k:'#153962',w:'#78fff5',b:'#35cfdf',d:'#1a72ac',c:'#50e6ef',y:'#e4ffff',g:'#50e6ef'};
const rope=(a,o,col)=>{
 const n=max(4,round(at(a,o)/2)),sag=clamp(4-(o.v||0),0,4);
 let x=a.x,y=a.y+2;
 for(let i=1;i<=n;i++){const u=i/n,X=a.x+(o.x-a.x)*u,Y=a.y+(o.y-a.y)*u+sin(u*PI)*sag+2;
 pixelLine(g,x-1,y-1,X-1,Y-1,'#24172b',3);pixelLine(g,x,y,X,Y,i%3?col:'#fff6de');x=X;y=Y}
};
function drawBall(o){
 const x=round(o.x),y=round(o.y),v=hypot(o.vx,o.vy),w=(o.roll||0)*.16*(o.vx<0?-1:1);
 oval(g,x,y+5,5,2,'#10132e');
 if(v>1.3)pixelLine(g,x-o.vx*3,y-o.vy*3,x,y,o.fire?'#ffa53c':o.by===S.p?'#ffe48a':'#69ffe4',o.chain>2?3:1);
 if(o.fire){
  glow(g,x,y,15,'#ff982688');
  for(let i=-2;i<=2;i++){let u=1.6-abs(i)*.24+.34*sin(i+S.tick*.7),X=x+i*o.vy*.53,Y=y-i*o.vx*.53;
   pixelLine(g,X,Y,X-o.vx*u*2,Y-o.vy*u*2,'#ff8a30',3);pixelLine(g,X,Y,X-o.vx*u,Y-o.vy*u,'#ffef77',2)}
 }
 oval(g,x,y,6,6,'#161635');oval(g,x,y,5,5,o.fire?'#ffd358':'#a8c6eb');oval(g,x,y-1,5,4,'#fff8dc');
 for(let i=0;i<5;i++){const a=w+i*TAU/5;box(g,x-1+cos(a)*4.4,y-1+sin(a)*4.4,2,2,'#252141')}
 oval(g,x,y,2,2,'#222449');box(g,x-3,y-4,2,1,'#fff')
}
function drawMoves(t){
 if(S.lv[25]){const l=S.line,n=l.length;for(let i=1;i<n;i++){const u=i/n;g.globalAlpha=.25+.75*u;pixelLine(g,l[i-1].x,l[i-1].y+7,l[i].x,l[i].y+7,i%4<2?'#ff8ad0':'#ffd0ec',2)}g.globalAlpha=1;
 // Close enough to close it: show where the line would meet.
 if(n>16){const p=S.p;let far=0,j=n-1;for(;j>0;j--){far+=at(l[j],l[j-1]);if(far>70)break}let q=null,d=30;for(let i=0;i<j;i++){const k=at(l[i],p);if(k<d){d=k;q=l[i]}}if(q)for(let k=0;k<6;k+=2)box(g,p.x+(q.x-p.x)*k/6,p.y+7+(q.y-p.y)*k/6,2,2,'#ffffff')}}
 for(const h of S.hoops){const u=h.life/22,c=h.echo?'#69ffe4':'#ff8ad0';g.beginPath();h.poly.forEach((z,i)=>i?g.lineTo(z.x,z.y+4):g.moveTo(z.x,z.y+4));g.closePath();g.globalAlpha=.36*u;g.fillStyle=u>.84?'#fff':c;g.fill();g.globalAlpha=u;g.lineWidth=2;g.strokeStyle='#fff6f0';g.stroke();const m=h.poly.reduce((a,z)=>({x:a.x+z.x/h.poly.length,y:a.y+z.y/h.poly.length}),{x:0,y:0}),k=1+(1-u)*.5;
 for(const z of [-1,1])for(const j of [-1,1]){
 const X=m.x+z*16*k,Y=m.y+j*12*k;pixelLine(g,X,Y,X-z*6,Y,'#fff',2);pixelLine(g,X,Y,X,Y-j*5,'#fff',2)}
 if(u>.65)spark(g,m.x+8,m.y-7,round(10*u),'#fff');
 g.beginPath();h.poly.forEach((z,i)=>g[i?'lineTo':'moveTo'](m.x+(z.x-m.x)*k,m.y+4+(z.y-m.y)*k));g.closePath();g.strokeStyle=c;g.stroke();g.globalAlpha=1}
 if(S.lv[26]){
 for(const e of S.echoes)if(e.load){g.globalAlpha=.55;rope(e,e.load,'#35cfdf');stamp(g,fridgeArt,ghostBox,e.load.x-5,e.load.y-9);g.globalAlpha=1}
 if(S.load&&!S.dead){rope(S.p,S.load,'#e0b070');if(S.load2&&ult(26)){rope(S.load,S.load2,'#e0b070');oval(g,S.load2.x,S.load2.y+5,7,2,'#0b1026');stamp(g,washArt,washMap,S.load2.x-5,S.load2.y-6)}
 oval(g,S.load.x,S.load.y+6,8,2,'#0b1026');if(S.load.v>2.4)glow(g,S.load.x,S.load.y,18,'#ffffff66');stamp(g,fridgeArt,fridgeMap,S.load.x-5,S.load.y-9)}
 }
 for(const o of S.balls)drawBall(o);
 for(const z of S.blasts)if(z.col==='#9fd0ff'&&z.life>0){
 const u=1-z.life/18;g.globalAlpha=1-u;for(let i=0;i<12;i++){let a=TAU*i/12,r=z.r*u;
 pixelLine(g,z.x+cos(a)*r,z.y+sin(a)*r,z.x+cos(a)*(r+5),z.y+sin(a)*(r+5),'#cefbff',2)}g.globalAlpha=1}
 if(S.napping){const c=S.cam;g.globalAlpha=.2;box(g,round(c.x)+9,round(c.y)+34,174,268,'#2b4bb0');g.globalAlpha=1;for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;g.globalAlpha=1-u;const x=S.p.x+9+u*12+i*2,y=S.p.y-16-u*20,z=2+round(u*3);box(g,x,y,z+2,1,'#cfe4ff');pixelLine(g,x+z,y,x,y+z,'#cfe4ff');box(g,x,y+z,z+2,1,'#cfe4ff')}g.globalAlpha=1}
}
