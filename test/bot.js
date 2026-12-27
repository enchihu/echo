// Simple steering bot. Runs the real step() without a clock. Not a human: use it to compare, not to predict.
// What a player who builds on purpose wants next. 'path': three things to the top, the furthest one first; aim: which three. Without it he just levels what he has.
window.wish=(e,S,path,aim)=>{const kit=e.KIT[S.hero],r=e.rank,held=kit.filter(c=>r(c)),want=aim||(held.length>=3?[...held].sort((a,b)=>r(b)-r(a)||(b===kit[0])-(a===kit[0])).slice(0,3):null),
 worth=c=>path?(want&&want.includes(c)?0:want?10:r(c)?0:5)-r(c)+(c===kit[0]?-.5:0):-r(c);
 return [...kit].sort((a,b)=>worth(a)-worth(b))};
window.runBot=function({seed=1,first='blade',prio=null,door='risk',lag=0,every=1,noise=0,maxTicks=60*60*8,force=null,wild=true,style=null,prize=null,pathFirst=false,lampBot=true,chooser=null,stand=null,circle=false,late=false,god=true,blind=false,aim=null}={}){
 const e=__e;let q=seed*7919+13;const rnd=()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296);
 history.replaceState(null,'','#s='+seed);if(e.mode!=='home')e.home();e.start(first);const given=prio;const log={stage:[],rule:[],boss:[],bossAt:[],relics:[]};let buf=[],n=0,bossStart=0,bossSeen=false;
 if(style)e.S.style=style;if(force){Object.assign(e.S,force);e.fuseUp()}
 let hp=e.S.hp,lost=0,healed=0,hpStage=1;const lostAt=[0,0,0,0,0,0],levelAt=[],killAt=[0,0,0,0,0,0],timeAt=[0,0,0,0,0,0];let kills=0;
 while(n++<maxTicks){
  if(e.mode==='fx'){e.skip();n--;continue}
  const S=e.S,m=e.mode;
  if(m==='won'&&late&&S.won&&!S.over){e.free();e.workLate();continue}
  if(m==='won'||m==='lost')break;
  if(m==='level'&&chooser){const o=S.options;e.select(chooser==='random'?Math.floor(rnd()*o.length):chooser==='spread'?o.map((v,i)=>[v<40&&v!==24?e.rank(v):v>=80?0:3,i]).sort((a,b)=>a[0]-b[0])[0][1]:chooser(S,rnd));continue}
  if(m==='level'){prio=given||wish(e,S,pathFirst,aim);const o=S.options;let k=0,b=99;o.forEach((v,i)=>{const r=prio.indexOf(v),s=v>=90?rnd():v>=80?(prize==='up'?(v===80?0:1):prize==='loot'?(v===80?1:0):rnd()):v>=40?(wild?(v===44&&S.hpMax<5?60:-.5+rnd()):70):v===24?40:r<0?50:e.rank(v)===2?-1:r;if(s<b){b=s;k=i}});e.select(k);continue}
  if(m==='clear'){log.stage.push(+(S.tick/60).toFixed(0));log.boss.push(S.bossKind);log.bossAt.push(+((S.tick-bossStart)/60).toFixed(0));e.free();e.enterDoor(door==='risk'?1:door==='safe'?0:rnd()<.5?0:1);log.rule.push(e.S.rule);continue}
  if(m!=='run')break;
  if(S.boss&&!bossSeen){bossSeen=true;bossStart=S.tick}if(!S.boss)bossSeen=false;
  if(n%every===0){
   const p=S.p;let vx=0,vy=0;const push=(x,y,r,w)=>{const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<r){const f=w*(1-d/r)**2/d;vx+=dx*f;vy+=dy*f}};
   const safe=S.god>30;if(!safe)for(const o of S.enemies){push(o.x,o.y,(o.type==='boss'?64:40)+o.r,o.type==='boss'?5:3.2)}
   if(!safe)for(const o of S.summons)push(o.x,o.y,34,2);
   if(!safe)for(const o of S.hostile){push(o.x+o.vx*8,o.y+o.vy*8,32,4.4);push(o.x+o.vx*18,o.y+o.vy*18,26,2.6)}
   const cx=(S.b.l+S.b.r)/2,cy=(S.b.t+S.b.b)/2;let tx=cx+Math.cos(S.tick/75)*34,ty=cy+Math.sin(S.tick/75)*46;
   const goal=S.big?S.chest||S.lamps.filter(l=>!l.done&&l.until<=S.tick).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]:null;if(S.big){tx=p.x+Math.cos(S.tick/75)*34;ty=p.y+Math.sin(S.tick/75)*46}
   let c=null,cd=goal?26:70;for(const o of S.orbs){if(o.by)continue;const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<cd){cd=d;c=o}}if(c){tx=c.x;ty=c.y}
   if(S.lv[3]){let g=null,gd=80;for(const o of S.echoes){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd&&S.tick-o.born>30){gd=d;g=o}}if(g){tx=g.x;ty=g.y}}
   if(goal&&!c&&lampBot){tx=goal.x;ty=goal.y}
   let pull=.55;
   if(S.hp<S.hpMax){let g=null,gd=130;for(const o of S.hearts){const d=Math.hypot(o.x-p.x,o.y-p.y);if(d<gd){gd=d;g=o}}if(g){tx=g.x;ty=g.y;pull=.8}}
   if(safe&&god){let g=null,gd=1e9;for(const o of S.enemies){const d=Math.hypot(o.x-p.x,o.y-p.y);if(o.hp>0&&d<gd){gd=d;g=o}}if(g){tx=g.x;ty=g.y}}
   // Heroes who fight with the way they walk. A plain try at it, slower and rounder than a person would.
   const foes_=S.enemies.filter(o=>o.hp>0&&Math.hypot(o.x-p.x,o.y-p.y)<80);
   if(S.lv[25]&&foes_.length&&S.hp>1&&!safe){let b=null,v=0;for(const o of foes_){const k=foes_.filter(z=>Math.hypot(z.x-o.x,z.y-o.y)<26).length*2-Math.hypot(o.x-p.x,o.y-p.y)/40;if(k>v){v=k;b=o}}if(b){const r=20+b.r,a=Math.atan2(p.y-b.y,p.x-b.x),d=Math.hypot(p.x-b.x,p.y-b.y),w=a+(d>r*1.5?.35:.75);tx=b.x+Math.cos(w)*r;ty=b.y+Math.sin(w)*r;pull=2.6}}
   if(S.lv[27]&&S.balls.length&&!safe){const o=[...S.balls].sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0],d=Math.hypot(o.x-p.x,o.y-p.y);if(d<60&&S.tick>=o.cool){tx=o.x+o.vx*6;ty=o.y+o.vy*6;pull=1.1}}
   const rest=S.lv[28]&&!safe&&(S.napping?S.nap>8:S.nap>=e.napMax()*.8&&(S.enemies.filter(o=>o.hp>0&&Math.hypot(o.x-p.x,o.y-p.y)<44+o.r).length>1||S.hostile.some(b=>Math.hypot(b.x-p.x,b.y-p.y)<40)))&&!S.enemies.some(o=>o.hp>0&&Math.hypot(o.x-p.x,o.y-p.y)<o.r+9);
   // Red areas: walk to the nearest spot that stays clear, and do not walk into one.
   const Z=blind||S.god>20?[]:S.zones.filter(z=>z.hit>S.tick&&z.hit-S.tick<95),bad=(x,y,s=-6)=>{let n=0;for(const z of Z)if(e.inZone(z,{x,y},s))n+=1+40/(z.hit-S.tick+4);return n};let hold=false;
   if(Z.length){let q=null,v=1e9;for(const d of [0,10,20,32,46,62,80,110])for(let i=0;i<(d?16:1);i++){const x=p.x+Math.cos(i*Math.PI/8)*d,y=p.y+Math.sin(i*Math.PI/8)*d;if(x<S.b.l||x>S.b.r||y<S.b.t||y>S.b.b)continue;const w=bad(x,y)*200+d;if(w<v){v=w;q=[x,y,d]}}
    if(q&&q[2]){tx=q[0];ty=q[1];pull=5}else{const k=Math.hypot(tx-p.x,ty-p.y)||1;if(bad(p.x+(tx-p.x)/k*14,p.y+(ty-p.y)/k*14))hold=true}}
   if(hold)pull=0;
   const d=Math.hypot(tx-p.x,ty-p.y)||1;vx+=(tx-p.x)/d*pull;vy+=(ty-p.y)/d*pull;
   for(const [w,s] of [[p.x-S.b.l,1],[S.b.r-p.x,-1]])if(w<24)vx+=s*(1-w/24)*1.5;for(const [w,s] of [[p.y-S.b.t,1],[S.b.b-p.y,-1]])if(w<24)vy+=s*(1-w/24)*1.5;
   vx+=(rnd()-.5)*noise;vy+=(rnd()-.5)*noise;if(circle){vx=-Math.sin(S.tick/75);vy=Math.cos(S.tick/75)*1.3}if(stand&&(stand===true||S.stage>=stand))vx=vy=0;if(rest&&!Z.length)vx=vy=0;const g=Math.hypot(vx,vy);buf.push(g>.1?{ox:0,oy:0,x:vx/g*12,y:vy/g*12}:null)
  }
  if(buf.length>Math.floor(lag/every)+1)buf.shift();e.inp=buf[0]||null;e.step();
  {const s=e.S,z=s.over?5:s.stage;timeAt[z]++;killAt[z]+=s.kills-kills;kills=s.kills;while(levelAt.length<s.level-1)levelAt.push(+(s.elapsed/60).toFixed(0))}
  {const s=e.S;if(s.stage!==hpStage){hpStage=s.stage;hp=s.hp}else if(s.hp!==hp){if(s.hp<hp){lost+=hp-s.hp;lostAt[s.over?5:s.stage]+=hp-s.hp}else healed+=s.hp-hp;hp=s.hp}}
 }
 const S=e.S;return {hero:first,cleared:!!S.won,won:S.won?Math.round(S.won/60):0,awake:S.awakeAt?Math.round(S.awakeAt/60):0,gods:S.gods,bestGod:S.bestGod,kills:S.kills,levelAt:levelAt.slice(0,12),killAt:killAt.join('/'),timeAt:timeAt.map(v=>Math.round(v/60)).join('/'),eaten:S.eaten,lost,healed,lostAt:lostAt.join('/'),fuse:S.fuse.join(),own:S.lv.map((v,i)=>v?i+':'+v:'').filter(Boolean).join(' '),tops:S.tops.join(),fused:S.fuse.length,trio:S.tops.length>2?e.trioName():'',firstFuse:S.fuseAt||0,awakeSec:S.awakeAt?Math.round(S.awakeAt/60):0,slips:S.slips||0,max:S.tops.length,stats:S.stats.join(''),pas:S.pas,loot:JSON.stringify(S.loot),style:S.style,mods:S.mods.join(),ace:S.dealt.indexOf(Math.max(...S.dealt)),dealt:S.dealt.map(Math.round),mode:e.mode,at:S.stage,score:S.score,over:S.over?+((S.tick-S.over)/60).toFixed(0):0,level:S.level,cause:S.cause,relics:S.relics.join(),...log,n}
};

window.pathBot=opts=>window.runBot({...opts,pathFirst:true});
