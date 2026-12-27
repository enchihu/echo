// The ghost styles each hero can pick from. Left out: styles that switch off what the hero is about.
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
// Compact card text, unlock message and pause-sheet explanation.
const RES={
 rush:['3 秒一影，上限 +2，傷害 −10%','登場環射','定時出影時向八方發射'],
 slow:['8 秒一影，分身傷害 ×1.9','降臨消彈','定時出影時清除你和它身邊的子彈'],
 snake:['分身排隊跟隨，傷害 +35%','電索','每秒電擊隊伍連線上的敵人'],
 timed:['2.5 秒一影，8 秒後自爆','爆破吸星','自爆範圍變大，吸回附近經驗'],
 boss:['有分身時本體停手，分身 +55%','代收經驗','分身擊殺時自動吸回附近經驗'],
 flat:['分身停手，每隻增傷 65%（上限 5）','殘影震波','有分身時，本體每 3 秒放出震波'],
 party:['每隻近身分身讓你射速 +60%','合圍擊退','有分身在身邊時，每 2 秒擊退附近敵人'],
 guard:['分身定點射擊，射速 +60%','砲台貫穿','砲台子彈多貫穿一名敵人']
};
const primary=()=>HEROES[S.hero].pool[0],
      // The style's own effect wakes up once the first skill and any other one are at three.
      attuned=()=>!!S.style&&S.lv[primary()]>=3&&S.lv.some((v,i)=>v>=3&&i!==primary()),
      fusePair=(i,j)=>FP.some(p=>p.includes(i)&&p.includes(j)&&i!==j);
function styleCard(key){
 const name=RES[key][1],[,gainIt,cost]=TXT.style[key],late=v=>key==='slow'&&S.hero==='clock'?v.replace('8 秒','6.5 秒'):v;
 return {cls:'style',col:STYLE_COL,icon:styleIcon(key),name:TXT.style[key][0],tag:'流派',desc:gainIt,cost:late(cost),res:name}
}
function draw3(reRoll){
 const R=seed(mix(S.seed,1,S.level+100*S.bonus,S.rolls)),main=primary(),out=[];
 const open=openList(),own=S.pool.filter(i=>S.lv[i]),stats=STATS.filter(i=>S.stats[i]<3).map(i=>20+i);
 const ready=FP.map((_,k)=>k).filter(k=>FP[k].some(i=>S.lv[i]>=5)&&FP[k].every(i=>S.lv[i]>=3)&&!S.fuse.includes(FK[k])).map(k=>100+k);
 const fresh=c=>!reRoll||!S.options.includes(c);
 const pick=list=>{let q=list.filter(c=>!out.includes(c));const next=q.filter(fresh);if(next.length)q=next;
   if(!q.length)return false;out.push(q[floor(R()*q.length)]);return true};
 if(S.level>=4&&!S.style&&!S.gift){
   const list=PATHS[S.hero].filter(k=>!(STYLE_CLASH[k]||[]).some(i=>S.lv[i])).map(k=>60+SK.indexOf(k));
   while(out.length<3&&pick(list)){}
   return out
 }
 // Only scheduled XP levels. Rerolling cannot sneak wilds into bonus picks.
 const special=!S.gift&&S.level>=6&&(S.level-6)%5===0;
 const wild=special?TXT.mod.map((_,i)=>i).filter(i=>!S.mods.includes(i)&&!(i===4&&S.hpMax<=3)&&!(i===8&&open.length<2)
   &&!(i===2&&(mod(3)||['rider','guide','rebel'].includes(S.hero)))&&!(i===3&&mod(2))
   &&!([2,3,10].includes(i)&&S.style==='boss')&&!(i===6&&S.style==='slow')&&!(i===11&&S.hero==='shy')).map(i=>40+i):[];
 const grow=open.filter(i=>S.lv[i]),unseen=open.filter(i=>!S.lv[i]),aim=aimKind(),
       self=grow.filter(i=>i===main),kin=setOf(aim)<3?unseen.filter(i=>isKind(i,aim)):[],mates=unseen.filter(i=>own.some(j=>fusePair(i,j)));
 // One slot always leads to the awakening: by turns the first skill and the kind that is closest to three.
 pick(ready)||pick(S.gift||S.level%2?kin:self)||pick(self)||pick(kin)||pick(grow)||pick(open);
 if(wild.length){pick(grow)||pick(mates)||pick(open)||pick(stats);pick(wild)}
 else{
   // The others: deepen what is there, or something new to combine.
   if(R()<.5)pick(grow);else pick(mates)||pick(unseen);
   if(R()<.45)pick(stats);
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
 if(!attuned())return;
 if(S.style==='rush'){
  for(let i=0;i<8;i++){const a=i*TAU/8;S.shots.push({x:e.x,y:e.y,vx:cos(a)*2.7,vy:sin(a)*2.7,life:38,echo:true,power:4+2*S.stage,src:PLAIN})}
  halo(e.x,e.y,STYLE_COL)
 }else if(S.style==='slow'){
  S.hostile=S.hostile.filter(b=>at(b,S.p)>52&&at(b,e)>52);
  for(const q of [e,S.p])blast(q,52,STYLE_COL)
 }
}
function resonate(t){
 if(t%60||!S.echoes.length||!attuned())return;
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

// Help utility heroes keep up with bosses once their support pair is online.
// Cooldowns and damage use simulation ticks, independent of render frame rate.
const SPECIAL={
 guide:'分身靠近 Boss 也能標記增傷',
 sub:'可換位時，每 3 秒從分身追擊',
 debt:'分身擊殺抵兩隻，還清時反擊',
 rider:'轉手兩次後，餐袋追送一擊',
 claw:'夾子觸發時追加一次追擊'
};
function relayShot(p,src,power){
 const q=nearestTo(p,S.enemies.filter(z=>z.hp>0));
 if(!q)return;
 S.arcs.push({path:[origin(p),origin(q)],life:12,extra:true});
 damage(q,power,true,src);sfx('arc')
}
