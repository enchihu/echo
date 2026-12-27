// Simple steering bot. Runs the real step() without a clock. Not a human: use it to compare, not to predict.
// What a player who follows the build wants next: first skill, a set of three of one kind, then depth. Without 'path' he just levels what he has.
window.wish=(e,S,path,kind)=>{const a=e.HEROES[S.hero].pool[0],k=kind||e.aimKind(),own=S.pool.filter(i=>S.lv[i]).sort((x,y)=>S.lv[y]-S.lv[x]),fresh=S.pool.filter(i=>!S.lv[i]),kin=e.setOf(k)<3?fresh.filter(i=>e.TYPES[i].includes(k)):[],mate=fresh.filter(i=>own.some(j=>e.FP.some(p=>p.includes(i)&&p.includes(j))));
 return [...new Set(path||kind?[...(S.lv[a]<3?[a]:[]),...kin,a,...own,...mate,...fresh]:[a,...own,...mate,...fresh])]};
window.runBot=function({seed=1,first='blade',prio=null,door='risk',lag=0,every=1,noise=0,maxTicks=60*60*8,force=null,wild=true,style=null,prize=null,pathFirst=false,lampBot=true,chooser=null,stand=null,circle=false,late=false,god=true,blind=false,kind=null}={}){
 const e=__e;let q=seed*7919+13;const rnd=()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296);
 history.replaceState(null,'','#s='+seed);if(e.mode!=='home')e.home();e.start(first);const given=prio;const log={stage:[],rule:[],boss:[],bossAt:[],relics:[]};let buf=[],n=0,bossStart=0,bossSeen=false;
 if(style)e.S.style=style;if(force)Object.assign(e.S,force);
 let hp=e.S.hp,lost=0,healed=0,hpStage=1;const lostAt=[0,0,0,0,0,0],levelAt=[],killAt=[0,0,0,0,0,0],timeAt=[0,0,0,0,0,0];let kills=0;
 while(n++<maxTicks){
  if(e.mode==='fx'){e.skip();n--;continue}
  const S=e.S,m=e.mode;
  if(m==='won'&&late&&S.won&&!S.over){e.free();e.workLate();continue}
  if(m==='won'||m==='lost')break;
  if(m==='level'&&chooser){const o=S.options;e.select(chooser==='random'?Math.floor(rnd()*o.length):chooser==='spread'?o.map((v,i)=>[v>=100?9:v<20?S.lv[v]:v>=60&&v<80?0:v>=80?0:3,i]).sort((a,b)=>a[0]-b[0])[0][1]:chooser(S,rnd));continue}
  if(m==='level'){prio=given||wish(e,S,pathFirst,kind);const o=S.options;let k=0,b=99;o.forEach((v,i)=>{const r=prio.indexOf(v),s=v>=100?-2:v>=90?rnd():v>=80?(prize==='up'?(v===80?0:1):prize==='loot'?(v===80?1:0):rnd()):v>=60?rnd():v>=40?(wild?(v===44&&S.hpMax<5?60:-.5+rnd()):70):v>=20?(v===24?40:v===25?6:20+v-20):S.lv[v]===4?-1:r<0?50:r;if(s<b){b=s;k=i}});e.select(k);continue}
  if(m==='clear'){log.stage.push(+(S.tick/60).toFixed(0));log.boss.push(S.bossKind);log.bossAt.push(+((S.tick-bossStart)/60).toFixed(0));e.free();e.enterDoor(door==='risk'?1:door==='safe'?0:rnd()<.5?0:1);log.rule.push(e.S.rule);continue}
  if(m!=='run')break;
  if(S.boss&&!bossSeen){bossSeen=true;bossStart=S.tick}if(!S.boss)bossSeen=false;
  if(n%every===0){
   const p=S.p;let vx=0,vy=0;const push=(x,y,r,w)=>{const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<r){const f=w*(1-d/r)**2/d;vx+=dx*f;vy+=dy*f}};
   const safe=S.god>30;if(!safe)for(const o of S.enemies){push(o.x,o.y,(o.type==='boss'?64:40)+o.r,o.type==='boss'?5:3.2)}
   if(!safe)for(const o of S.summons)push(o.x,o.y,34,2);
   if(!safe)for(const o of S.hostile){push(o.x+o.vx*8,o.y+o.vy*8,32,4.4);push(o.x+o.vx*18,o.y+o.vy*18,26,2.6)}
   const king=S.enemies.find(o=>o.kind==='king');if(king)for(let j=10;j<60;j+=10){const h=S.hist[king.k+j];if(h)push(h.x,h.y,24,1.6)}
   const cx=(S.b.l+S.b.r)/2,cy=(S.b.t+S.b.b)/2;let tx=cx+Math.cos(S.tick/75)*34,ty=cy+Math.sin(S.tick/75)*46;
   const goal=S.big?S.chest||S.lamps.filter(l=>!l.done&&l.until<=S.tick).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]:null;if(S.big){tx=p.x+Math.cos(S.tick/75)*34;ty=p.y+Math.sin(S.tick/75)*46}
   let c=null,cd=goal?26:70;for(const o of S.orbs){if(o.by)continue;const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<cd){cd=d;c=o}}if(c){tx=c.x;ty=c.y}
   if(S.lv[3]){let g=null,gd=80;for(const o of S.echoes){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd&&S.tick-o.born>30){gd=d;g=o}}if(g){tx=g.x;ty=g.y}}
   if(goal&&!c&&lampBot){tx=goal.x;ty=goal.y}
   let pull=.55;
   if(S.hp<S.hpMax){let g=null,gd=130;for(const o of S.hearts){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd){gd=d;g=o}}if(g){tx=g.x;ty=g.y;pull=.8}}
   if(safe&&god){let g=null,gd=1e9;for(const o of S.enemies){const d=Math.hypot(o.x-p.x,o.y-p.y);if(o.hp>0&&d<gd){gd=d;g=o}}if(g){tx=g.x;ty=g.y}}
   if(S.boom>S.tick&&S.echoes.length&&!blind){let g=null,gd=1e9;for(const o of S.echoes){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd){gd=d;g=o}}tx=g.x;ty=g.y;pull=gd>16?3:.4}
   const d=Math.hypot(tx-p.x,ty-p.y)||1;vx+=(tx-p.x)/d*pull;vy+=(ty-p.y)/d*pull;
   for(const [w,s] of [[p.x-S.b.l,1],[S.b.r-p.x,-1]])if(w<24)vx+=s*(1-w/24)*1.5;for(const [w,s] of [[p.y-S.b.t,1],[S.b.b-p.y,-1]])if(w<24)vy+=s*(1-w/24)*1.5;
   vx+=(rnd()-.5)*noise;vy+=(rnd()-.5)*noise;if(circle){vx=-Math.sin(S.tick/75);vy=Math.cos(S.tick/75)*1.3}if(stand&&(stand===true||S.stage>=stand))vx=vy=0;const g=Math.hypot(vx,vy);buf.push(g>.1?{ox:0,oy:0,x:vx/g*12,y:vy/g*12}:null)
  }
  if(buf.length>Math.floor(lag/every)+1)buf.shift();e.inp=buf[0]||null;e.step();
  {const s=e.S,z=s.over?5:s.stage;timeAt[z]++;killAt[z]+=s.kills-kills;kills=s.kills;while(levelAt.length<s.level-1)levelAt.push(+(s.elapsed/60).toFixed(0))}
  {const s=e.S;if(s.stage!==hpStage){hpStage=s.stage;hp=s.hp}else if(s.hp!==hp){if(s.hp<hp){lost+=hp-s.hp;lostAt[s.over?5:s.stage]+=hp-s.hp}else healed+=s.hp-hp;hp=s.hp}}
 }
 const S=e.S;return {hero:first,cleared:!!S.won,won:S.won?Math.round(S.won/60):0,awake:S.awakeAt?Math.round(S.awakeAt/60):0,gods:S.gods,bestGod:S.bestGod,kills:S.kills,levelAt:levelAt.slice(0,12),killAt:killAt.join('/'),timeAt:timeAt.map(v=>Math.round(v/60)).join('/'),eaten:S.eaten,lost,healed,lostAt:lostAt.join('/'),fuse:S.fuse.join(),own:S.lv.map((v,i)=>v?i+':'+v:'').filter(Boolean).join(' '),kinds:Object.values(S.kinds||{}).join(''),max:S.lv.filter(v=>v>4).length,stats:S.stats.join(''),pas:S.pas,loot:JSON.stringify(S.loot),style:S.style,mods:S.mods.join(),ace:S.dealt.indexOf(Math.max(...S.dealt)),dealt:S.dealt.map(Math.round),mode:e.mode,at:S.stage,score:S.score,over:S.over?+((S.tick-S.over)/60).toFixed(0):0,level:S.level,cause:S.cause,relics:S.relics.join(),...log,n}
};

window.pathBot=opts=>window.runBot({...opts,pathFirst:true});
