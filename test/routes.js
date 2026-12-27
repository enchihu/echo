// Load in test/test.html after building. Run checkRoutes() from the console.
window.checkRoutes=function(){
 const e=__e,ok=(v,msg)=>{if(!v)throw Error(msg)},wild=c=>c>=40&&c<60,clash=[[9,3],[9,5],[9,12],[9,17]];
 let total=0,paths=0,tests=0,seen=new Set(),kinds={},reach=0,runs=0;
 // Every run opens ten different skills, always with a full set of three in one of the hero's own kinds and something to fuse with.
 for(const k of e.HK)for(let seed=1;seed<=200;seed++){
   const q=e.openPool(k,seed),a=e.HEROES[k].pool[0];runs++;
   ok(q.length===10&&new Set(q).size===10&&q[0]===a,'pool '+k+' '+q);ok(!q.some(i=>clash.some(([x,y])=>x===a&&y===i||y===a&&x===i)),'clash '+k);
   ok(e.TYPES[a].some(t=>q.filter(i=>e.TYPES[i].includes(t)).length>=4),'set '+k+' '+q);ok(e.FP.some(p=>p.includes(a)&&p.every(i=>q.includes(i))),'fusion '+k);
   ok(String(q)===String(e.openPool(k,seed)),'same seed');for(const i of q)seen.add(k+i);reach+=e.FP.filter(p=>p.every(i=>q.includes(i))).length
 }
 for(const k of e.HK){
   e.home();e.start(k);
   const s=e.S,a=e.HEROES[k].pool[0],styles=e.PATHS[k],found=new Set(),set=o=>{s.lv.fill(0);for(const i in o)s.lv[i]=o[i];e.recount()};
   for(let seed=1;seed<=100;seed++){
     s.seed=seed;s.level=4;s.style=null;s.gift=false;s.rolls=1;
     const initial=e.draw3(false);
     ok(initial.length===3&&new Set(initial).size===3&&initial.every(c=>c>=60&&c<80),'styles '+k);
     for(const c of initial)found.add(e.SK[c-60]);
     s.options=initial;s.rolls=0;const rr=e.draw3(true);
     ok(new Set(rr).size===3&&rr.some(c=>!initial.includes(c)),'style reroll '+k)
   }
   ok(found.size===styles.length,'style availability '+k+' '+[...found]);
   for(const style of styles){
     paths++;s.style=style;s.seed=paths;s.pool=e.openPool(k,paths);
     const b=s.pool.find(i=>i!==a&&e.fits(i));
     set({[a]:3,[b]:2});ok(!e.attuned(),'early');set({[a]:3,[b]:3});ok(e.attuned(),'late');
     // Awakening: first skill at five and any three of one kind.
     const t=e.TYPES[a].find(t=>s.pool.filter(i=>e.TYPES[i].includes(t)).length>=4),mates=s.pool.filter(i=>i!==a&&e.TYPES[i].includes(t)&&e.fits(i)).slice(0,2);
     set({[a]:5,[mates[0]]:5});ok(e.toAwake()>0||e.awake(),'count');set({[a]:4,[mates[0]]:1,[mates[1]]:1});ok(!e.awake()&&e.toAwake()===1,'one short '+k);set({[a]:5,[mates[0]]:1,[mates[1]]:1});ok(e.awake()&&e.toAwake()===0,'awake '+k);
     // A finished pair always shows up first.
     const f=e.FP.findIndex(p=>p.includes(a)&&p.every(i=>s.pool.includes(i)));set({[e.FP[f][0]]:5,[e.FP[f][1]]:5});s.level=8;s.fuse=[];ok(e.draw3(false)[0]===100+f,'no fusion '+k);
     for(const seed of [37,77,154,231,308,385,462,1101]){
       s.seed=seed;s.pool=e.openPool(k,seed);set({[a]:1});
       for(let level=5;level<=30;level++)for(const gift of [false,true]){
         if(level===12&&!gift)set({[a]:3,[e.openList().find(i=>i!==a)]:2});if(level===20&&!gift){const o={[a]:4};for(const i of s.pool)if(Object.keys(o).length<5&&!clash.some(([x,y])=>o[x]&&y===i||o[y]&&x===i))o[i]=2;set(o)}
         s.level=level;s.gift=gift;s.rolls=1;s.options=e.draw3(false);
         s.rolls=0;const rr=e.draw3(true),open=e.openList(),short=e.toAwake();
         for(const q of [s.options,rr]){
           total++;const w=!gift&&level%5===1;
           ok(q.length===3&&new Set(q).size===3,'unique '+q);
           ok(q.filter(wild).length===+w,'schedule '+level+' '+q);
           for(const c of q)if(c<20)ok(open.includes(c),'foreign '+k+' '+c);
           if(short)ok(q.some(c=>{if(c>19)return false;s.lv[c]++;const n=e.toAwake();s.lv[c]--;return n<short}),'leads nowhere '+k+' '+q)
         }
       }
     }
   }
 }
 for(const style of e.SK){
   const hero=e.HK.find(k=>e.PATHS[k].includes(style));e.home();e.start(hero);
   const s=e.S;s.style=style;s.lv[e.HEROES[hero].pool[0]]=3;s.lv[e.HEROES[hero].pool[0]===8?7:8]=3;s.shield=false;e.recount();s.echoes=[];s.tick=360;
   const p=s.p,copy={x:p.x+18,y:p.y},target={x:p.x+12,y:p.y,type:'slime',hp:100,r:6};
   e.addEcho([copy],false);s.enemies=[target];const g=s.echoes[0];g.born=0;const xp={x:p.x+4,y:p.y,by:null};s.orbs=[xp];
   s.hostile=[{...copy},{x:1,y:1}];s.shots=[];
   switch(style){
    case 'rush':e.onResonantSpawn(g);ok(s.shots.length===8,'rush');break;
    case 'slow':e.onResonantSpawn(g);ok(s.hostile.length===1,'slow');break;
    case 'snake':e.resonate(60);ok(s.arcs.length&&target.hp<100,'snake');break;
    case 'timed':e.updateEchoes(480);ok(!s.echoes.length&&xp.by===p,'timed');break;
    case 'flat':e.resonate(180);ok(target.hp<100,'flat');break;
    case 'party':e.resonate(120);ok(target.x>p.x+12,'party');break;
    case 'guard':e.shoot(g,true);ok(s.shots.some(b=>b.pier===1),'guard');break;
    case 'boss':e.damage(target,300,true);ok(xp.by===p&&s.orbs.at(-1).by===p,'boss');break;
    default:throw Error('unknown style')
   }
   tests++;
 }
 e.home();return {heroes:e.HK.length,paths,effects:tests,draws:total,pools:runs,pairsSeen:seen.size,fusionsPerRun:+(reach/runs).toFixed(1)}
}
