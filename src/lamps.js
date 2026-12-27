// The big map, floor 2 or 3 (S.plan.big), "ghosts mind the lamps". Two by two screens; the camera follows the hero.
// A touched lamp burns six seconds. Ghosts replay every five, so a ghost that passes a lamp keeps it lit.
// Round 1: three lamps lit together drop a chest (one free upgrade). Round 2: five lamps weaken the boss.
// When the boss arrives, the doors shut around the current view and every coordinate moves back to one screen.
let LAMPS=true; // false = the big floor is one plain screen, without lamps
const LAMP_LIFE=360,LAMP_LONG=660,LAMP_R=15;
const roomBounds=(u=0)=>({l:left+37*u,r:S.w-13-37*u,t:topY+58*u,b:S.h-41-58*u});
const inView=(q,pad=0)=>q.x>S.cam.x-pad&&q.x<S.cam.x+192+pad&&q.y>S.cam.y+24-pad&&q.y<S.cam.y+312+pad;
// Runs with few or trailing ghosts cannot leave one at each lamp, so their lamps burn longer.
const lampLife=()=>S.style==='snake'||S.style==='guard'||S.lv[9]?LAMP_LONG:LAMP_LIFE;
const tiles=draw=>{for(let y=0;y<S.h-48;y+=288)for(let x=0;x<S.w;x+=192){g.save();g.translate(x,y);draw();g.restore()}};
const wallFires=()=>S.big?[118,213,406,501].flatMap(y=>[6,S.w-7].map(x=>({x,y}))):[118,213].flatMap(y=>[6,185].map(x=>({x,y})));
let bigWorld=null;
function floorNow(){if(S.rule&&!onRoof())return ground(S.rule,S.big?384:192,S.big?624:336);if(!S.big)return world.canvas;if(!bigWorld){bigWorld=cache(384,624);floorArt(bigWorld,384,624)}return bigWorld.canvas}

