// Floors, the bosses with red areas, the four heroes who fight with the way they walk, and what a hero asks for before he is sold.
// node test/node.js "return checkPlaces()"   or one half: {part:0,of:2}
window.checkPlaces=async function({part=0,of=1}={}){
 const e=__e,out=[],ok=(n,v,x='')=>out.push((v?'ok   ':'FAIL ')+n+(x===''?'':'  '+x)),opts={lag:12,every:6,noise:.8,door:'safe',pathFirst:true},wait=()=>new Promise(r=>setTimeout(r)),PL=['sushi','lobby','door','gas','park'],mine=i=>i%of===part;
 const fresh=h=>{e.home();e.start(h);const s=e.S;s.enemies=[];s.shield=false;s.tick=400;return s},foe=(s,x,y,o={})=>{const z={type:'slime',x,y,r:6,hp:1e6,maxHp:1e6,speed:0,wob:0,born:0,cd:999,vx:0,vy:0,...o};s.enemies.push(z);return z};
 // ----- Bosses with red areas, on every floor they can appear on: a safe spot can always be reached, and standing still gets hit.
 const jobs=[];for(const kind of ['bot','lift','eye'])for(const stage of [1,2,3])jobs.push([kind,stage]);
 for(const [i,[kind,stage]] of jobs.entries()){if(!mine(i))continue;const raw=e.step,bad=new Set(),seen=new Set();let hits=0;
  for(const [n,seed] of [[0,77],[1,205],[2,77]]){let hp=0;const p=e.plan(seed),plan={...p,big:0,start:null,first:kind,doors:p.doors.map(d=>d.map(q=>({...q,rule:'feast',boss:kind,mult:1})))};
  e.step=()=>{raw();const S=e.S;if(S.stage>stage)throw 'done';if(S.stage<stage||e.mode!=='run')return;const b=S.boss;if(!b)return;if(b.act)seen.add(b.act);
   if(b.hp>0&&S.tick-S.bossIn<60*(n<2?26:40))b.hp=Math.max(b.hp,b.maxHp*(n<2?.4:.7));if(n===2){S.god=0;if(S.hp<hp&&S.cause!=='x')hits+=S.lastFrom===kind||1;hp=S.hp}S.hpMax=S.hp=Math.max(S.hp,8);hp=S.hp;
   for(const z of S.zones)if(z.at===S.tick-1&&z.from===kind&&S.inv<z.hit-S.tick){const same=S.zones.filter(q=>Math.abs(q.hit-z.hit)<12&&q.hit>S.tick);let best=1e9;for(let x=S.b.l;x<=S.b.r;x+=6)for(let y=S.b.t;y<=S.b.b;y+=6)if(!same.some(q=>e.inZone(q,{x,y},-2)))best=Math.min(best,Math.hypot(x-S.p.x,y-S.p.y));if(best>(z.hit-S.tick)*1.05)bad.add(b.act+' '+Math.round(best)+' px in '+(z.hit-S.tick))}};
  try{runBot({...opts,seed,first:'blade',maxTicks:60*60*5,force:{plan,bossKind:kind},...(n===2?{stand:stage,god:false}:{})})}catch(x){if(x!=='done')throw x}finally{e.step=raw}await wait()}
  ok(kind+' on floor '+stage+' can be dodged, standing still cannot',!bad.size&&seen.size===3&&hits>1,[...seen].join()+'  hits standing '+hits+'  '+[...bad].slice(0,3).join())}
 if(part)return out.join('\n');
 // ----- The plan: the big map is on floor 2 or 3 and never carries a place; the first floor is a gentle place; the wild doors are the hard ones.
 {let bad=[],all={};for(let s=1;s<=600;s++){const p=e.plan(s),r=p.doors.map(d=>d.map(q=>q.rule)),big=p.big-2;all[p.start]=1;r.flat().forEach(k=>all[k]=1);if(!['sushi','lobby','door','gas'].includes(p.start))bad.push('start '+p.start);if(r[big].some(k=>PL.includes(k)))bad.push('place on the big map');if(r.flat().includes(p.start))bad.push('same place twice');if(r.some(d=>d[0]===d[1]))bad.push('same door');if(!PL.includes(r[1-big][0]))bad.push('plain floor')}
 ok('600 plans: every rule turns up, places only where they fit',!bad.length&&Object.keys(all).length===Object.keys(e.TXT.rule).length,Object.keys(all).length+' rules '+[...new Set(bad)].join())}
 {const v=new Set();for(let s=1;s<=60;s++)v.add(e.plan(s).mob.join(''));ok('monsters arrive in different ways',v.size>18&&e.SQUADS.every(q=>q.length===3&&q.every(l=>l.every(a=>a[2]>0&&a[0]<45))),v.size+' of 27')}
 // Every place, from start to boss, with a thumb on the screen: it can be survived, and nothing gets stuck outside the walls.
 {const bad=[],lost={};for(const k of PL)for(const seed of [77,91,133]){const p=e.plan(seed),raw=e.step;e.step=()=>{raw();const S=e.S;if(S.stage>1)throw 'done';const b=S.b;if(S.p.x<b.l+1||S.p.x>b.r-1||S.p.y<b.t+4||S.p.y>b.b-1)bad.push(k+' outside');for(const z of S.enemies)if(!Number.isFinite(z.x+z.y))bad.push(k+' NaN')};let at=0;try{runBot({...opts,seed,first:'archer',force:{plan:{...p,start:k}}});at=1}catch(x){if(x!=='done')throw x}finally{e.step=raw}lost[k]=(lost[k]||0)+at;await wait()}ok('every place can be survived on floor 1',!bad.length&&Object.values(lost).every(n=>n<2),JSON.stringify(lost)+[...new Set(bad)].join())}
 // What each place does.
 {const go=(s,x,y,n)=>{e.inp={ox:0,oy:0,x,y};for(let i=0;i<n;i++){s.enemies=s.enemies.filter(z=>z.keep);s.hostile=[];e.step()}e.inp=null};let s=fresh('blade'),r=[];
 e.setRule('door');s.p.x=s.b.l+6;s.p.y=(s.b.t+s.b.b)/2;go(s,-12,0,30);r.push(s.p.x>s.b.r-40);
 s=fresh('blade');e.setRule('sushi');s.p.x=96;s.p.y=90;const x0=s.p.x;for(let i=0;i<30;i++){s.enemies=[];e.step()}r.push(s.p.x>x0+8);
 s=fresh('blade');e.setRule('lobby');const c=s.place.pillars[0];s.p.x=c.x;s.p.y=c.y+30;s.hostile=[{x:c.x-20,y:c.y,vx:1,vy:0,life:200,from:'gate'}];for(let i=0;i<30;i++){s.enemies=[];e.step()}r.push(!s.hostile.length);go(s,0,-12,60);r.push(Math.hypot(s.p.x-c.x,s.p.y-c.y)>=c.r+3);
 s=fresh('blade');e.setRule('gas');const t=s.place.tanks[0];s.p.x=t.x+5;s.p.y=t.y;const z=foe(s,t.x+24,t.y,{hp:1,keep:1});s.shots=[];s.p.cool=9999;s.inv=0;const hp=s.hp;let lit=0;for(let i=0;i<75;i++){e.step();if(s.zones.some(q=>q.from==='gas'))lit++}r.push(lit>40&&(z.hp<=0||!s.enemies.includes(z))&&s.hp<hp);
 s=fresh('blade');e.setRule('park');let cars=0;for(let i=0;i<400;i++){s.enemies=[];s.hp=s.hpMax;e.step();if(e.mode!=='run')break;cars=Math.max(cars,s.place.cars.length)}r.push(cars>0);
 ok('door, belt, pillars, bottles and cars do what the sign says',r.every(Boolean),r.map(Number).join(''))}
 // ----- The four heroes.
 {const r=[];let s=fresh('idol');const c={x:96,y:180},ring=(n,rad)=>{for(let i=0;i<=n;i++){s.p.x=c.x+rad*Math.cos(i/n*6.6);s.p.y=c.y+rad*Math.sin(i/n*6.6);s.p.cool=9999;s.shots=[];s.inv=9;e.step()}};let a=foe(s,c.x,c.y),b=foe(s,c.x,c.y+95);s.b&&0;const wasA=a.hp,wasB=b.hp;a.speed=b.speed=0;ring(110,24);r.push(a.hp<wasA,b.hp===wasB,s.loops.length>0);
 s=fresh('mover');a=foe(s,s.p.x+20,s.p.y);const h0=a.hp;for(let i=0;i<120;i++){s.p.x=96+20*Math.cos(i/9);s.p.y=180+20*Math.sin(i/9);a.x=126;a.y=180;s.p.cool=9999;s.shots=[];s.inv=9;e.step()}r.push(a.hp<h0);s.hostile=[{x:s.load.x+4,y:s.load.y,vx:0,vy:0,life:99,from:'gate'}];e.step();r.push(!s.hostile.length);
 s=fresh('ball');e.step();const o=s.balls[0];a=foe(s,s.p.x+60,s.p.y);const h1=a.hp;o.x=s.p.x+4;o.y=s.p.y;s.p.vx=1;e.inp={ox:0,oy:0,x:12,y:0};for(let i=0;i<40;i++){s.p.cool=9999;s.shots=[];e.step()}e.inp=null;r.push(a.hp<h1,o.chain>=1);
 s=fresh('slack');const slow=f=>{const z=foe(s,40,60,{speed:.5});let d=0;for(let i=0;i<40;i++){s.p.cool=9999;s.inv=9;e.inp=f?{ox:0,oy:0,x:i%8<4?12:-12,y:0}:null;const q={x:z.x,y:z.y};e.step();d+=Math.hypot(z.x-q.x,z.y-q.y)}s.enemies=[];return d};const run=slow(true),nap=slow(false);r.push(nap<run*.6,s.nap<e.napMax());
 ok('loop, fridge, ball and nap do what the card says',r.every(Boolean),r.map(Number).join(''))}
 // A ghost closes the same loop again.
 {const raw=e.step;let own=0,echo=0;e.step=()=>{raw();for(const h of e.S.hoops)if(h.life===21)h.echo?echo++:own++};runBot({...opts,seed:77,first:'idol',maxTicks:60*60});e.step=raw;ok('ghosts draw the loops again',own>5&&echo>2,own+' own, '+echo+' by ghosts')}
 // ----- Conditions. The free and the cheapest heroes ask for nothing, the others open one by one, and what is owned stays owned.
 {const v=e.SAVE(),keep=JSON.stringify(v),bad=[];Object.assign(v,{coins:1e6,own:['blade','archer'],hero:'blade',wins:{},medals:{},tally:{}});const open=e.HK.filter(e.ready);if(open.join()!==e.HK.filter(k=>e.HEROES[k].price<=200).join())bad.push('open at the start '+open);
 for(const k of Object.keys(e.NEEDS)){Object.assign(v,{own:['blade','archer'],wins:{},medals:{}});const text=e.needOf(k).text;if(e.canBuy(k))bad.push(k+' free');v.medals=Object.fromEntries(e.MEDALS.map(q=>[q.id,1]));v.wins=Object.fromEntries(e.HK.filter(h=>h!==k).map(h=>[h,{n:1,t:200}]));v.own=e.HK.filter(h=>h!==k);if(!e.canBuy(k))bad.push(k+' never');const m=/「?用(.+)通關/.exec(text);if(m&&!/\d/.test(text)&&!e.HK.some(h=>e.TXT.hero[h][0]===m[1]&&h!==k))bad.push(k+' names nobody');v.own=e.HK.slice();if(e.canBuy(k))bad.push(k+' twice')}
 // Nobody waits for a hero who waits for him.
 {const name=Object.fromEntries(e.HK.map(h=>[e.TXT.hero[h][0],h])),chain=k=>{let n=0;while(e.NEEDS[k]&&n++<9){const m=/^用(\D+)通關$/.exec(e.NEEDS[k][0]);if(!m)break;k=name[m[1]]}return n};if(e.HK.some(k=>chain(k)>2))bad.push('circle')}
 for(const k in v)delete v[k];Object.assign(v,JSON.parse(keep));ok('conditions: '+Object.keys(e.NEEDS).length+' heroes ask for something, all can be met',!bad.length,bad.join('; '))}
 return out.join('\n')
};
