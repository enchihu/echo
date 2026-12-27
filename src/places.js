// ----- Places: rules that belong to a spot on the floor. One per floor at most, one screen only.
// sushi: a belt around the room carries everything. lobby: pillars stop bullets. door: walk out on one side, in on the other.
// gas: bottles blow up when touched or shot. park: a red stripe, then a car. All of them treat monsters the same way as the hero.
const PLACES=['sushi','lobby','door','gas','park'],BELT={x:36,y:78,w:120,h:180,d:26,v:.4};
function placeStart(k){
 if(!PLACES.includes(k)){S.place=null;return}
 const R=seed(mix(S.seed,51,S.stage,S.over?S.tick:0)),q=S.place={k,R,next:S.tick+80,pillars:[],tanks:[],cars:[]};
 if(k==='lobby')for(const [x,y] of [[56,106],[136,106],[56,232],[136,232]])q.pillars.push({x:round(x+(R()-.5)*18),y:round(y+(R()-.5)*26),r:11});
 if(k==='gas')for(const [x,y] of [[50,100],[142,130],[60,236],[134,248]])q.tanks.push({x:round(x+(R()-.5)*24),y:round(y+(R()-.5)*24),lit:0})
}
// Which way the belt runs under a spot, or null. Clockwise.
function beltAt(z){
 const q=BELT,x=z.x-q.x,y=z.y-q.y;if(x<0||y<0||x>q.w||y>q.h||x>q.d&&x<q.w-q.d&&y>q.d&&y<q.h-q.d)return null;
 if(y<=q.d&&x<q.w-q.d)return [q.v,0];if(x>=q.w-q.d&&y<q.h-q.d)return [0,q.v];if(y>=q.h-q.d&&x>q.d)return [-q.v,0];return [0,-q.v]
}
function outOf(z,r){for(const c of S.place.pillars){const d=at(z,c)||1,m=c.r+r-d;if(m>0){z.x+=(z.x-c.x)/d*m;z.y+=(z.y-c.y)/d*m}}}
// The hero, right after he moved and before his step is written down, so ghosts repeat what really happened.
function placeMove(p){
 const q=S.place,b=S.b;if(!q)return;
 if(q.k==='sushi'){const v=beltAt(p);if(v){p.x+=v[0];p.y+=v[1]}}
 else if(q.k==='lobby')outOf(p,5);
 else if(q.k==='door'){
 const mx=(b.l+b.r)/2,my=(b.t+b.b)/2,hop=(x,y)=>{halo(p.x,p.y,'#c7a6ff');p.x=x;p.y=y;halo(x,y,'#c7a6ff');burst(x,y,'#c7a6ff',12,50);S.inv=max(S.inv,16);gatePulse.set(q,S.tick);sfx('portal')};
 if(abs(p.y-my)<25){if(p.x<=b.l+2.5&&p.vx<-.2)hop(b.r-4,p.y);else if(p.x>=b.r-2.5&&p.vx>.2)hop(b.l+4,p.y)}
 if(abs(p.x-mx)<25){if(p.y<=b.t+5.5&&p.vy<-.2)hop(p.x,b.b-4);else if(p.y>=b.b-2.5&&p.vy>.2)hop(p.x,b.t+7)}
 }
}
const behind=b=>S.place&&S.place.pillars.some(c=>at(c,b)<c.r);
function breakPillars(hit){const q=S.place;if(q&&q.pillars.length)q.pillars=q.pillars.filter(c=>{if(!hit(c))return true;burst(c.x,c.y,'#cfd8ff',22,70);S.shake=max(S.shake,4);return false})}
function placeStep(t){
 const q=S.place;if(!q)return;const p=S.p,b=S.b,R=q.R,boss=!!S.boss&&S.boss.hp>0;
 if(q.k==='sushi'){
 for(const l of [S.enemies.filter(small),S.orbs.filter(o=>!o.by),S.hearts,S.traps])for(const z of l){const v=beltAt(z);if(v){z.x+=v[0];z.y+=v[1]}}
 if(t>=q.next){q.next=t+150;const u=R(),w=BELT,x=w.x+w.d/2+u*(w.w-w.d),low=R()<.5,o={x,y:low?w.y+w.h-w.d/2:w.y+w.d/2,v:3+S.stage,life:900,by:null,go:0,plate:true};if(S.orbs.length<60&&!onRoof())S.orbs.push(o)}
 }
 if(q.k==='lobby'){for(const e of S.enemies)if(small(e)&&e.type!=='bat')outOf(e,e.r-1);breakPillars(c=>S.enemies.some(e=>e.type==='boss'&&!e.air&&at(e,c)<e.r+c.r))}
 if(q.k==='gas'){
 if(t>=q.next){q.next=t+300;if(q.tanks.length<4){let x,y,n=0;do{x=b.l+18+R()*(b.r-b.l-36);y=b.t+22+R()*(b.b-b.t-40)}while(++n<9&&(hypot(x-p.x,y-p.y)<48||q.tanks.some(z=>hypot(z.x-x,z.y-y)<40)));q.tanks.push({x:round(x),y:round(y),lit:0});halo(x,y,'#ffd45a')}}
 for(const z of q.tanks){
 z.x=clamp(z.x,b.l+8,b.r-8);z.y=clamp(z.y,b.t+10,b.b-8);
 if(!z.lit){if(at(z,p)<13||S.shots.some(s=>at(s,z)<8)||S.zones.some(o=>o.hit===t&&inZone(o,z))||S.slashes.some(s=>s.life===17&&at(s,z)<s.r)){z.lit=t+62;zone({k:'dot',x:z.x,y:z.y,r:38,from:'gas'},62);sfx('ignite')}}
 else if(t>=z.lit){z.gone=true;blast(z,38,'#ffb05e');for(const e of S.enemies)if(!small(e)&&e.hp>0&&at(e,z)<38+e.r)damage(e,24+30*S.stage*S.stage,false,PLAIN)}
 }
 q.tanks=q.tanks.filter(z=>!z.gone)
 }
 if(q.k==='park'){
 // Nobody drives while a boss is in the way.
 if(t>=q.next&&!boss&&t<S.callT-60||t>=q.next&&S.over&&!boss){
 q.next=t+(S.stage>2?138:156);const go=down=>{const w=28,u=clamp((down?p.x:p.y)+(R()-.5)*26-w/2,down?b.l:b.t,(down?b.r:b.b)-w),fwd=R()<.5;
 zone(down?{k:'box',x:u,y:b.t-7,w,h:b.b-b.t+14,from:'car'}:{k:'box',x:b.l-4,y:u,w:b.r-b.l+8,h:w,from:'car'},68);q.cars.push({down,u:u+w/2,fwd,at:t+68,c:floor(R()*4)})};
 const down=R()<.5;go(down);if(R()<.35)go(!down);sfx('warn')
 }
 if(q.cars.some(c=>c.at-7===t))sfx('drive');
 q.cars=q.cars.filter(c=>c.at+16>t)
 }
}
// Floor textures use their own seed and are drawn once per size.
const gatePulse=new WeakMap();
const GROUND={
 sushi:['#4a3324','#5c4230'],lobby:['#3d4468','#59628c'],door:['#3b2a4e','#4c3764'],gas:['#3a3a3e','#4a4a50'],park:['#2a2c34','#33363f'],
 feast:['#43302a','#54392c'],night:['#141936','#1a2044'],ice:['#33557a','#41698f'],seal:['#33294e','#41345f'],shrink:['#43302e','#523a34'],grudge:['#3a1f30','#48263a']
};
const grounds={};
function ground(k,W=192,H=336){
 const id=k+W;if(grounds[id])return grounds[id].canvas;const c=grounds[id]=cache(W,H),[a,b]=GROUND[k],R=seed(k.length*7+k.charCodeAt(0));floorArt(c,W,H);
 const x0=9,y0=34,w=W-18,h=H-68,put=(x,y,u,v,col)=>{const X=max(x,x0),Y=max(y,y0);box(c,X,Y,min(x+u,x0+w)-X,min(y+v,y0+h)-Y,col)};c.save();c.beginPath();c.rect(x0,y0,w,h);c.clip();
 put(x0,y0,w,h,a);
 const L=(x,y,X,Y,v)=>pixelLine(c,x,y,X,Y,v),cx=W/2,cy=H/2;
 const panel=(x,y,u,v,r)=>{put(x,y,u,1,r);put(x,y,1,v,r);put(x+u-1,y,1,v,r);put(x,y+v-1,u,1,r)};
 const diamond=(x,y,r,col)=>{for(let j=-r;j<=r;j++)put(x-r+abs(j),y+j,(r-abs(j))*2+1,1,col)};
 if(k==='sushi'||k==='feast'){
  for(let y=y0,j=0;y<y0+h;y+=12,j++)for(let x=x0-j%2*25;x<W;x+=50){
   put(x,y,49,11,R()<.5?a:b);put(x,y+11,50,1,'#291b22');put(x,y,1,11,'#302028');
   put(x+2,y+1,46,1,'#ffffff10');put(x+3,y+5,18+R()*22,1,'#21132555');put(x+12,y+8,18,1,'#f6b36119')
  }
  if(k==='feast')for(let x of [x0,x0+w-27])for(let y=34;y<H;y+=36){
   put(x,y,27,36,'#702f44');for(let i=0;i<6;i++)put(x+4*i,y,2,36,'#ffb0851a');
   rawOval(c,x+13,y+18,9,7,'#b28b7b');rawOval(c,x+13,y+18,7,5,'#6b4850');put(x+8,y+16,8,3,'#c67b50');put(x+10,y+20,5,2,'#a6a063')
  }
 }else if(k==='park'||k==='gas'){
  for(let y=y0;y<H;y+=32)for(let x=x0;x<W;x+=32){
   if(k==='gas'){panel(x,y,32,32,'#242535');panel(x+1,y+1,30,30,b);for(const i of [3,27])for(const j of [3,27])put(x+i,y+j,2,2,'#686473')}
   else if(R()<.18)rawOval(c,x,y,7,4,'#22232f')
  }
  for(let i=0;i<w*h/75;i++)put(x0+floor(R()*w),y0+floor(R()*h),2,1,b);
  if(k==='park'){
   for(let y=y0+18;y<H;y+=39)for(const x of [x0,x0+w-39]){
    put(x,y,39,2,'#9596a5');put(x+18,y-1,3,1,a);put(x+4,y+14,4,12,'#191928');put(x+5,y+15,2,10,'#cba45a')
   }
   for(let y=y0+7;y<H;y+=24)put(cx-1,y,2,13,'#c99749')
  }else for(let x=x0;x<W;x+=11)for(let j=0;j<6;j++)for(const y of [y0+2,y0+h-10])put(x+j,y+j,5,1,'#bb883b')
 }else if(k==='ice'){
  for(let y=y0;y<H;y+=32)for(let x=x0;x<W;x+=32){
   put(x,y,31,31,R()<.5?a:b);L(x+2,y+12,x+12,y+2,'#77a4c7');L(x+2,y+17,x+8,y+11,'#6394bc');
   if(R()<.38){L(x+15,y,x+22,y+10,'#233c70');L(x+22,y+10,x+17,y+16,'#233c70');L(x+22,y+10,x+28,y+9,'#719bcc')}
  }
 }else if(k==='night'){
  for(let i=0;i<w*h/2300;i++){let x=x0+R()*w,y=y0+R()*h;
   for(let j=0;j<4;j++){const X=x+R()*21-10,Y=y+R()*18-9;L(x,y,X,Y,b);put(X,Y,1,1,'#7981c4');x=X;y=Y}
   spark(c,x,y,2,'#4d578d')
  }
 }else{
  for(let y=y0;y<H;y+=20)for(let x=x0;x<W;x+=20){
   put(x,y,19,19,R()<.5?a:b);panel(x,y,20,20,'#12112944');
   if(k==='lobby'||k==='door'){diamond(x,y,3,'#211d3f');diamond(x,y,1,k==='door'?'#8762c3':'#baa383')}
   if(k==='grudge'&&R()<.10){put(x+5,y+5,10,10,'#251629');put(x+6,y+3,8,11,'#76526b');put(x+9,y+5,2,7,a);put(x+7,y+7,6,2,a)}
  }
  if(k==='lobby'||k==='door'||k==='seal'){
   const col=k==='lobby'?'#a58b73':'#8864ae';
   for(const q of [5,8])panel(x0+q,y0+q,w-2*q,h-2*q,col);
   for(const r of [14,31,34])ring(c,cx,cy,r,col);
   for(let i=0;i<8;i++){const u=TAU*i/8;
    L(cx+cos(u)*14,cy+sin(u)*14,cx+cos(u+.39)*31,cy+sin(u+.39)*31,col);
    diamond(cx+cos(u)*34,cy+sin(u)*34,2,col)}
   if(k==='seal'){L(cx-8,cy-8,cx+8,cy+8,col);L(cx+8,cy-8,cx-8,cy+8,col)}
  }
  if(k==='shrink')for(let i=0;i<4;i++){let q=9+i*15;panel(x0+q,y0+q,w-2*q,h-2*q,'#8e593b');
   for(const j of [-1,1])for(const m of [-1,1]){
    L(cx+5*m,cy+j*(h/2-q-2),cx,cy+j*(h/2-q-7),'#ce8650');L(cx+j*(w/2-q-2),cy+5*m,cx+j*(w/2-q-7),cy,'#ce8650')}
  }
 }
 c.restore();return c.canvas
}
const carArt=['...kkkkkkkkkkk..............','..krrrrrrrrrrrkk............','.krwwwwwwkwbbbbbk...........','.krwbbbbbkwbbbbbbkk.........','.krwbbbbbkwbbbbbdddk........','krrddddddkddddddddddkkkkkk..','krrrrrrrrrrrrrrrrrrrrrrrrrk.','ksrrrkkrrrrrrkkrrrrrrrrryyyk','ksrrrrrrrrrrrrrrrrrrrrrryyyk','kdddkkkkkddddddddddkkkkkdddk','kkdktttttkddddddddktttttkwwk','.kkktwwwtkkkkkkkkkktwwwtkkk.','...ktwkwtk........ktwkwtk...','...ktwwwtk........ktwwwtk...','...ktttttk........ktttttk...','....kkkkk..........kkkkk....'],
 carMap=[['#f14a63','#8c2144'],['#57b8ff','#2e5286'],['#ffc93f','#ae5a24'],['#ecf6ff','#8185a8']].map(([r,d])=>({r,d,k:'#120f2b',w:'#fff8e9',y:'#fff397',b:'#75d1e8',t:'#424467',s:'#ff4054'}));