function lampStart(){
 S.big=LAMPS&&S.stage===S.plan.big;S.w=S.big?384:192;S.h=S.big?624:336;S.cam=S.big?{x:96,y:144}:{x:0,y:0};S.lamps=[];S.lampAt=0;S.round=0;S.shut=0;S.chest=null;S.weak=false;
 if(!S.big)return;
 S.p.x+=S.cam.x;S.p.y+=S.cam.y;S.lampR=seed(mix(S.seed,21));S.lampAt=170
}
// Paths recorded on a one screen stage, placed in the middle of the big one.
const centred=path=>S.big?path.map(z=>({...z,x:z.x+96,y:z.y+144})):path;
function lampRound(){
 // Corners are far enough apart that one hero alone cannot keep them all lit: ghosts have to help.
 const R=S.lampR,skip=floor(R()*4),spots=[0,1,2,3].map(i=>{const x=54+R()*30,y=104+R()*38;return [i%3?S.w-x:x,i>1?S.h-y:y]});S.round++;S.lampAt=0;
 if(S.round===1)spots.splice(skip,1);else spots.push([162+R()*60,282+R()*60]);
 S.lamps=spots.map(([x,y])=>({x:round(x),y:round(y),until:0}));
 for(const l of S.lamps){halo(l.x,l.y,'#ffd45a');burst(l.x,l.y,'#ffd45a',10,40)}
 message(S.round===1?'燈只亮 '+(lampLife()/60)+' 秒，3 盞要同時亮':'同時點亮 5 盞，拿寶物',3);chirp(300,900,.25,.035,'triangle')
}
function lampStep(t){
 if(!S.big)return;
 // The camera belongs to the simulation: enemies arrive at the edge of the view.
 const p=S.p,c=S.cam;c.x=clamp(clamp(c.x,p.x-106,p.x-86),0,S.w-192);c.y=clamp(clamp(c.y,p.y-186,p.y-150),0,S.h-336);
 if(S.lampAt&&t>=S.lampAt)lampRound();
 let lit=0;
 for(const l of S.lamps){
 if(l.done)continue;
 const me=at(l,p)<LAMP_R,gh=!me&&S.echoes.some(e=>at(l,e)<LAMP_R);
 if(me||gh){if(l.until<=t){halo(l.x,l.y-6,me?'#ffd45a':'#7fffea');burst(l.x,l.y-8,me?'#ffd45a':'#7fffea',14,46);const n=S.lamps.filter(q=>q.until>t).length;sfx('light',n);pullXP(l,120);if(me)buzz(12)}l.until=t+(l.life=lampLife());l.ghost=gh}
 else if(l.until===t)sfx('dim');
 if(l.until>t)lit++
 }
 if(S.lamps.length&&lit===S.lamps.length&&!S.lamps[0].done){
 for(const l of S.lamps){l.done=true;blast({x:l.x,y:l.y},40,'#ffd45a');burst(l.x,l.y-8,'#ffe48a',26,80)}
 pullXP(p,999);S.score+=1000*S.round;buzz([25,40,45]);S.shake=max(S.shake,5);sfx('lit');
 if(S.round===1){const q=nearestTo(p,S.lamps),d=at(q,p)||1,b=S.b;S.chest={x:clamp(q.x+(q.x-p.x)/d*34,b.l+12,b.r-12),y:clamp(q.y+(q.y-p.y)/d*34+(d<2?34:0),b.t+16,b.b-12),at:t};if(at(S.chest,p)<30)S.chest.y+=S.chest.y<S.h/2?40:-40;S.lampAt=t+150;message('燈全亮了！寶箱出現',2)}
 else{check('lamp');S.seal={x:S.w/2,y:S.h/2,n:0};message('站上中央印記，提早開打',3);S.prize.push('relic')}
 }
 if(t%20===0)S.enemies=S.enemies.filter(e=>{
 if(e.type==='boss'||e.type==='foe'||inView(e,40))return true;
 // Left behind: come back in from the side the hero is heading to.
 let x=clamp(2*p.x-e.x,c.x+16,c.x+176),y=clamp(2*p.y-e.y,c.y+48,c.y+288);if(hypot(x-p.x,y-p.y)<56){x=clamp(e.x,c.x+16,c.x+176);y=clamp(e.y,c.y+48,c.y+288)}
 summon(e.type,x,y);return false})
}
// Both rounds done early: standing on the seal in the middle calls the boss at once, for extra points.
function sealStep(t){
 const q=S.seal;if(!q||t>=S.callT)return;
 if(at(q,S.p)<16){if(++q.n%10===0)chirp(300+q.n*9,500+q.n*9,.08,.025,'triangle');if(q.n>=45){S.score+=1500+20*(S.callT-t);S.callT=t+1;S.seal=null;check('seal');message('提早開打，加分！',1.6)}}else q.n=max(0,q.n-2)
}
function chestStep(t){
 sealStep(t);
 const q=S.chest;if(q){q.x=clamp(q.x,S.b.l+8,S.b.r-8);q.y=clamp(q.y,S.b.t+12,S.b.b-8)}if(!q||t-q.at<30||at(q,S.p)>15)return;
 S.chest=null;S.free++;S.score+=500;check('chest');halo(q.x,q.y,'#ffd45a');burst(q.x,q.y,'#ffd45a',40,110);sfx('treasure');buzz(30)
}
// A route walked anywhere on the map, moved into one screen in one piece (and shrunk if it is longer than the room), never flattened on a wall.
function refit(a,cx,cy){
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const z of a){x0=min(x0,z.x);x1=max(x1,z.x);y0=min(y0,z.y);y1=max(y1,z.y)}
 const L=left+5,R=right-5,T=topY+8,B=bottom-5,k=min(1,(R-L)/(x1-x0||1),(B-T)/(y1-y0||1)),w=(x1-x0)*k/2,h=(y1-y0)*k/2,
 mx=(x0+x1)/2,my=(y0+y1)/2,X=clamp(mx-cx,L+w,R-w),Y=clamp(my-cy,T+h,B-h);
 return a.map(z=>({...z,x:X+(z.x-mx)*k,y:Y+(z.y-my)*k}))
}
// Doors shut: keep what is on screen, move everything back into one-screen coordinates.
function closeRoom(){
 if(!S.big)return;
 const cx=round(S.cam.x),cy=round(S.cam.y),seen=new Set(),fit=z=>{if(!z||seen.has(z))return;seen.add(z);z.x=clamp(z.x-cx,left+3,right-3);z.y=clamp(z.y-cy,topY+6,bottom-3)},path=a=>{if(Array.isArray(a))a.forEach(fit)};
 S.enemies=S.enemies.filter(e=>e.type==='foe'||inView(e,30));S.summons=S.summons.filter(e=>inView(e,10));S.hostile=S.hostile.filter(e=>inView(e));S.shots=S.shots.filter(e=>inView(e));
 S.last=S.last.map(a=>a.big?refit(a,cx,cy):a);S.back=S.back.map(a=>refit(a,cx,cy));for(const q of S.queue)if(q.path)q.path=refit(q.path,cx,cy);
 for(const e of [...S.echoes,...S.enemies]){if(e.path&&!e.rel){e.path=refit(e.path,cx,cy);Object.assign(e,e.path[(S.echoes.includes(e)?beat(S.tick):S.tick%PERIOD)%e.path.length]);if(e.mirror){e.x=192-e.x;e.dir=!e.dir}seen.add(e)}else fit(e)}
 path(S.hist);path(S.trail);for(const a of S.arcs)path(a.path);
 for(const k of ['summons','hearts','clouds','slashes','blasts','shots','hostile','particles','halos','pops','traps','bags','cats','past'])S[k].forEach(fit);
 // Experience from the rest of the map comes along instead of piling up on the walls.
 for(const o of S.orbs)if(inView(o))fit(o);else{S.xp+=o.v;o.life=0}S.orbs=S.orbs.filter(o=>o.life>0);
 for(const b of S.bags)if(b.point)fit(b.to);
 S.balls.forEach(fit);S.line=[];S.hoops=[];S.load=S.load2=null;for(const e of S.echoes)e.load=null;S.queue=S.queue.filter(q=>q.k!=='hoop');
 [S.p,S.decoy,S.sweep,S.chest].forEach(fit);
 S.big=false;S.w=192;S.h=336;S.cam={x:0,y:0};S.lamps=[];S.lampAt=0;S.seal=null;S.b=roomBounds();
 S.shake=10;S.shut=S.tick;sfx('gate');buzz([30,30,30])
}
const chestArt=['.kkkkkkkkkk.','kyyyyyyyyyyk','kyoooooooyyk','kooooooooook','kkkkkwwkkkkk','kddddwwddddk','kdoodkkdoodk','kddddddddddk','kkkkkkkkkkkk'],chestMap={k:'#2a1022',y:'#ffe48a',o:'#e09a3c',d:'#8a4a2c',w:'#fff6c4'};
// Placeholder art, on the list for Codex: lamp post, flames, chest, edge arrows.
function drawLamps(){
 const t=S.tick;
 for(const l of S.lamps){
 const x=l.x,y=l.y,on=l.done||l.until>t,left_=l.done?1:clamp((l.until-t)/(l.life||LAMP_LIFE),0,1),low=!calm.matches&&!l.done&&on&&left_<.25&&t%14<7;
 oval(g,x,y+8,11,4,'#0b102688');ring(g,x,y+6,LAMP_R,on?(l.ghost&&!l.done?'#2f8f93':'#a8802f'):'#4a5880');
 box(g,x-5,y+5,11,4,'#0d1330');box(g,x-4,y+5,9,3,'#56648f');box(g,x-2,y-3,5,8,'#0d1330');box(g,x-1,y-3,3,8,'#7686b3');box(g,x-6,y-7,13,5,'#0d1330');box(g,x-5,y-6,11,3,on?'#ffcf70':'#56648f');
 if(on&&!low){const col=l.ghost&&!l.done?['#14cedc','#69ffe4','#20fce96a']:['#ff9e35','#ffe48a','#ffc55470'];glow(g,x,y-10,30,col[2]);for(let i=-4;i<=4;i++){const u=round((5-abs(i))*(1.9+.58*sin(t*.13+1.5*i)));box(g,x+i,y-7-u,1,u+1,col[0]);box(g,x+i,y-7-u*.6,1,u*.6+1,col[1]);if(abs(i)<3)box(g,x+i,y-7-u*.3,1,u*.3+1,'#fffbe8')}}
 else if(!on)box(g,x-1,y-9+round(sin(t*.08)),2,2,t%50<25?'#8fa2d6':'#5d6d9c');
 const trim=l.done?'#fff3b2':on?(l.ghost?'#69ffe4':'#ffd45a'):'#7787ae';
 for(let d of [-1,1]){pixelLine(g,x+d*6,y-7,x+d*4,y-13,trim);box(g,x+d*5,y+5,2,3,trim)}
 if(l.done){rawStamp(g,crown,crownMap,x-4,y-22);ring(g,x,y-10,9,'#ffeeaa')}
 else if(l.ghost&&on)spark(g,x,y-18,3,'#94fff2');
 if(on&&!l.done){box(g,x-9,y+14,19,3,'#0b1026');box(g,x-8,y+15,17*left_,1,l.ghost?'#69ffe4':'#ffd45a')}
 }
 if(S.seal){const z=S.seal,u=z.n/45;for(let i=0;i<3;i++)ring(g,z.x,z.y,16-i*5,i?'#b8863c':'#ffd45a');glow(g,z.x,z.y,24,'#ffd45a66');for(let i=0;i<12;i++){let a=i*TAU/12+t*.02;spark(g,z.x+18*cos(a),z.y+18*sin(a),2,i<u*12?'#fff7c7':'#c48349')}stamp(g,skull,{k:'#ffd45a',w:'#fff6c4'},z.x-3,z.y-4);if(u)box(g,z.x-14,z.y+20,28*u,3,'#ffd45a')}
 const q=S.chest;if(q){const h=min(1,(t-q.at)/16),y=q.y-round(sin(h*PI)*14);glow(g,q.x,q.y,26,'#ffd45a88');oval(g,q.x,q.y+6,7,2,'#0b1026');stamp(g,chestArt,chestMap,q.x-6,y-4);box(g,q.x-2,y,4,3,'#fff3a8');if(at(q,S.p)<36){box(g,q.x-5,y-5,10,4,'#331832');box(g,q.x-5,y-7,10,2,'#ffb643');spark(g,q.x,y-6,4,'#fff6c2')}if(t%40<20)spark(g,q.x+6,y-6,2,'#fff6c4')}
}
// Screen space: lamp count under the top bar, arrows for whatever is off screen.
function lampHud(){
 if(S.shut&&S.tick-S.shut<26){const u=(1-(S.tick-S.shut)/26)**2;for(const [x,y,w,h] of [[9,24,174*1,90*u],[9,312-90*u,174,90*u],[0,24,60*u,288],[192-60*u,24,60*u,288]]){box(g,x,y,w,h,'#070b1cd9');box(g,x,y,w,2,'#665377');box(g,x,y,2,h,'#665377')}}
 if(!S.big)return;const t=S.tick,n=S.lamps.length;
 if(n&&!S.lamps[0].done){const w=n*13+7;box(g,96-w/2,26,w,15,'#0b1026d9');S.lamps.forEach((l,i)=>{const x=96-w/2+9+i*13,on=l.until>t;oval(g,x,35,3,3,on?(l.ghost?'#14cedc':'#ff9e35'):'#39456e');if(on){box(g,x-1,30,3,4,l.ghost?'#69ffe4':'#ffe48a');box(g,x,34,1,2,'#fffbe8')}})}
 const arrow=(q,col,big)=>{
 const x=q.x-round(S.cam.x),y=q.y-round(S.cam.y);if(x>4&&x<188&&y>28&&y<308)return;
 const a=Math.atan2(y-168,x-96),k=min(82/max(.001,abs(cos(a))),124/max(.001,abs(sin(a)))),X=96+cos(a)*k,Y=168+sin(a)*k;
 if(big>1)spark(g,X,Y,5,'#fff5ba');if(!big){oval(g,X,Y,2,2,'#0b1026');box(g,X-1,Y-1,2,2,col);return}
 const o=big>1?round(sin(t*.15)*2):0,dot=(u,v,c)=>box(g,X+cos(a)*(u+o)-sin(a)*v,Y+sin(a)*(u+o)+cos(a)*v,1,1,c);
 // A slim dart with a notched tail, so the direction reads at a glance.
 for(const [c,z] of [['#0b1026',1.6],[col,0]])for(let u=-6-z;u<=6+z;u+=.5){const w=(6-u)*.36+z,cut=u<-3?(-3-u)*1.2-z:0;for(let v=0;v<=w;v+=.5)if(v>=cut){dot(u,v,c);dot(u,-v,c)}}
 };
 for(const e of S.echoes)arrow(e,'#69ffe4',0);
 for(const l of S.lamps)if(!l.done)arrow(l,l.until>t?(l.ghost?'#2f9ea6':'#a8802f'):'#ffd45a',l.until>t?1:2);
 if(S.seal)arrow(S.seal,'#ffd45a',2);if(S.chest)arrow(S.chest,'#ffffff',2)
}
function gardens(){
 for(let i=0;i<4;i++){
  let x=i%2*192+96,y=floor(i/2)*312+155,c=['#85eeba','#ff91be','#fbcd71','#8ed5ff'][i];
  g.save();g.globalAlpha=.24;ring(g,x,y,60,c);ring(g,x,y,64,c);
  for(let j=0;j<8;j++){
   const a=j*PI/4,b=x+50*cos(a),d=y+50*sin(a);
   if(i===0){for(let u=-1;u<=1;u++)pixelLine(g,b,d,b+u*5,d-8,c,2)}
   if(i===1){for(let l=0;l<5;l++)oval(g,b+4*cos(l*TAU/5),d+4*sin(l*TAU/5),2,2,c)}
   if(i===2){for(let l=0;l<3;l++)pixelLine(g,b-6,d+l*3,b+6,d+l*3,c)}
   if(i===3)spark(g,b,d,6,c)
  }g.restore()
 }
}
