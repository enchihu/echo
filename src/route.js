// The ghost wild cards each hero can meet, at most one per run. Left out: styles that switch off what the hero is about.
const PATHS={
 blade:['snake','party','flat','rush','slow'],
 archer:['guard','rush','party','boss','snake','slow'],
 plague:['snake','timed','rush','party','slow','boss'],
 storm:['snake','guard','rush','party','slow'],
 soul:['rush','snake','guard','party','timed'],
 clock:['guard','boss','slow','party','snake'],
 night:['slow','flat','party','snake','timed'],
 rebel:['timed','rush','slow','party','boss'],
 coach:['rush','slow','guard','snake','timed'],
 guide:['snake','party','guard','rush','slow'],
 debt:['slow','timed','party','rush','guard'],
 rider:['snake','rush','flat','party','timed'],
 claw:['timed','guard','slow','rush','party','flat'],
 cat:['party','rush','timed','flat','slow'],
 drill:['snake','rush','party','guard','boss'],
 shy:['guard','slow','boss','timed','rush'],
 sub:['rush','boss','guard','slow','party'],
 gacha:['party','guard','rush','timed','slow']
};
const primary=()=>HEROES[S.hero].pool[0],
      fusePair=(i,j)=>FP.some(p=>p.includes(i)&&p.includes(j)&&i!==j);
function styleCard(key){
 const [name,gainIt,cost]=TXT.style[key],late=v=>key==='slow'&&S.hero==='clock'?v.replace('8 秒','6.5 秒'):v;
 return {cls:'mod',col:MOD_COL,icon:styleIcon(key),name,tag:'怪招',desc:gainIt,cost:late(cost)}
}
function flowCard(k){
 const q=KIND[k];
 return {cls:'flow',col:q.col,icon:sign(q.sign),name:q.name,desc:TXT.flow[S.hero][k],bonus:'變強後：'+q.bonus}
}
// Cards 30-35 are flows, in the order of KIND.
const flowCode=k=>30+KK.indexOf(k);
function draw3(reRoll){
 if(!S.flow)return FLOWS[S.hero].map(flowCode);
 const R=seed(mix(S.seed,1,S.level+100*S.bonus,S.rolls)),out=[];
 const open=openList(),stats=STATS.filter(i=>S.stats[i]<3).map(i=>20+i);
 const ready=FP.map((_,k)=>k).filter(k=>FP[k].some(i=>S.lv[i]>=5)&&FP[k].every(i=>S.lv[i]>=3)&&!S.fuse.includes(FK[k])).map(k=>100+k);
 const fresh=c=>!reRoll||!S.options.includes(c);
 const pick=list=>{let q=list.filter(c=>!out.includes(c));const next=q.filter(fresh);if(next.length)q=next;
   if(!q.length)return false;out.push(q[floor(R()*q.length)]);return true};
 // Only scheduled XP levels. Rerolling cannot sneak wilds into bonus picks.
 const special=!S.gift&&S.level>=5&&(S.level-5)%4===0;
 let wild=[];
 if(special){
  wild=TXT.mod.map((_,i)=>i).filter(i=>!S.mods.includes(i)&&!(i===4&&S.hpMax<=3)&&!(i===8&&open.length<2)
   &&!(i===2&&(mod(3)||['rider','guide','rebel'].includes(S.hero)))&&!(i===3&&mod(2))
   &&!([2,3,10].includes(i)&&S.style==='boss')&&!(i===6&&S.style==='slow')&&!(i===11&&S.hero==='shy')).map(i=>40+i);
  // A new way for the ghosts to behave, at most one per run.
  const ways=S.style?[]:PATHS[S.hero].filter(k=>!(STYLE_CLASH[k]||[]).some(i=>S.lv[i])&&!(k==='boss'&&[2,3,10].some(mod))&&!(k==='slow'&&mod(6))).map(k=>60+SK.indexOf(k));
  if(ways.length&&R()<.5)wild=ways
 }
 const gold=open.filter(isGold),grow=open.filter(i=>S.lv[i]),unseen=open.filter(i=>!S.lv[i]),mates=unseen.filter(i=>S.pool.some(j=>S.lv[j]&&fusePair(i,j)));
 // One slot is always gold.
 pick(ready);if(!out.length||!awake())pick(gold)||out.length||pick(open);
 if(wild.length){if(out.length<2)pick(grow)||pick(mates)||pick(open)||pick(stats);pick(wild)}
 else{
   // The others: deepen what is there, or something new to combine.
   if(R()<.5)pick(grow);else pick(mates)||pick(unseen);
   if(out.length<3&&R()<.45)pick(stats);
   if(out.length<3)pick(unseen.filter(fresh))||pick(grow.filter(fresh))||pick(stats.filter(fresh))||pick(open)
 }
 while(out.length<3&&pick(stats)){}
 while(out.length<3&&pick(open)){}
 while(out.length<3&&pick(ready)){}
 if(out.length<3)out.push(24);
 return out
}
function pullXP(p,r){
 for(const o of S.orbs)if(!o.by&&at(p,o)<r)o.by=S.p
}
function onResonantSpawn(e){
 if(S.style==='rush'){
  for(let i=0;i<8;i++){const a=i*TAU/8;S.shots.push({x:e.x,y:e.y,vx:cos(a)*2.7,vy:sin(a)*2.7,life:38,echo:true,power:4+2*S.stage,src:PLAIN})}
  halo(e.x,e.y,STYLE_COL)
 }else if(S.style==='slow'){
  S.hostile=S.hostile.filter(b=>at(b,S.p)>52&&at(b,e)>52);
  for(const q of [e,S.p])blast(q,52,STYLE_COL)
 }
}
function resonate(t){
 if(t%60||!S.echoes.length||!S.style)return;
 const p=S.p;
 if(S.style==='snake'){
  const path=[p,...S.echoes].map(origin);
  S.arcs.push({path,life:14,extra:true});
  for(const z of S.enemies)if(z.hp>0&&path.some((q,i)=>i&&nearSegment(z,path[i-1],q,4+z.r)))damage(z,3+S.stage,true,4)
 }else if(S.style==='party'&&t%120===0&&S.echoes.some(e=>at(e,p)<60)){
  blast(p,43,STYLE_COL);
  for(const z of S.enemies)if(z.hp>0&&at(z,p)<43+z.r){damage(z,2+S.stage,false,PLAIN);shove(z,p,10)}
 }else if(S.style==='flat'&&t%180===0&&S.rule!=='seal')explode(p,48,3+S.stage,false,STYLE_COL,PLAIN)
}

// Help utility heroes keep up with bosses once their flow is strong.
// Cooldowns and damage use simulation ticks, independent of render frame rate.
const SPECIAL={
 rebel:'打中 Boss 12 下，就在牠身上引爆一次',
 guide:'Boss 靠近分身時也會更痛',
 sub:'可以換位時，分身每 3 秒多打一下',
 debt:'分身打倒 1 隻抵 2 隻，還清時全場受傷',
 rider:'餐袋傳兩次以上，落地時多打一下',
 claw:'夾子夾到怪時，多打一下'
};
function relayShot(p,src,power){
 const q=nearestTo(p,S.enemies.filter(z=>z.hp>0));
 if(!q)return;
 S.arcs.push({path:[origin(p),origin(q)],life:12,extra:true});
 damage(q,power,true,src);sfx('arc')
}
