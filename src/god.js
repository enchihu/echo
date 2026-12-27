// ----- Awakening: the heart of a run. Every so many monsters beaten, nothing can hurt you for a few seconds,
// and every hero has a scene of his own. The rule is a plain count, the same on every floor and in overtime.
// With three things trained to the top, every hit of the scene also carries what was trained.
const GOD={first:40,need:80,len:240,hit:.7,boss:.5};
const godNeed=()=>S.gods?GOD.need:GOD.first;
const small=e=>e.type!=='boss'&&e.type!=='foe';
function feed(){if(S.god>0)return;S.fury++;if(S.guide&&!S.gods&&S.fury===20)message('再打倒 '+(GOD.first-20)+' 隻怪就覺醒',1.8)}
function godStart(){
 let k=S.hero;if(k==='gacha'){const a=HK.filter(h=>h!=='gacha');k=a[floor(S.grng()*a.length)];SAVE.tally['g-'+k]=1}
 const p=S.p;S.god=S.godLen=GOD.len;S.fury=0;S.gods++;
 const q=S.gq={k,n:0,rep:0,r:0,a:0,at:0,k0:S.kills,from:S.tick,poly:Array.from({length:12},(_,i)=>({x:p.x+48*cos(i*TAU/12),y:p.y+48*sin(i*TAU/12)}))};
 if(k==='night'){S.hide=S.god;S.decoy=origin(p)}
 if(k==='cat')for(let i=0;i<12;i++)S.cats.push({x:20+i*13,y:46+(i%2)*240,cool:i*3,tmp:true});
 if(S.hero==='gacha')skin=k;
 S.shout={text:awake()?trioName()+'！':TXT.god[k],at:S.tick};S.shake=max(S.shake,6);S.flashAt=S.tick;blast(p,58,'#ffd45a');burst(p.x,p.y,'#ffe27a',30,110);message('★ 覺醒！',1.2);sfx('awake');buzz([15,20,30]);slowmo(.3,.35)
}
function endGod(){
 if(!(S.god>0)&&!S.gq)return;const q=S.gq;if(q&&mode==='run')sfx('collapse');S.god=0;S.gq=null;if(!q)return;skin=S.hero;
 // The moment ends with a clean room: everything that came for the show goes with it.
 if(mode==='run'){S.summons=S.summons.filter(z=>z.pack!==DRY);let n=0;for(const e of S.enemies)if(e.pack===DRY&&e.hp>0){n++;damage(e,9999,false,primary())}if(n){blast(S.p,96,'#ffd45a');S.shake=max(S.shake,6)}}
 const n=S.kills-q.k0;S.fury=0;
 if(q.k==='shy')wideBlast(30,16);S.cats=S.cats.filter(c=>!c.tmp);if(q.k==='night')S.hide=0;
 S.inv=max(S.inv,40);
 if(n>S.bestGod)S.bestGod=n;if(n>7)S.shout={text:'清了 '+n+' 隻！',at:S.tick};check('god')
}
// While nothing can hurt you the room fills up, so there is always something to mow down. These drop no experience.
const DRY={left:1e9,dry:true};
function godStep(t){
 const p=S.p,foes=S.enemies.filter(e=>e.hp>0);
 if(!(S.god>0)){if(S.fury>=godNeed())godStart();else return}
 const q=S.gq,u=1-S.god/S.godLen,K=GOD.hit,zap=(e,d,src)=>damage(e,K*(small(e)?d:d*GOD.boss),false,src),clear=(z,r)=>{S.hostile=S.hostile.filter(b=>at(b,z)>r)};S.god--;S.rage=max(S.rage,2);
 if(S.god>50&&t%12===0&&!onRoof()&&!S.over){const want=awake()?22:14,now=S.enemies.length+S.summons.length;if(now<want)horde(min(6,want-now),true,DRY)}

 switch(q.k){
 case 'blade':q.r=min(92,44+.8*(S.kills-q.k0));if(t%8===0)for(const e of foes)if(at(e,p)<q.r+e.r)zap(e,16,0);clear(p,q.r);break;
 case 'archer':if(hypot(p.vx,p.vy)>.2)q.a=Math.atan2(p.vy,p.vx);if(t%4===0)for(let i=0;i<3;i++){const o=(S.grng()-.5)*190,c=cos(q.a),s=sin(q.a);S.shots.push({x:clamp(p.x-c*70-s*o,S.b.l,S.b.r),y:clamp(p.y-s*70+c*o,S.b.t,S.b.b),vx:c*4.6,vy:s*4.6,life:60,echo:false,power:12*K,src:1,hits:[],big:true})}if(t%20===0)S.hostile=[];break;
 case 'plague':{const c=q.c??=q.poly.reduce((a,b)=>({x:a.x+b.x/q.poly.length,y:a.y+b.y/q.poly.length}),{x:0,y:0}),k=q.r=1+2.4*u,wet=z=>inside({x:c.x+(z.x-c.x)/k,y:c.y+(z.y-c.y)/k},q.poly)||at(z,p)<34;if(t%10===0)for(const e of foes)if(wet(e)){e.venom=3.2;zap(e,11,2)}S.hostile=S.hostile.filter(b=>!wet(b));break}
 case 'storm':{const path=[p,...S.echoes].map(origin),near=(z,w)=>path.some((b,i)=>i&&nearSegment(z,path[i-1],b,w));if(t%12===0)S.arcs.push({path,life:14,extra:true});if(t%6===0)for(const e of foes)if(near(e,10+e.r)||path.length>2&&inside(e,path)||at(e,p)<34)zap(e,9,4);S.hostile=S.hostile.filter(b=>!near(b,8)&&at(b,p)>30);break}
 case 'soul':q.r=min(62,28+q.n*.7);for(const e of foes)if(at(e,p)<q.r+e.r){if(small(e)){damage(e,999,false,3);if(++q.n%16===0)mend()}else if(t%20===0)zap(e,60,3)}clear(p,q.r);break;
 case 'clock':for(const e of foes)e.freeze=max(e.freeze||0,2);for(const b of S.hostile){b.x-=b.vx;b.y-=b.vy}for(let i=0;i<2;i++){for(const e of S.echoes)shoot(e,true);shoot(p,false)}break;
 case 'night':if(S.god%60===0)for(const e of foes){if(at(e,S.decoy)<82+e.r)zap(e,60,6);else if(at(e,p)<48+e.r)zap(e,34,6)}break;
 case 'rebel':for(const b of S.hostile)S.shots.push({x:b.x,y:b.y,vx:-b.vx*2.6,vy:-b.vy*2.6,life:70,echo:false,power:20*K,src:7,hits:[]});S.hostile=[];for(const e of foes)if(small(e))shove(e,p,1.1);if(t%12===0){const e=foes[floor(S.grng()*foes.length)];if(e)explode(e,36,16*K,false,'#ff4fa3',7)}break;
 case 'coach':if(S.god%30===0){q.rep++;const r=46+6*q.rep;explode(p,r,(14+3*q.rep)*K,true,'#ffd45a',9);for(const e of foes)if(at(e,p)<r)shove(e,p,10);clear(p,r)}break;
 case 'guide':for(const e of foes)if(small(e))e.lured=t;if(u>.4&&S.god%5===0){const z=S.echoes[0]||p,e=foes.filter(small).sort((a,b)=>at(a,z)-at(b,z))[0]||foes[0];if(e)explode(e,34,26*K,true,'#6ff0b0',10)}break;
 case 'rider':if(p.moving)for(const e of foes)if(at(e,p)<e.r+19&&t>=(e.run||0)){e.run=t+14;zap(e,30,12);shove(e,p,16);if(++q.n%5===0)explode(p,50,20*K,false,'#7fe3d8',12)}clear(p,24);break;
 case 'claw':for(const e of foes)if(small(e))e.hold=max(e.hold||0,2);if(S.god%36===0&&foes.length){let z=foes[0],n=0;for(const e of foes){const m=foes.filter(o=>at(o,e)<56).length;if(m>n){n=m;z=e}}q.z=origin(z);q.at=t;for(const e of foes)if(at(e,q.z)<56)damage(e,small(e)?999:120*K*GOD.boss,false,13);S.shake=max(S.shake,4)}break;
 case 'debt':if(S.god%30===0){q.rep++;const r=46+7*q.rep;explode(p,r,(14+4*q.rep)*K,false,'#ff8fa6',11);clear(p,r)}break;
 case 'drill':for(const e of foes)if(small(e))e.hold=max(e.hold||0,2);if(S.god%15===0){const w=(S.b.r-S.b.l)/4,c=q.rep++%4,on=z=>floor((z.x-S.b.l)/w)===c;q.at=t;q.c=c;for(const e of foes)if(on(e)||!small(e))zap(e,small(e)?24:12,15);S.hostile=S.hostile.filter(b=>!on(b))}break;
 case 'shy':q.r=26+150*u;for(const e of foes){const d=at(e,p)||1;if(d<q.r+e.r){if(small(e)){e.x=p.x+(e.x-p.x)/d*(q.r+e.r);e.y=p.y+(e.y-p.y)/d*(q.r+e.r);if(e.x<10+e.r||e.x>S.w-10-e.r||e.y<35+e.r||e.y>S.h-35-e.r)damage(e,999,false,16)}}if(t%10===0&&d<q.r+e.r+5)zap(e,10,16)}clear(p,q.r);break;
 case 'sub':if(S.god%40===20&&S.echoes.length){const z=S.echoes.reduce((a,b)=>at(b,p)>at(a,p)?b:a),old=origin(p);if(inView(z)){explode(p,52,30*K,false,'#6cc0ff',17);p.x=clamp(z.x,S.b.l+2,S.b.r-2);p.y=clamp(z.y,S.b.t+5,S.b.b-2);S.arcs.push({path:[old,origin(p)],life:16});explode(p,52,30*K,false,'#6cc0ff',17)}}break;
 case 'cat':for(const c of S.cats)if(c.tmp&&c.cool>14)c.cool=14;break;
 case 'idol':{const l=q.line??=[];if(t%2===0){l.push(origin(p));if(l.length>46)l.shift()}const on=z=>l.length>5&&inside(z,l)||l.some((b,i)=>i&&nearSegment(z,l[i-1],b,11+(z.r||0)))||at(z,p)<26;if(t%8===0)for(const e of foes)if(on(e))zap(e,17,25);S.hostile=S.hostile.filter(b=>!on(b));break}
 case 'mover':q.a+=.17;for(let i=0;i<3;i++){const r=26+i*25,a=q.a*(1-.12*i)+i*2.1,z={x:p.x+cos(a)*r,y:p.y+sin(a)*r};(q.box??=[])[i]=z;for(const e of foes)if(at(e,z)<16+e.r&&t>=(e.run||0)){e.run=t+9;zap(e,26,26);shove(e,p,9)}clear(z,17)}break;
 case 'ball':{const l=q.l??=Array.from({length:9},(_,i)=>({x:p.x,y:p.y,vx:4.6*cos(i*TAU/9),vy:4.6*sin(i*TAU/9)}));for(const o of l){o.x+=o.vx;o.y+=o.vy;const b=S.b;if(o.x<b.l+3||o.x>b.r-3){o.vx*=-1;o.x=clamp(o.x,b.l+3,b.r-3)}if(o.y<b.t+5||o.y>b.b-3){o.vy*=-1;o.y=clamp(o.y,b.t+5,b.b-3)}for(const e of foes)if(at(e,o)<9+e.r&&t>=(e.run||0)){e.run=t+9;zap(e,22,27);shove(e,{x:e.x-o.vx,y:e.y-o.vy},9)}}if(S.god%70===0)for(const [i,o] of l.entries()){const e=foes[i%max(1,foes.length)];if(e){const a=Math.atan2(e.y-o.y,e.x-o.x);o.vx=4.6*cos(a);o.vy=4.6*sin(a)}}if(t%10===0)clear(p,40);break}
 case 'slack':for(const e of foes)e.freeze=max(e.freeze||0,2);for(const b of S.hostile){b.x-=b.vx;b.y-=b.vy}if(S.god%9===0&&foes.length){const e=foes[floor(S.grng()*foes.length)],z=S.echoes.length?S.echoes[q.rep++%S.echoes.length]:p;S.arcs.push({path:[origin(z),origin(e)],life:12,extra:true});explode(e,34,30*K,true,'#9fd0ff',28)}break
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
 if(k==='idol'&&q.line&&q.line.length>3){g.beginPath();q.line.forEach((z,i)=>i?g.lineTo(z.x,z.y+5):g.moveTo(z.x,z.y+5));g.closePath();g.globalAlpha=.3;g.fillStyle='#ff8ad0';g.fill();g.globalAlpha=1;q.line.forEach((z,i)=>{const prev=q.line[(i+q.line.length-1)%q.line.length];{pixelLine(g,prev.x,prev.y+5,z.x,z.y+5,'#ff8ad0',4);pixelLine(g,prev.x,prev.y+5,z.x,z.y+5,'#fff0fa',1)}});for(let i=0;i<5;i++){const u=(t*.8+i/5)%1;rawStamp(g,heart,hpOn,round(p.x-14+i*7),round(p.y-20-u*22))}}
 if(k==='mover'&&q.box)q.box.forEach((z,i)=>{rope(p,z,'#e0b070');glow(g,z.x,z.y,20,'#ffffff55');stamp(g,i===1?washArt:fridgeArt,i===1?washMap:fridgeMap,z.x-8,z.y-10,1.5)});
 if(k==='ball'&&q.l)for(const o of q.l)drawBall({...o,by:S.p,chain:3,fire:false,roll:S.tick*3});
 if(k==='slack'){wash('#1c2f86',.29);
 for(const a of S.arcs)if(a.extra&&a.path.length===2){
 const [start,end]=a.path,u=clamp(1-a.life/12,0,1);
 g.globalAlpha=.74;hero(g,start.x+(end.x-start.x)*u,start.y+(end.y-start.y)*u+6-sin(PI*u)*17,.72,true,t,false,true);g.globalAlpha=1;
 if(u>.6)spark(g,end.x,end.y,round(9*(1-u)), '#f1fcff')}
 for(const e of S.enemies){const u=(t*.8+e.wob)%1;g.globalAlpha=1-u;box(g,e.x+4,e.y-e.r-4-u*9,4,1,'#cfe4ff');pixelLine(g,e.x+7,e.y-e.r-4-u*9,e.x+4,e.y-e.r-1-u*9,'#cfe4ff');box(g,e.x+4,e.y-e.r-1-u*9,4,1,'#cfe4ff');g.globalAlpha=1}}
 auraArt(q,t);
 if(k==='archer'&&(calm.matches||S.tick%8<4)){const c=cos(q.a),s=sin(q.a);pixelLine(g,p.x,p.y,p.x+c*24,p.y+s*24,'#ffe48a',2)}
}
// Three at the top: what was trained to the top circles the hero for the rest of the run, wider while nothing can hurt him.
function trioArt(p,t){
 if(!awake())return;const l=S.trio,r=S.god>0?25+3*sin(t*6):13;
 l.forEach((c,i)=>{const a=t*(S.god>0?5:2.4)+i*TAU/l.length,x=round(p.x+cos(a)*r),y=round(p.y-1+sin(a)*r*.8);glow(g,x,y,8,itemCol(c)+'aa');spark(g,x,y,4,'#0a0f26');spark(g,x,y,3,itemCol(c));box(g,x,y,1,1,'#ffffff')})
}
// Screen space: how many so far, and how long it lasts.
function godHud(){
 if(S.flashAt!==undefined){const v=S.tick-S.flashAt;if(v>=0&&v<14&&!calm.matches){g.globalAlpha=.5*(1-v/14);box(g,0,24,192,288,'#fff6d8');g.globalAlpha=1}}
 if(!(S.god>0)||!S.gq)return;const n=S.kills-S.gq.k0,s=String(n),z=n>99?4:n>29?3:2,w=s.length*6*z;
 for(let i=0;i<4;i++){g.globalAlpha=.3+.12*sin(S.tick*.2);box(g,9+i,34+i,174-i*2,1,'#ffd45a');box(g,9+i,301-i,174-i*2,1,'#ffd45a');box(g,9+i,34+i,1,268-i*2,'#ffd45a');box(g,182-i,34+i,1,268-i*2,'#ffd45a');g.globalAlpha=1}
 if(n>=30)for(const side of [-1,1])for(let j=0;j<(n>=100?3:1);j++)spark(g,96+side*(w/2+7+j*5),46+j*3,3,j?'#ff9474':'#ffe19f');
 if(n){for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1],[1,2]])num(g,s,96-w/2+x,40+y,'#2a1030',z);num(g,s,96-w/2,40,(!calm.matches&&S.tick%8<4)?'#fff6c4':'#ffd45a',z)}
 box(g,60,30,72,4,'#0b1026');box(g,61,31,70*S.god/S.godLen,2,'#ffd45a')
}
// Bottom right corner: a star, how many monsters are still missing, and a bar. While it lasts the bar runs down.
function furyHud(){
 const on=S.god>0,need=godNeed(),left_=max(0,need-S.fury),v=on?S.god/S.godLen:clamp(S.fury/need,0,1),near=!on&&left_<11,blink=!calm.matches&&S.tick%16<8,col=on||near?'#ffd45a':'#8fe9ff';
 box(g,148,330,40,18,'#141c40');if(on||near)glow(g,157,338,13,'#ffd45a88');spark(g,157,338,on||near&&blink?5:4,on&&blink?'#ffffff':col);
 if(on)num(g,Math.ceil(S.god/60),173,332,'#ffd45a');else num(g,left_,left_>99?167:left_>9?170:173,332,near?'#ffe9a0':'#d6f3ff');
 box(g,152,343,34,3,'#2d3957');box(g,152,343,34*v,3,col);box(g,152,343,34*v,1,'#ffffff')
}

