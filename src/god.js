// ----- Late power. From floor 2 on kills fill one gauge. When it is full, nothing can hurt you for a few seconds.
// Everyone gets the plain version. With the right build (signature at 5, style partner at 3) it becomes the hero's own scene, longer and more often.
// A hero's own trick fills the gauge faster, so playing him well means more of it.
const GOD={need:80,own:52,plain:210,full:360,rest:330,boss:.5};
const awake=()=>!!S.style&&S.lv[primary()]>4&&S.lv[partner()]>2;
const toAwake=()=>max(0,5-S.lv[primary()])+max(0,3-S.lv[partner()]);
const godNeed=()=>(awake()?GOD.own:GOD.need)*(S.over?1+(S.tick-S.over)/3600:1);
const small=e=>e.type!=='boss'&&e.type!=='foe';
function feed(n,own=false){if(S.stage<2||S.god>0||S.tick<S.godAt||own&&!awake())return;S.fury=min(godNeed(),S.fury+n)}
function godStart(len=0){
 let k=awake()?S.hero:'basic';if(k==='gacha'){const a=HK.filter(h=>h!=='gacha');k=a[floor(S.grng()*a.length)];SAVE.tally['g-'+k]=1}
 const p=S.p;S.god=S.godLen=len||(k==='basic'?GOD.plain:GOD.full);S.fury=0;S.gods++;
 const q=S.gq={k,n:0,rep:0,r:0,a:0,at:0,k0:S.kills,from:S.tick,poly:S.loop||Array.from({length:12},(_,i)=>({x:p.x+48*cos(i*TAU/12),y:p.y+48*sin(i*TAU/12)}))};S.loop=null;
 if(k==='night'){S.hide=S.god;S.decoy=origin(p)}
 if(k==='cat')for(let i=0;i<12;i++)S.cats.push({x:20+i*13,y:46+(i%2)*240,cool:i*3,tmp:true});
 if(S.hero==='gacha'&&k!=='basic')skin=k;
 S.shout={text:TXT.god[k],at:S.tick};S.shake=max(S.shake,6);S.flashAt=S.tick;blast(p,58,'#ffd45a');burst(p.x,p.y,'#ffe27a',30,110);sfx('big');chirp(420,1680,.4,.045,'triangle');buzz([15,20,30]);if(!len)slowmo(.3,.35)
}
function endGod(){
 if(!(S.god>0)&&!S.gq)return;const q=S.gq;S.god=0;S.gq=null;if(!q)return;skin=S.hero;
 // An awakened moment ends with a clean room: everything that came for the show goes with it.
 if(q.k!=='basic'&&mode==='run'){S.summons=S.summons.filter(z=>z.pack!==DRY);let n=0;for(const e of S.enemies)if(e.pack===DRY&&e.hp>0){n++;damage(e,9999,false,primary())}if(n){blast(S.p,96,'#ffd45a');S.shake=max(S.shake,6)}}
 const n=S.kills-q.k0;
 if(q.k==='shy')wideBlast(30,16);S.cats=S.cats.filter(c=>!c.tmp);if(q.k==='night')S.hide=0;
 S.godAt=S.tick+GOD.rest+(S.over?floor((S.tick-S.over)/30):0);S.inv=max(S.inv,40);
 if(n>S.bestGod)S.bestGod=n;if(n>7)S.shout={text:'清了 '+n+' 隻！',at:S.tick};check('god')
}
// While nothing can hurt you the room fills up, so there is always something to mow down. These drop no experience.
const DRY={left:1e9,dry:true};
function godStep(t){
 const p=S.p,foes=S.enemies.filter(e=>e.hp>0);
 if(!(S.god>0)&&awake()&&t>=S.godAt){
 // Extra charge from things only some heroes do.
 if(S.hero==='plague'&&t%5===0)for(let j=90;j<300&&j<S.hist.length;j+=6)if(at(S.hist[S.hist.length-1-j],p)<9){
 const poly=S.hist.slice(-j).filter((_,i)=>i%6===0);let A=0;poly.forEach((b,i)=>{const c=poly[(i+1)%poly.length];A+=b.x*c.y-c.x*b.y});if(abs(A)/2>1500&&t>=(S.loopAt||0)){S.loopAt=t+150;S.loop=poly;feed(24,true);halo(p.x,p.y,'#a4f04c')}break}
 if(S.hero==='guide'&&t%30===0&&foes.filter(e=>e.lured>t-12).length>=6)feed(6,true)
 }
 if(!(S.god>0)){if(S.stage>1&&S.fury>=godNeed()&&t>=S.godAt)godStart();else return}
 const q=S.gq,u=1-S.god/S.godLen,zap=(e,d,src)=>damage(e,small(e)?d:d*GOD.boss,false,src),clear=(z,r)=>{S.hostile=S.hostile.filter(b=>at(b,z)>r)};S.god--;S.rage=max(S.rage,2);
 if(S.god>50&&t%12===0&&!onRoof()&&!S.over){const want=q.k==='basic'?14:22,now=S.enemies.length+S.summons.length;if(now<want)horde(min(6,want-now),true,DRY)}

 switch(q.k){
 case 'basic':clear(p,30);if(p.cool>0)p.cool--;break;
 case 'blade':q.r=min(92,44+.8*(S.kills-q.k0));if(t%8===0)for(const e of foes)if(at(e,p)<q.r+e.r)zap(e,16,0);clear(p,q.r);break;
 case 'archer':if(hypot(p.vx,p.vy)>.2)q.a=Math.atan2(p.vy,p.vx);if(t%4===0)for(let i=0;i<3;i++){const o=(S.grng()-.5)*190,c=cos(q.a),s=sin(q.a);S.shots.push({x:clamp(p.x-c*70-s*o,S.b.l,S.b.r),y:clamp(p.y-s*70+c*o,S.b.t,S.b.b),vx:c*4.6,vy:s*4.6,life:60,echo:false,power:12,src:1,hits:[],big:true})}if(t%20===0)S.hostile=[];break;
 case 'plague':{const c=q.c??=q.poly.reduce((a,b)=>({x:a.x+b.x/q.poly.length,y:a.y+b.y/q.poly.length}),{x:0,y:0}),k=q.r=1+2.4*u,wet=z=>inside({x:c.x+(z.x-c.x)/k,y:c.y+(z.y-c.y)/k},q.poly)||at(z,p)<34;if(t%10===0)for(const e of foes)if(wet(e)){e.venom=3.2;zap(e,11,2)}S.hostile=S.hostile.filter(b=>!wet(b));break}
 case 'storm':{const path=[p,...S.echoes].map(origin),near=(z,w)=>path.some((b,i)=>i&&nearSegment(z,path[i-1],b,w));if(t%12===0)S.arcs.push({path,life:14,extra:true});if(t%6===0)for(const e of foes)if(near(e,10+e.r)||path.length>2&&inside(e,path)||at(e,p)<34)zap(e,9,4);S.hostile=S.hostile.filter(b=>!near(b,8)&&at(b,p)>30);break}
 case 'soul':q.r=min(62,28+q.n*.7);for(const e of foes)if(at(e,p)<q.r+e.r){if(small(e)){damage(e,999,false,3);if(++q.n%16===0)mend()}else if(t%20===0)zap(e,60,3)}clear(p,q.r);break;
 case 'clock':for(const e of foes)e.freeze=max(e.freeze||0,2);for(const b of S.hostile){b.x-=b.vx;b.y-=b.vy}for(let i=0;i<2;i++){for(const e of S.echoes)shoot(e,true);shoot(p,false)}break;
 case 'night':if(S.god%60===0)for(const e of foes){if(at(e,S.decoy)<82+e.r)zap(e,60,6);else if(at(e,p)<48+e.r)zap(e,34,6)}break;
 case 'rebel':for(const b of S.hostile)S.shots.push({x:b.x,y:b.y,vx:-b.vx*2.6,vy:-b.vy*2.6,life:70,echo:false,power:20,src:7,hits:[]});S.hostile=[];for(const e of foes)if(small(e))shove(e,p,1.1);if(t%12===0){const e=foes[floor(S.grng()*foes.length)];if(e)explode(e,36,16,false,'#ff4fa3',7)}break;
 case 'coach':if(S.god%30===0){q.rep++;const r=46+6*q.rep;explode(p,r,14+3*q.rep,true,'#ffd45a',9);for(const e of foes)if(at(e,p)<r)shove(e,p,10);clear(p,r)}break;
 case 'guide':for(const e of foes)if(small(e))e.lured=t;if(u>.4&&S.god%5===0){const z=S.echoes[0]||p,e=foes.filter(small).sort((a,b)=>at(a,z)-at(b,z))[0]||foes[0];if(e)explode(e,34,26,true,'#6ff0b0',10)}break;
 case 'rider':if(p.moving)for(const e of foes)if(at(e,p)<e.r+19&&t>=(e.run||0)){e.run=t+14;zap(e,30,12);shove(e,p,16);if(++q.n%5===0)explode(p,50,20,false,'#7fe3d8',12)}clear(p,24);break;
 case 'claw':for(const e of foes)if(small(e))e.hold=max(e.hold||0,2);if(S.god%36===0&&foes.length){let z=foes[0],n=0;for(const e of foes){const m=foes.filter(o=>at(o,e)<56).length;if(m>n){n=m;z=e}}q.z=origin(z);q.at=t;for(const e of foes)if(at(e,q.z)<56)zap(e,small(e)?999:120,13);S.shake=max(S.shake,4)}break;
 case 'debt':if(S.god%30===0){q.rep++;const r=46+7*q.rep;explode(p,r,14+4*q.rep,false,'#ff8fa6',11);clear(p,r)}break;
 case 'drill':for(const e of foes)if(small(e))e.hold=max(e.hold||0,2);if(S.god%15===0){const w=(S.b.r-S.b.l)/4,c=q.rep++%4,on=z=>floor((z.x-S.b.l)/w)===c;q.at=t;q.c=c;for(const e of foes)if(on(e)||!small(e))zap(e,small(e)?24:12,15);S.hostile=S.hostile.filter(b=>!on(b))}break;
 case 'shy':q.r=26+150*u;for(const e of foes){const d=at(e,p)||1;if(d<q.r+e.r){if(small(e)){e.x=p.x+(e.x-p.x)/d*(q.r+e.r);e.y=p.y+(e.y-p.y)/d*(q.r+e.r);if(e.x<10+e.r||e.x>S.w-10-e.r||e.y<35+e.r||e.y>S.h-35-e.r)damage(e,999,false,16)}}if(t%10===0&&d<q.r+e.r+5)zap(e,10,16)}clear(p,q.r);break;
 case 'sub':if(S.god%40===20&&S.echoes.length){const z=S.echoes.reduce((a,b)=>at(b,p)>at(a,p)?b:a),old=origin(p);if(inView(z)){explode(p,52,30,false,'#6cc0ff',17);p.x=clamp(z.x,S.b.l+2,S.b.r-2);p.y=clamp(z.y,S.b.t+5,S.b.b-2);S.arcs.push({path:[old,origin(p)],life:16});explode(p,52,30,false,'#6cc0ff',17)}}break;
 case 'cat':for(const c of S.cats)if(c.tmp&&c.cool>14)c.cool=14;break
 }
 if(!(S.god>0))endGod()
}
// Placeholder art for the 18 scenes; on the list for Codex.
function drawGod(t){
 const q=S.gq;if(!q||!(S.god>0))return;const p=S.p,k=q.k,u=1-S.god/S.godLen,cx=round(S.cam.x),cy=round(S.cam.y),wash=(c,a)=>{g.globalAlpha=a;box(g,cx+9,cy+34,174,268,c);g.globalAlpha=1};
 glow(g,p.x,p.y,34+4*sin(t*9),'#ffd45a88');
 if(k==='blade')for(let i=0;i<3;i++){const a=t*11+i*TAU/3;for(let j=0;j<16;j++){const b=a-j*.07;box(g,p.x+cos(b)*(q.r-j*.5),p.y+sin(b)*(q.r-j*.5),4-j/5,4-j/5,j<5?'#fffbc7':'#ffbd42')}}
 if(k==='plague'&&q.c){g.fillStyle='#7bd63a';g.globalAlpha=.24;g.beginPath();q.poly.forEach((z,i)=>{const x=q.c.x+(z.x-q.c.x)*q.r,y=q.c.y+(z.y-q.c.y)*q.r;i?g.lineTo(x,y):g.moveTo(x,y)});g.fill();g.globalAlpha=1;for(let i=0;i<12;i++){const a=i*2.4+t*.3,r=(i*17+t*20)%(40*q.r);box(g,q.c.x+cos(a)*r,q.c.y+sin(a)*r,2,2,'#d3fc6b')}}
 if(k==='soul'){ring(g,p.x,p.y,round(q.r),'#ff5a7a');for(let i=0;i<8;i++){const a=t*3+i*TAU/8;box(g,p.x+cos(a)*q.r-1,p.y+sin(a)*q.r-1,3,3,'#ffd0d8')}}
 if(k==='clock'){wash('#8a93b8',.3);const a=t*2;pixelLine(g,p.x,p.y,p.x+cos(a)*46,p.y+sin(a)*46,'#7ffff0',2);pixelLine(g,p.x,p.y,p.x+cos(a/12)*30,p.y+sin(a/12)*30,'#ffffff',2);ring(g,p.x,p.y,50,'#7ffff0');for(let i=0;i<12;i++)box(g,p.x+cos(i*TAU/12)*50-1,p.y+sin(i*TAU/12)*50-1,3,3,'#ffffff')}
 if(k==='night'){wash('#03051a',.8);for(const e of S.enemies){box(g,e.x-3,e.y,2,2,'#ff4a5c');box(g,e.x+2,e.y,2,2,'#ff4a5c')}glow(g,S.decoy.x,S.decoy.y,30,'#6f7fc4aa');if(S.god%60>50)ring(g,S.decoy.x,S.decoy.y,82,'#8fd8ff')}
 if(k==='rebel')wash('#ff4fa3',.1);
 if(k==='coach'){const s=2.2+q.rep*.14;g.globalAlpha=.5;hero(g,p.x,p.y+8*s,s,true,t,p.dir,false);g.globalAlpha=1;num(g,q.rep,p.x-(q.rep>9?12:6),p.y-34-q.rep*2,'#ffe27a',2)}
 if(k==='guide'){pixelLine(g,p.x+9,p.y-34,p.x+9,p.y,'#e8fff4',2);box(g,p.x+11,p.y-34,16+round(sin(t*8)*2),10,'#38c98f');box(g,p.x+13,p.y-31,9,2,'#eafff6')}
 if(k==='debt'){for(let i=0;i<9;i++){const y=(i*37+t*70)%90;box(g,p.x-30+i*7,p.y-50+y,5,7,'#fff6de');box(g,p.x-29+i*7,p.y-48+y,3,1,'#ff6d84')}num(g,q.rep,p.x-(q.rep>9?12:6),p.y-36,'#ff9db3',2)}
 if(k==='rider'){const d=p.dir?1:-1;for(let i=0;i<7;i++)box(g,p.x+d*(10+(i*13+t*180)%44),p.y-8+i*3,10,1,i%2?'#7fe3d8':'#ffffff');box(g,p.x-10,p.y+5,20,4,'#ff7fae');box(g,p.x-9,p.y+8,5,5,'#1a2040');box(g,p.x+5,p.y+8,5,5,'#1a2040')}
 if(k==='claw'&&q.z&&S.tick-q.at<26){const v=(S.tick-q.at)/26,x=q.z.x,y=q.z.y-60*v;pixelLine(g,x,cy+24,x,y-18,'#b07cf0',3);box(g,x-9,y-20,19,8,'#e8d8ff');for(const s of [-1,1]){pixelLine(g,x+s*8,y-14,x+s*26,y+2,'#ff8ad0',4);pixelLine(g,x+s*26,y+2,x+s*12,y+20,'#ff8ad0',4)}ring(g,x,q.z.y,56,'#ff8ad0')}
 if(k==='drill'){const w=(S.b.r-S.b.l)/4,v=S.tick-q.at;if(q.rep)for(let i=0;i<4;i++){g.globalAlpha=i===q.c?.42*(1-v/20):.08;box(g,S.b.l+i*w+1,cy+34,w-2,268,['#ff5a7a','#ffd45a','#7dffb0','#6cd9ff'][i]);g.globalAlpha=1}}
 if(k==='shy'){g.globalAlpha=.16;oval(g,p.x,p.y,round(q.r/4)*4,round(q.r/4)*4,'#b8c4ff');g.globalAlpha=1;ring(g,p.x,p.y,round(q.r),'#dbe4ff')}
 if(k==='sub')for(const e of S.echoes)ring(g,e.x,e.y,11,'#6cc0ff');
 if(k==='archer'&&S.tick%8<4){const c=cos(q.a),s=sin(q.a);pixelLine(g,p.x,p.y,p.x+c*24,p.y+s*24,'#ffe48a',2)}
}
// Screen space: how many so far, and how long it lasts.
function godHud(){
 if(S.flashAt!==undefined){const v=S.tick-S.flashAt;if(v>=0&&v<14&&!calm.matches){g.globalAlpha=.5*(1-v/14);box(g,0,24,192,288,'#fff6d8');g.globalAlpha=1}}
 if(!(S.god>0)||!S.gq)return;const n=S.kills-S.gq.k0,s=String(n),z=n>99?3:n>29?3:2,w=s.length*6*z;
 for(let i=0;i<4;i++){g.globalAlpha=.3+.12*sin(S.tick*.2);box(g,9+i,34+i,174-i*2,1,'#ffd45a');box(g,9+i,301-i,174-i*2,1,'#ffd45a');box(g,9+i,34+i,1,268-i*2,'#ffd45a');box(g,182-i,34+i,1,268-i*2,'#ffd45a');g.globalAlpha=1}
 if(n){for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1],[1,2]])num(g,s,96-w/2+x,40+y,'#2a1030',z);num(g,s,96-w/2,40,S.tick%8<4?'#fff6c4':'#ffd45a',z)}
 box(g,60,30,72,4,'#0b1026');box(g,61,31,70*S.god/S.godLen,2,'#ffd45a')
}
// Gauge in the bottom right corner: a star that fills up.
function furyHud(){
 if(S.stage<2)return;const own=awake(),on=S.god>0,v=on?S.god/S.godLen:clamp(S.fury/godNeed(),0,1),wait=!on&&S.tick<S.godAt,col=own?'#ffd45a':'#8fe9ff';
 box(g,150,331,38,17,'#141c40');spark(g,158,339,on||v>.95?5:4,wait?'#4a5680':on&&S.tick%8<4?'#ffffff':col);box(g,166,337,20,5,'#2d3957');box(g,166,337,20*v,5,wait?'#5d6d9c':col);box(g,166,337,20*v,1,'#ffffff')
}