const gasArt=['...kkkkk...','...kwwbk...','...koook...','..kkkkkkk..','.kwyyyyybk.','kwyyyyyyybk','kwyoooooobk','kwyoooooobk','kdddwkwdddk','kddwwwwwddk','kdddwkwdddk','kwyoooooobk','kwyoooooobk','kwyoooooobk','kbooooooobk','.kbbbbbbbk.','.kdddddddk.','.kkkkkkkkk.'],
 tankPal={k:'#19142b',w:'#fff7d4',y:'#ffc567',o:'#dd8135',b:'#805062',d:'#79314c'},litPal={...tankPal,y:'#fff8c8',o:'#ff4650',b:'#c12f5c',d:'#ff3156'};
function column(c,x,y){
 const K='#17142b';
 rawOval(c,x,y+3,12,4,K);rawOval(c,x,y+1,11,4,'#8475a4');
 for(const [a,w,col] of [[-10,21,K],[-9,19,'#596294'],[-8,13,'#979ccb'],[-7,5,'#dee2f5'],[-4,1,'#fffbe9'],[2,1,'#b1b8dd']])box(c,x+a,y-20,w,22,col);
 for(const u of [-18,-2]){box(c,x-10,y+u,21,3,K);box(c,x-9,y+u,19,2,'#d68f4f');box(c,x-7,y+u,6,1,'#ffef9c')}
 rawOval(c,x,y-20,11,4,K);rawOval(c,x,y-21,10,3,'#e8ecff');rawOval(c,x,y-21,7,2,'#919bbc');box(c,x-4,y-22,6,1,'#64628c')
}
function nigiri(c,x,y){
 rawOval(c,x,y+3,8,3,'#19213c');rawOval(c,x,y+2,7,3,'#fff6d6');rawOval(c,x,y+1,6,2,'#4799b7');
 box(c,x-4,y-2,9,4,'#fff1cb');box(c,x-5,y-3,11,3,'#ff775b');for(let j=-3;j<5;j+=3)pixelLine(c,x+j,y-3,x+j-1,y-1,'#ffd293')
}
function drawPlace(t){
 const q=S.place;if(!q)return;const T=S.tick;
 if(q.k==='sushi'){
 const {x,y,w,h,d}=BELT,s=T*.4%12;for(const [a,b,u,v] of [[x,y,w,d],[x,y+h-d,w,d],[x,y,d,h],[x+w-d,y,d,h]])box(g,a,b,u,v,'#2a2d3a');
 for(const [a,b,u,v] of [[x,y,w,1],[x,y+h-1,w,1],[x,y,1,h],[x+w-1,y,1,h],[x+d,y+d,w-2*d,1],[x+d,y+h-d,w-2*d,1],[x+d,y+d,1,h-2*d],[x+w-d,y+d,1,h-2*d]])box(g,a,b,u,v,'#8a92a8');
 for(let i=s;i<w-d;i+=12){box(g,x+i,y+5,2,d-10,'#4a5068');box(g,x+w-i-2,y+h-d+5,2,d-10,'#4a5068')}for(let i=s;i<h-d;i+=12){box(g,x+w-d+5,y+i,d-10,2,'#4a5068');box(g,x+5,y+h-i-2,d-10,2,'#4a5068')}
 for(const [a,b,i,j] of [[x+w/2,y+d/2,1,0],[x+w-d/2,y+h/2,0,1],[x+w/2,y+h-d/2,-1,0],[x+d/2,y+h/2,0,-1]])for(const o of [-5,0,5]){const X=a+i*o,Y=b+j*o;for(const e of [-1,1])pixelLine(g,X,Y,X-3*i+3*e*j,Y-3*j+3*e*i,'#ffcb77')}
 for(const o of S.orbs)if(o.plate&&!o.by)nigiri(g,o.x,o.y)
 }
 for(const c of q.pillars)column(g,c.x,c.y);
 if(q.k==='door'){const b=S.b,mx=(b.l+b.r)/2,my=(b.t+b.b)/2,on=T%40<20?'#e2ccff':'#b48cff';
 for(const [x,y,w,h] of [[b.l-6,my-25,5,50],[b.r+2,my-25,5,50],[mx-25,b.t-8,50,5],[mx-25,b.b+3,50,5]]){box(g,x-1,y-1,w+2,h+2,'#1a1030');box(g,x,y,w,h,'#6b37c2');
 const pulse=T-(gatePulse.get(q)??-100);
 for(let i=0;i<50;i+=5){const z=(i+floor(T/3))%50;
 box(g,x+(w>5?z:1),y+(h>5?z:1),w>5?3:2,h>5?3:2,pulse<14?'#fff':on)}
 if(pulse<18){g.globalAlpha=1-pulse/18;glow(g,x+w/2,y+h/2,24,'#e090ff');g.globalAlpha=1}
 }
 for(const [x,y,i,j] of [[b.l+7,my,-1,0],[b.r-7,my,1,0],[mx,b.t+5,0,-1],[mx,b.b-6,0,1]])for(const e of [-1,1])pixelLine(g,x+i*3,y+j*3,x-i*2+5*e*j,y-j*2+5*e*i,on,2)}
 for(const z of q.tanks){
  oval(g,z.x,z.y+8,6,2,'#0b1026');stamp(g,gasArt,z.lit&&T%8<4?litPal:tankPal,z.x-5,z.y-10);
  if(z.lit){glow(g,z.x,z.y-10,12,'#ff473eab');spark(g,z.x,z.y-12,2+T%3,'#ffec8a');box(g,z.x-1,z.y-20,2,4,'#fff');box(g,z.x-1,z.y-15,2,1,'#fff')}
 }
 for(const c of q.cars){
  const v=T-c.at+7;if(v<0||v>16)continue;
  const len=c.down?S.b.b-S.b.t:S.b.r-S.b.l,a=(c.fwd?v/16:1-v/16)*(len+40)-20;
  g.save();g.translate(round(c.down?c.u:S.b.l+a),round(c.down?S.b.t+a:c.u));if(c.down)g.rotate(PI/2);g.scale(c.fwd?1:-1,1);
  for(let i=0;i<3;i++)box(g,-23-i*5,i*4-4,16+i*3,1,'#ffa6ac');
  glow(g,14,0,13,'#fff29299');stamp(g,carArt,carMap[c.c],-14,-8);g.restore()
 }
}
