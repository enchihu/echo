// ----- The rooftop: the fourth and last floor. Kill faster and more of them come, with life that never grows.
// Then the last boss, and at half its life every walk of the whole run comes back at once.
const TIDE=40,LATE=180;
const climb=()=>wipe(()=>{S.stage=TOP;S.door={rule:null,boss:'king',mult:S.mult};enterStage()});
function tideStep(t){
 if(t%10)return;
 const sec=t/60,want=S.boss||t>=S.callT?10:min(44,18+sec*.75),now=S.enemies.length+S.summons.length;
 if(now<want)horde(min(8,ceil(want-now)),true)
}
// Whoever cleared the tower last waits on the roof: you, or the friend behind the challenge link.
const champ=()=>RIVAL?RIVAL.hero:S.champ;
const champName=()=>RIVAL?RIVAL.nick:SAVE.champ?'上次通關的你':'另一個你';
// The whole room flashes; the only safe spots are where your ghosts are.
const boomR=e=>30+(e.stack?5*e.stack:0);
function boomStep(t){
 const e=S.boss;if(S.stage!==TOP||S.over||S.backAt||!e||!(e.hp>0))return;
 const c=t-S.bossIn;
 if(c>=330&&(c-330)%660===0&&S.echoes.length){S.boom=t+140;message('躲進分身的圈！',2.2,true);sfx('warn')}
 if(S.boom===t){
 const safe=S.echoes.some(q=>at(q,S.p)<boomR(q));S.boom=0;S.hostile=[];S.shake=9;S.flashAt=t;chirp(120,40,.4,.07,'sawtooth');
 if(safe)halo(S.p.x,S.p.y,'#7fffea');else hurt(null,'king')
 }
}
// Every five second loop of the run, rebuilt from the route that is drawn on the result card.
function allBack(){
 const segs=[],list=[];for(const a of S.route)for(let i=0;i+30<=a.length;i+=30)segs.push(a.slice(i,i+30));
 const n=min(30,segs.length);for(let i=0;i<n;i++)list.push(segs[floor(i*segs.length/n)]);
 S.backAt=S.tick;S.boom=0;S.hostile=[];S.inv=max(S.inv,90);
 list.forEach((k,j)=>{
 const path=[];for(let i=0;i<PERIOD;i++){const a=k[floor(i/10)],z=k[floor(i/10)+1]||a,u=i%10/10;path.push({x:clamp(a[0]+(z[0]-a[0])*u,left+3,right-3),y:clamp(a[1]+(z[1]-a[1])*u,topY+6,bottom-3),dir:z[0]<a[0],moving:true})}
 const q=path[beat(S.tick)%PERIOD];S.echoes.push({...q,path,cool:floor(S.grng()*30),born:S.style==='timed'?S.tick-300+j*10:S.tick,mirror:false,stack:0});halo(q.x,q.y,'#7fffea')});
 if(S.lv[9]){const e=S.echoes.find(q=>q.stack);if(e){e.stack=12;S.echoes=[e]}}
 S.shake=10;slowmo(1.1,.25);buzz([30,40,30,40,60]);message(S.lv[9]?'練了整局，就等這一下！':'整局的你，都回來了！',2.6);sfx('clear');godStart(600)
}
// Declared as functions: the title screen needs them before this file has run.
function winOf(k){const q=obj(SAVE.wins[k]);return {n:count(q.n),t:count(q.t)}}
function clears(){return HK.reduce((n,k)=>n+winOf(k).n,0)}
// Beating the last boss ends the run as a win. Going on is a choice made on the result screen.
function triumph(){
 const q=S.grave||S.p;S.won=S.elapsed;S.score+=8000+S.hp*500+max(0,round((330-S.elapsed/60)*60));
 for(const e of S.enemies)burst(e.x,e.y,'#ffdf7f',8,60);S.hostile=[];S.summons=[];S.enemies=[];S.boss=null;S.inv=0;endGod();
 blast(q,60,'#ffdf7f');burst(q.x,q.y,'#ffdf7f',70,150);burst(q.x,q.y,'#ff6fc4',40,110);halo(q.x,q.y,'#ffffff');S.shake=0;buzz([40,50,40,50,90]);chirp(340,1420,.54,.06,'triangle');sfx('clear');
 $('message').style.opacity=0;resetInput();
 const old=winOf(S.hero),t=max(1,round(S.won/60));S.before=old.t;S.crowned=!old.n;
 SAVE.wins[S.hero]={n:old.n+1,t:old.t?min(old.t,t):t};SAVE.champ=S.hero;if(S.style)SAVE.tally['s-'+S.style]=1;persist();check('win');
 bigWord('通關成功');scene2('triumph',2.7,()=>{mode='won';guideDone();render();panel()})
}
function bigWord(v){const q=$('bigword');q.textContent=v;q.hidden=false;q.className='';void q.offsetWidth;q.className='go';setTimeout(()=>q.hidden=true,2600)}
// Coins of the climb are paid already; overtime is a second, separate payment.
function workLate(){
 if(mode!=='won'||!S.won||S.over||performance.now()<lockTime)return;
 S.late={kills:S.kills};S.paid=false;S.id++;S.pay=null;S.dead=false;
 $('veil').hidden=true;resetInput();unlock();chirp(355,1030,.2);mode='run';t0=performance.now();acc=0;overtime();render()
}
function overtime(){
 S.over=S.tick;S.boss=null;S.backAt=0;S.mult=1;setRule(null);S.hp=S.hpMax;S.hostile=[];S.summons=[];S.enemies=[];S.next=S.tick+60;rng=seed(mix(S.seed,3));S.inv=90;S.mendFill=0;
 S.echoes=S.lv[9]?S.echoes.slice(0,1):S.echoes.slice(-ghostCap());S.ghostAt=S.tick+gap();buzz([25,40,45]);message('加班開始！撐 3 分鐘就下班',2.6);burst(S.p.x,S.p.y,'#ffdf7f',30,90)
}
function lateStep(t){
 const o=t-S.over;if(o%60===0)S.score+=100;if(o%3600===0&&o)message('還剩 '+(LATE-o/60)/60+' 分鐘',1.6);
 if(t>=S.next){const want=min(48,16+o/60*.25);if(S.enemies.length+S.summons.length<want)horde(3+floor(o/1500),true);S.next=t+max(22,round(46-o*.0025))}
 if(o%2100===1200)callBoss(S.plan.beasts[floor(o/2100)%4]);
 if(o%1800===900){const k=S.plan.all[floor(o/1800)%6];setRule(k);message(RULES[k][0]+'　'+RULES[k][2],2.4)}
 if(o===LATE*60){S.offWork=true;S.score+=20000;S.enemies=[];S.hostile=[];S.summons=[];S.boss=null;endGod();check('late');resetInput();bigWord('準時下班');scene2('triumph',2.4,()=>{mode='won';render();panel()})}
}
