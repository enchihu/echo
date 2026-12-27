// ----- Red areas. One appears, fills up, and goes off when it is full. Whoever still stands in it is hit, small monsters too.
// Shapes: dot (circle), ring (everything outside a circle), box (a stripe), lane (a line from a to b, w to each side).
const EDGE=3;
function zone(z,wait){S.zones.push({...z,at:S.tick,hit:S.tick+wait})}
const inZone=(z,p,s=0)=>z.k==='ring'?at(z,p)>z.r+s:z.k==='box'?p.x>z.x+s&&p.x<z.x+z.w-s&&p.y>z.y+s&&p.y<z.y+z.h-s:z.k==='lane'?nearSegment(p,z.a,z.b,z.w-s):at(z,p)<z.r-s;
function zoneStep(t){
 const hot=S.zones.filter(z=>z.hit===t);S.zones=S.zones.filter(z=>z.hit+12>t);if(!hot.length)return;
 const big=hot.some(z=>z.k!=='dot'||z.r>40);sfx(big?'detonate':'explosion');S.shake=max(S.shake,big?7:3);
 for(const e of S.enemies)if(e.hp>0&&small(e)&&hot.some(z=>inZone(z,e)))damage(e,999,false,PLAIN);
 if(hot.some(z=>inZone(z,S.p,EDGE))){S.dodged=0;hurt(null,'king')}else if(++S.dodged>=10)check('green')
}
function drawZones(){
 for(const z of S.zones){
 const v=S.tick-z.hit,u=clamp((S.tick-z.at)/(z.hit-z.at),0,1),gone=v>=0,l=S.b.l-4,r=S.b.r+4,tp=S.b.t-7,b=S.b.b+7;
 const paint=k=>{g.beginPath();
 if(z.k==='dot')g.arc(z.x,z.y,z.r*k,0,TAU);
 else if(z.k==='ring'){const R=z.r+(1-k)*150;g.rect(l,tp,r-l,b-tp);g.moveTo(z.x+R,z.y);g.arc(z.x,z.y,R,0,TAU,true)}
 else if(z.k==='box'){if(z.w<z.h)g.rect(z.x+z.w*(1-k)/2,z.y,z.w*k,z.h);else g.rect(z.x,z.y+z.h*(1-k)/2,z.w,z.h*k)}
 else{const a=Math.atan2(z.b.y-z.a.y,z.b.x-z.a.x),c=cos(a)*z.w,s=sin(a)*z.w,X=z.a.x+(z.b.x-z.a.x)*k,Y=z.a.y+(z.b.y-z.a.y)*k;g.moveTo(z.a.x-s,z.a.y+c);g.lineTo(X-s,Y+c);g.lineTo(X+s,Y-c);g.lineTo(z.a.x+s,z.a.y-c);g.closePath()}};
 g.save();g.beginPath();g.rect(l,tp,r-l,b-tp);g.clip();
 if(gone){g.globalAlpha=.75*(1-v/12);g.fillStyle=v<4?'#fff0c8':'#ff7a3c';paint(1);g.fill()}
 else{const last=z.hit-S.tick<16;
 g.globalAlpha=.2;g.fillStyle='#ff2945';paint(1);g.fill();g.globalAlpha=last&&!calm.matches&&S.tick%8<4?.62:.34;paint(u);g.fill();
 g.globalAlpha=1;g.lineWidth=2;g.strokeStyle=last?'#ffd0c0':'#ff4d69';paint(1);g.stroke()}
 g.restore()}
}
// ----- The last boss fights with red areas only. Each attack is a small script: n counts its ticks, hard is the second half of the fight.
// Always the same rhythm: a few attacks, then he charges until he is dizzy. That is the moment to hit back.
const DIZZY=150;
const ACT={
 // One after another, right where you stand.
 drops(e,n,hard){if(n%26===0&&n<(hard?156:130)){const q=prey();zone({k:'dot',x:q.x,y:q.y,r:25},64)}return n>(hard?205:180)},
 // The way you just walked goes off behind you.
 steps(e,n){if(n%9===0&&n<200){const q=prey();zone({k:'dot',x:q.x,y:q.y,r:13},52)}return n>250},
 // Away from him, then close to him.
 ring(e,n,hard){
 if(n===0)zone({k:'dot',x:e.x,y:e.y,r:68},84);if(n===88){zone({k:'ring',x:e.x,y:e.y,r:60},80);speak(e,'far')}
 if(hard&&n===172){zone({k:'dot',x:e.x,y:e.y,r:68},76);speak(e,'ring')}return n>(hard?262:182)},
 // Every other stripe, then the ones between.
 lanes(e,n,hard){
 const stripes=(odd,down,wait)=>{const b=S.b,l=b.l-4,tp=b.t-7,w=b.r-b.l+8,h=b.b-b.t+14,m=down?max(3,round(w/35)):max(4,round(h/40));for(let i=0;i<m;i++)if(i%2===odd)zone(down?{k:'box',x:l+w*i/m,y:tp,w:w/m,h}:{k:'box',x:l,y:tp+h*i/m,w,h:h/m},wait)};
 if(n===0){e.odd=e.rnd()<.5?0:1;e.down=e.rnd()<.5;stripes(e.odd,e.down,82)}
 if(n===86)stripes(1-e.odd,e.down,68);if(hard&&n===158)stripes(e.odd,!e.down,76);return n>(hard?240:160)},
 // Three straight charges, then he is dizzy.
 dash(e,n,hard){
 const lap=78,k=n%lap,times=hard?4:3;
 if(n>=lap*times){e.dizzy=DIZZY;speak(e,'dizzy');message('Boss 暈了，快打！',1.6);sfx('collapse');return true}
 if(k===0){const q=prey(),a=Math.atan2(q.y-e.y,q.x-e.x),c=cos(a),s=sin(a),b=S.b,X=c>0?(b.r-9-e.x)/c:c<0?(b.l+9-e.x)/c:1e9,Y=s>0?(b.b-9-e.y)/s:s<0?(b.t+9-e.y)/s:1e9,d=max(20,min(X,Y));
 e.from=origin(e);e.to={x:clamp(e.x+c*d,b.l+9,b.r-9),y:clamp(e.y+s*d,b.t+9,b.b-9)};e.dir=c<0;zone({k:'lane',a:e.from,b:e.to,w:15},54)}
 if(k===54)sfx('warp');if(k>=54&&k<=66){const u=(k-54)/12;e.x=e.from.x+(e.to.x-e.from.x)*u;e.y=e.from.y+(e.to.y-e.from.y)*u;burst(e.x,e.y,'#ff6fc4',5,40)}
 return false}
};
function speak(e,k){e.say=TXT.roof[k];e.sayAt=S.tick}
function moveKing(e,t){
 if(!e.rnd){e.rnd=seed(mix(S.seed,71,t));e.list=['drops','ring','lanes','dash'];e.rest=70;e.act=null}
 if(e.dizzy>0){e.dizzy--;return}
 const mid={x:(S.b.l+S.b.r)/2,y:(S.b.t+S.b.b)/2},walk_=v=>{const d=at(e,mid);if(d>3){e.dir=mid.x<e.x;const k=min(1,v/d);e.x+=(mid.x-e.x)*k;e.y+=(mid.y-e.y)*k}return d<=3},hard=e.hp<e.maxHp/2||!!S.backAt;
 if(!e.act){
 walk_(.7);if(--e.rest>0)return;
 if(!e.list.length)e.list=[...shuffled([hard?'steps':'drops','ring','lanes'],e.rnd),'dash'];
 e.act=e.list.shift();e.n=0;e.set=e.act==='ring';speak(e,e.act)
 }
 if(e.set){if(!walk_(2.4)&&e.n++<90)return;e.set=false;e.n=0}
 if(ACT[e.act](e,e.n,hard)){e.act=null;e.rest=hard?20:32}else e.n++
}
