// ----- Red areas. One appears, fills up, and goes off when it is full. Whoever still stands in it is hit, small monsters too.
// Shapes: dot (circle), ring (everything outside a circle), box (a stripe), lane (a line from a to b, w to each side).
const EDGE=3;
// Early floors run every script a little slower; the marks wait longer by the same amount.
const PACE=[1.25,1.12,1,1];let zoneBy='king';
function zone(z,wait){S.zones.push({from:zoneBy,...z,at:S.tick,hit:S.tick+round(wait*(z.from?1:PACE[S.stage-1]))})}
const inZone=(z,p,s=0)=>z.k==='ring'?at(z,p)>z.r+s:z.k==='box'?p.x>z.x+s&&p.x<z.x+z.w-s&&p.y>z.y+s&&p.y<z.y+z.h-s:z.k==='lane'?nearSegment(p,z.a,z.b,z.w-s):at(z,p)<z.r-s;
function zoneStep(t){
 const hot=S.zones.filter(z=>z.hit===t);S.zones=S.zones.filter(z=>z.hit+12>t);if(!hot.length)return;
 const big=hot.some(z=>z.k!=='dot'||z.r>40);if(!hot.every(z=>z.from==='car'||z.from==='eye'&&z.k==='ring'||z.from==='lift'&&z.r===28))sfx(big?'detonate':'explosion');S.shake=max(S.shake,big?7:3);
 for(const e of S.enemies)if(e.hp>0&&small(e)&&hot.some(z=>inZone(z,e)))damage(e,999,false,PLAIN);
 breakPillars(c=>hot.some(z=>inZone(z,c)));
 const hit=hot.find(z=>inZone(z,S.p,EDGE));if(hit){S.dodged=0;hurt(null,hit.from)}else if(hot.some(z=>BOSSES[z.from])&&++S.dodged>=10)check('green')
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
// The other bosses with red areas. Same rhythm as the last one, each with three attacks of its own.
const span=()=>{const b=S.b;return {l:b.l-4,t:b.t-7,w:b.r-b.l+8,h:b.b-b.t+14}},tired_=(e,n)=>{e.dizzy=DIZZY;speak(e,'dizzy');message('Boss 停下來了，快打！',1.6);sfx('collapse');return true};
Object.assign(ACT,{
 full:tired_,
 // Robot: rolls to the wall, marks a straight stripe through you, drives along it. Across, then down, in turns.
 sweep(e,n,hard){
 const lap=78,k=n%lap,i=floor(n/lap),b=S.b;if(i>=(hard?4:3))return true;
 if(k===0){const q=prey(),flat_=(i+(e.turn=e.turn??(e.rnd()<.5?1:0)))%2===0;e.flat=flat_;e.from=origin(e);const far=flat_?e.x>(b.l+b.r)/2:e.y>(b.t+b.b)/2;
 e.to=flat_?{x:far?b.r-12:b.l+12,y:clamp(q.y,b.t+16,b.b-14)}:{x:clamp(q.x,b.l+14,b.r-14),y:far?b.b-12:b.t+14};e.end=flat_?{x:far?b.l+12:b.r-12,y:e.to.y}:{x:e.to.x,y:far?b.t+14:b.b-12}}
 if(k<=20){const u=k/20;e.x=e.from.x+(e.to.x-e.from.x)*u;e.y=e.from.y+(e.to.y-e.from.y)*u;e.dir=e.to.x<e.from.x}
 if(k===21){const z=span(),w=34;zone(e.flat?{k:'box',x:z.l,y:e.y-w/2,w:z.w,h:w}:{k:'box',x:e.x-w/2,y:z.t,w,h:z.h},42);
 if(hard){const q=prey(),v=24;zone(e.flat?{k:'box',x:q.x-v/2,y:z.t,w:v,h:z.h}:{k:'box',x:z.l,y:q.y-v/2,w:z.w,h:v},54)}}
 if(k===62)sfx('sweep');if(k>=62&&k<=76){const u=(k-62)/14;e.x=e.to.x+(e.end.x-e.to.x)*u;e.y=e.to.y+(e.end.y-e.to.y)*u;burst(e.x,e.y,'#9fe8d8',4,34)}
 return false},
 // Robot: along the walls first, then the middle.
 edge(e,n,hard){
 const walls=wait=>{const z=span(),m=38;for(const q of [{x:z.l,y:z.t,w:z.w,h:m},{x:z.l,y:z.t+z.h-m,w:z.w,h:m},{x:z.l,y:z.t+m,w:m,h:z.h-2*m},{x:z.l+z.w-m,y:z.t+m,w:m,h:z.h-2*m}])zone({k:'box',...q},wait)};
 if(n===0)walls(82);if(n===88)zone({k:'dot',x:e.x,y:e.y,r:62},76);if(hard&&n===170)walls(74);return n>(hard?255:176)},
 // Robot: dust in six arms, turning outward.
 dust(e,n,hard){
 for(const [from,way] of hard?[[0,1],[112,-1]]:[[0,1]]){const k=n-from;if(k===0)e.arm=e.rnd()*TAU;
 if(k>=0&&k<81&&k%9===0){const j=k/9;for(let i=0;i<6;i++){const a=e.arm+i*TAU/6+way*j*.17,r=26+j*17,x=e.x+cos(a)*r,y=e.y+sin(a)*r;if(x>S.b.l-6&&x<S.b.r+6&&y>S.b.t-6&&y<S.b.b+6)zone({k:'dot',x,y,r:13},58)}}}
 return n>(hard?270:155)},
 // Lift: goes up, comes down where you were.
 stomp(e,n,hard){
 const lap=78,k=n%lap,b=S.b;if(n>=lap*(hard?4:3))return true;
 if(k===0){const q=prey();e.from=origin(e);e.to={x:clamp(q.x,b.l+14,b.r-14),y:clamp(q.y,b.t+16,b.b-14)};e.air=true;zone({k:'dot',...e.to,r:28},58);sfx('dim')}
 if(k<=58){const u=k/58,v=u*u*(3-2*u);e.x=e.from.x+(e.to.x-e.from.x)*v;e.y=e.from.y+(e.to.y-e.from.y)*v;e.lift=70*Math.sqrt(max(0,sin(u*PI)))}
 if(k===58){sfx('land');e.air=false;e.lift=0;S.shake=max(S.shake,8);if(hard)zone({k:"dot",x:e.x,y:e.y,r:40},44)}
 return false},
 // Lift: the doors close from both sides, one gap stays open.
 doors(e,n,hard){
 const shut=(down,wait)=>{const z=span(),q=prey(),g=46,c=clamp((down?q.x:q.y)+(e.rnd()<.5?-1:1)*(30+e.rnd()*28),(down?z.l:z.t)+g,(down?z.l+z.w:z.t+z.h)-g);
 if(down){zone({k:'box',x:z.l,y:z.t,w:c-g/2-z.l,h:z.h},wait);zone({k:'box',x:c+g/2,y:z.t,w:z.l+z.w-c-g/2,h:z.h},wait)}
 else{zone({k:'box',x:z.l,y:z.t,w:z.w,h:c-g/2-z.t},wait);zone({k:'box',x:z.l,y:c+g/2,w:z.w,h:z.t+z.h-c-g/2},wait)}};
 if(n===0)shut(true,88);if(n===94)shut(false,84);if(hard&&n===184)shut(true,78);return n>(hard?272:188)},
 // Lift: every other button lights up, then the rest.
 tiles(e,n,hard){
 const press=(odd,wait)=>{const z=span(),w=z.w/3,h=z.h/4;for(let i=0;i<3;i++)for(let j=0;j<4;j++)if((i+j)%2===odd)zone({k:'box',x:z.l+i*w,y:z.t+j*h,w,h},wait)};
 if(n===0){e.odd=e.rnd()<.5?0:1;press(e.odd,82)}if(n===88)press(1-e.odd,72);if(hard&&n===166)press(e.odd,66);return n>(hard?240:168)},
 // Camera: one line after another, from the corners through you.
 shots(e,n,hard){
 if(n%26===0&&n<(hard?182:130)){const i=n/26,b=S.b,c={x:i%2?b.r:b.l,y:i%4>1?b.b:b.t},q=prey(),a=Math.atan2(q.y-c.y,q.x-c.x);zone({k:'lane',a:c,b:{x:c.x+cos(a)*320,y:c.y+sin(a)*320},w:11},62)}
 return n>(hard?252:200)},
 // Camera: a light that turns half a circle. Step into the part it has just passed.
 beam(e,n,hard){
 const gap_=hard?14:17;if(n===0){const q=prey();e.way=e.rnd()<.5?1:-1;e.arm=Math.atan2(q.y-e.y,q.x-e.x)+e.way*.7}
 if(n%gap_===0&&n<gap_*11){const a=e.arm+e.way*n/gap_*PI/11,c=cos(a)*170,s=sin(a)*170;zone({k:'lane',a:{x:e.x-c,y:e.y-s},b:{x:e.x+c,y:e.y+s},w:12},62)}
 return n>gap_*11+66},
 // Camera: only the circle in the picture is safe.
 photo(e,n,hard){
 const snap=wait=>{const q=prey(),b=S.b,a=e.rnd()*TAU,d=34+e.rnd()*26;let x=q.x+cos(a)*d,y=q.y+sin(a)*d;if(x<b.l+30||x>b.r-30)x=q.x-cos(a)*d;if(y<b.t+30||y>b.b-30)y=q.y-sin(a)*d;zone({k:'ring',x:clamp(x,b.l+30,b.r-30),y:clamp(y,b.t+30,b.b-30),r:33},wait)};
 if(n===0)snap(86);if(n===92)snap(78);if(hard&&n===176)snap(70);if(n===86||n===170||hard&&n===246){sfx('photo');S.flashAt=S.tick};return n>(hard?258:180)}
});
// What each of them does: the opening, the attacks it shuffles after that, how a round ends, and what it does from the middle of the room.
const SCRIPT={
 king:{intro:['drops','ring','lanes','dash'],acts:h=>[h?'steps':'drops','ring','lanes'],end:'dash',mid:['ring']},
 bot:{intro:['sweep','edge','dust','full'],acts:()=>['sweep','edge','dust'],end:'full',mid:['edge','dust']},
 lift:{intro:['stomp','doors','tiles','full'],acts:()=>['stomp','doors','tiles'],end:'full',mid:['doors','tiles']},
 eye:{intro:['shots','photo','beam','full'],acts:()=>['shots','photo','beam'],end:'full',mid:['shots','photo','beam']}
};
function speak(e,k){const v=(TXT.talk[e.kind]||TXT.roof)[k];if(!v)return;e.say=v;e.sayAt=S.tick}
function moveActor(e,t){
 const M=SCRIPT[e.kind],lag=[5,9][S.stage-1];zoneBy=e.kind;
 if(!e.rnd){e.rnd=seed(mix(S.seed,71,t));e.list=[...M.intro];e.rest=70;e.act=null}
 if(lag&&t%lag===0)return;
 if(e.dizzy>0){e.dizzy--;return}
 const mid={x:(S.b.l+S.b.r)/2,y:(S.b.t+S.b.b)/2},walk_=v=>{const d=at(e,mid);if(d>3){e.dir=mid.x<e.x;const k=min(1,v/d);e.x+=(mid.x-e.x)*k;e.y+=(mid.y-e.y)*k}return d<=3},hard=e.hp<e.maxHp/2||!!S.backAt;
 if(!e.act){
 walk_(.7);if(--e.rest>0)return;
 if(!e.list.length)e.list=[...shuffled(M.acts(hard),e.rnd),M.end];
 e.act=e.list.shift();e.n=0;e.set=M.mid.includes(e.act);speak(e,e.act)
 }
 if(e.set){if(!walk_(2.4)&&e.n++<90)return;e.set=false;e.n=0}
 if(ACT[e.act](e,e.n,hard)){e.act=null;e.air=false;e.lift=0;e.rest=hard?20:32}else e.n++
}
