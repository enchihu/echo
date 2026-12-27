// Simple steering bot. Runs the real step() without a clock. Not a human: use it to compare, not to predict.
window.runBot=function({seed=1,first='blade',prio=null,door='risk',lag=0,every=1,noise=0,maxTicks=60*60*8,force=null,wild=true,style=null,prize=null,pathFirst=false,lampBot=true}={}){
 const e=__e;let q=seed*7919+13;const rnd=()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296);
 history.replaceState(null,'','#s='+seed);if(e.mode!=='home')e.home();e.start(first);prio=prio||e.HEROES[first].pool;const log={stage:[],rule:[],boss:[],bossAt:[],relics:[]};let buf=[],n=0,bossStart=0,seen=1;
 if(style)e.S.style=style;if(force)Object.assign(e.S,force);
 let hp=e.S.hp,lost=0,healed=0,hpStage=1;const lostAt=[0,0,0,0,0,0];
 while(n++<maxTicks){
  if(e.mode==='fx'){e.skip();n--;continue}
  const S=e.S,m=e.mode;
  if(m==='won'||m==='lost')break;
  if(m==='level'){if(pathFirst&&S.style)prio=[...new Set([e.HEROES[first].pool[0],e.partner(),...e.HEROES[first].pool])];const o=S.options;let k=0,b=99;o.forEach((v,i)=>{const r=prio.indexOf(v),s=v>=100?-2:v>=80?(prize==='up'?(v===80?0:1):prize==='loot'?(v===80?1:0):rnd()):v>=60?rnd():v>=40?(wild?(v===44&&S.hpMax<5?60:-.5+rnd()):70):v>=20?(v===24?40:v===25?6:20+v-20):S.lv[v]===4?-1:r<0?50:r;if(s<b){b=s;k=i}});e.select(k);continue}
  if(m==='clear'){log.stage.push(+(S.tick/60).toFixed(0));log.boss.push(S.bossKind);log.bossAt.push(+((S.tick-bossStart)/60).toFixed(0));e.free();e.enterDoor(door==='risk'?1:door==='safe'?0:rnd()<.5?0:1);log.rule.push(e.S.rule);continue}
  if(m!=='run')break;
  if(S.tick===2700)bossStart=2700;
  if(n%every===0){
   const p=S.p;let vx=0,vy=0;const push=(x,y,r,w)=>{const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<r){const f=w*(1-d/r)**2/d;vx+=dx*f;vy+=dy*f}};
   for(const o of S.enemies){push(o.x,o.y,(o.type==='boss'?64:40)+o.r,o.type==='boss'?5:3.2)}
   for(const o of S.summons)push(o.x,o.y,34,2);
   for(const o of S.hostile){push(o.x+o.vx*8,o.y+o.vy*8,32,4.4);push(o.x+o.vx*18,o.y+o.vy*18,26,2.6)}
   const king=S.enemies.find(o=>o.kind==='king');if(king)for(let j=10;j<60;j+=10){const h=S.hist[king.k+j];if(h)push(h.x,h.y,24,1.6)}
   const cx=(S.b.l+S.b.r)/2,cy=(S.b.t+S.b.b)/2;let tx=cx+Math.cos(S.tick/75)*34,ty=cy+Math.sin(S.tick/75)*46;
   const goal=S.big?S.chest||S.lamps.filter(l=>!l.done&&l.until<=S.tick).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]:null;if(S.big){tx=p.x+Math.cos(S.tick/75)*34;ty=p.y+Math.sin(S.tick/75)*46}
   let c=null,cd=goal?26:70;for(const o of S.orbs){if(o.by)continue;const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<cd){cd=d;c=o}}if(c){tx=c.x;ty=c.y}
   if(S.lv[3]){let g=null,gd=80;for(const o of S.echoes){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd&&S.tick-o.born>30){gd=d;g=o}}if(g){tx=g.x;ty=g.y}}
   if(goal&&!c&&lampBot){tx=goal.x;ty=goal.y}
   const d=Math.hypot(tx-p.x,ty-p.y)||1;vx+=(tx-p.x)/d*.55;vy+=(ty-p.y)/d*.55;
   for(const [w,s] of [[p.x-S.b.l,1],[S.b.r-p.x,-1]])if(w<24)vx+=s*(1-w/24)*1.5;for(const [w,s] of [[p.y-S.b.t,1],[S.b.b-p.y,-1]])if(w<24)vy+=s*(1-w/24)*1.5;
   vx+=(rnd()-.5)*noise;vy+=(rnd()-.5)*noise;const g=Math.hypot(vx,vy);buf.push(g>.1?{ox:0,oy:0,x:vx/g*12,y:vy/g*12}:null)
  }
  if(buf.length>Math.floor(lag/every)+1)buf.shift();e.inp=buf[0]||null;e.step();
  {const s=e.S;if(s.stage!==hpStage){hpStage=s.stage;hp=s.hp}else if(s.hp!==hp){if(s.hp<hp){lost+=hp-s.hp;lostAt[s.over?5:s.stage]+=hp-s.hp}else healed+=s.hp-hp;hp=s.hp}}
 }
 const S=e.S;return {hero:first,lost,healed,lostAt:lostAt.join('/'),fuse:S.fuse.join(),max:S.lv.filter(v=>v>4).length,stats:S.stats.join(''),pas:S.pas,loot:JSON.stringify(S.loot),style:S.style,mods:S.mods.join(),ace:S.dealt.indexOf(Math.max(...S.dealt)),dealt:S.dealt.map(Math.round),mode:e.mode,at:S.stage,score:S.score,over:S.over?+((S.tick-S.over)/60).toFixed(0):0,level:S.level,cause:S.cause,relics:S.relics.join(),...log,n}
};

window.pathBot=opts=>window.runBot({...opts,pathFirst:true});