// World-space ornament. All radii come from godStep. No simulation random draws.
function auraArt(q,t){
 const p=S.p,k=q.k,x=p.x,y=p.y,r=q.r,age=S.tick-q.from;
 const gold='#ffce59',mint='#7efbeb',pink='#ff7bae',ice='#a2cdff',white='#fff6d7';
 const L=(a,b,c,d,f,w)=>pixelLine(g,a,b,c,d,f,w),B=(a,b,w,h,c)=>box(g,a,b,w,h,c);
 const orbit=(z,R,n,turn,draw)=>{for(let i=0;i<n;i++){let a=turn+i*TAU/n;draw(z.x+R*cos(a),z.y+R*sin(a),a,i)}};
 const rim=(z,R,c,n=12)=>{if(R<2)return;ring(g,z.x,z.y,round(R),c+'91');orbit(z,R,n,t*.5,(a,b,A,i)=>{L(a,b,a-4*cos(A),b-4*sin(A),c);if(!(i%3))spark(g,a,b,2,white)})};
 const chevron=(a,b,A,c)=>{for(let s of [-1,1])L(a,b,a-5*cos(A+s*.72),b-5*sin(A+s*.72),c,2)};
 if(S.hero==='gacha'&&age<65){
  const u=age/65;orbit(p,12+u*52,8,u*PI,(a,b,A,i)=>{B(a-5,b-7,11,15,gold);B(a-4,b-6,9,13,'#612567');g.drawImage(icons[(i+floor(age/5))%19].canvas,round(a)-4,round(b)-4,9,9)});
  spark(g,x,y-21,round(8*(1-u)),white)
 }
 switch(k){
 case 'blade':rim(p,r,gold);orbit(p,r,3,t*11,(a,b,A)=>{
  let c=a-18*cos(A),d=b-18*sin(A);L(c,d,a,b,'#d85d34',4);L(c,d,a,b,white,2);L(c-4*sin(A),d+4*cos(A),c+4*sin(A),d-4*cos(A),gold,2)
 });break;
 case 'archer':{
  let c=cos(q.a),s=sin(q.a);for(let i=-90;i<=90;i+=15){let v=-55+(S.tick%24)*2;chevron(x+v*c-s*i,y+v*s+c*i,q.a,'#8ffde5a8')}
  for(const b of S.shots)if(b.src===1&&b.big){L(b.x,b.y,b.x-b.vx*3,b.y-b.vy*3,'#ffdb72');chevron(b.x,b.y,Math.atan2(b.vy,b.vx),white)}break
 }
 case 'plague':if(q.c){let prev;for(let i=0;i<=q.poly.length;i++){const z=q.poly[i%q.poly.length],a=q.c.x+(z.x-q.c.x)*r,b=q.c.y+(z.y-q.c.y)*r;
 if(prev)L(...prev,a,b,'#acfe5d');if(i%4===0)ring(g,a,b-((t*19+i)%12),2,'#d7ffc6');prev=[a,b]}}break;
 case 'storm':{let last=p;rim(p,34,ice);g.beginPath();g.moveTo(x,y);
 for(const z of S.echoes){g.lineTo(z.x,z.y);const A=Math.atan2(z.y-last.y,z.x-last.x);
 for(let s of [-10,10])L(last.x-s*sin(A),last.y+s*cos(A),z.x-s*sin(A),z.y+s*cos(A),'#9fbfff83');
 spark(g,z.x,z.y,4,white);last=z}g.fillStyle='#86ccff29';g.fill();break}
 case 'soul':orbit(p,r,24,-t,(a,b,A,i)=>{const d=i%3?4:9;L(a,b,a-d*cos(A),b-d*sin(A),white,2);if(i%3===0)spark(g,a,b,3,pink)});break;
 case 'clock':orbit(p,46,60,-PI/2,(a,b,A,i)=>{B(a,b,1,1,i%5?ice:gold);if(i%15===0)spark(g,a,b,3,gold)});for(const b of S.hostile)ring(g,b.x,b.y,4,mint);break;
 case 'night':rim(S.decoy,82,'#9985fe');rim(p,48,ice);orbit(S.decoy,82*(1-S.god%60/60),6,t,(a,b)=>spark(g,a,b,2,ice));break;
 case 'rebel':orbit(p,25+(age*2)%70,10,t*.35,(a,b,A)=>{chevron(a,b,A,pink);chevron(a-6*cos(A),b-6*sin(A),A,white)});break;
 case 'coach':case 'debt':{const coach=k==='coach',c=coach?gold:pink,R=46+q.rep*(coach?6:7);if(q.rep)rim(p,R,c);
 orbit(p,R*(1-S.god%30/30),10,t*.13,(a,b,A,i)=>{if(coach){B(a-3,b-2,6,5,'#cc5732');B(a-2,b-3,4,2,gold)}else{B(a-5,b-3,11,7,i%2?pink:ice);B(a-5,b-2,11,2,'#302053');B(a+1,b+1,3,1,white)}});break}
 case 'guide':{const leader=S.echoes[0]||p;const next=S.enemies.filter(small).sort((a,b)=>at(a,leader)-at(b,leader))[0]||S.enemies[0];if(next)rim(next,34,mint);
 for(const e of S.enemies)if(e.lured>S.tick-3){let A=Math.atan2(leader.y-e.y,leader.x-e.x);chevron(e.x,e.y-10,A,'#7affb8')}break}
 case 'rider':rim(p,19,mint,6);for(let i of [-7,7]){ring(g,x+i,y+10,3,white);B(x+i,y+9,2,2,pink)}B(x+(p.dir?4:-12),y-4,8,9,pink);B(x+(p.dir?4:-12),y-2,8,2,white);break;
 case 'claw':if(q.z){rim(q.z,56,pink,8);orbit(q.z,56,4,0,(a,b,A)=>chevron(a,b,A+PI,white));if(S.tick-q.at<26){let h=q.z.y-60*(S.tick-q.at)/26;B(q.z.x-6,h-18,13,3,'#643ba4');spark(g,q.z.x,h-16,3,white)}}break;
 case 'cat':for(const c of S.cats){let a=c.x,b=c.y-10;B(a-3,b-3,2,3,gold);B(a+2,b-3,2,3,gold);B(a-3,b,7,2,white)}
 for(let i=0;i<14;i++){let a=round(S.cam.x)+16+i*12,b=round(S.cam.y)+42+(232+i*53-age%232)%232;B(a-2,b,5,3,'#ffa458aa');for(let d of [-3,0,3])B(a+d,b-3+(d?1:0),2,2,'#ffd797aa')}break;
 case 'drill':{let w=(S.b.r-S.b.l)/4;for(let i=0;i<4;i++){const a=S.b.l+w*(i+.5),b=S.cam.y+50,c=[pink,gold,mint,ice][i];num(g,i+1,a-5,b,c,2);if(q.c===i)for(let j=0;j<5;j++)chevron(a,b+24+j*43+S.tick%15,PI/2,c)}break}
 case 'shy':orbit(p,r-3,9,-t*.45,(a,b,A,i)=>{if(i%3)spark(g,a,b,3,white);else ring(g,a,b,4,ice)});break;
 case 'sub':{let z=null,d=0;for(let e of S.echoes)if(at(e,p)>d){z=e;d=at(e,p)}if(z&&inView(z)){rim(z,52,ice,8);rim(p,52,ice,8);for(let j=0;j<4;j++){let u=(S.tick%40/40+j)/4;spark(g,x+(z.x-x)*u,y+(z.y-y)*u,2,white)}}break}
 }
}
