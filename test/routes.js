// Load in test/test.html after building. Run checkRoutes() from the console.
window.checkRoutes=function(){
 const e=__e,ok=(v,msg)=>{if(!v)throw Error(msg)},wild=c=>c>=40&&c<80,owner={};
 let total=0,paths=0,tests=0,runs=0,met=0,ways=0;const seen=new Set();for(const h of e.HK){const a=e.HEROES[h].pool[0];owner[a]=h}
 // The odd skills only turn up where they make sense: none of them for the eight fantasy heroes, and each for a few heroes at most.
 for(const h of e.HK.slice(0,8))ok(e.SUITS[h].every(i=>i<9),'odd skill for '+h);
 for(let i=9;i<19;i++)ok(e.HK.filter(h=>e.SUITS[h].includes(i)||e.HEROES[h].pool[0]===i).length<=4&&owner[i],'skill '+i+' is everywhere');
 // Every run opens seven skills that suit the hero, with at least three gold ones for either flow and something to fuse with.
 for(const k of e.HK)for(let seed=1;seed<=300;seed++){
   const q=e.openPool(k,seed),a=e.HEROES[k].pool[0];runs++;
   ok(q.length===7&&new Set(q).size===7&&q[0]===a&&q.every(i=>i===a||e.SUITS[k].includes(i)),'pool '+k+' '+q);
   for(const f of e.FLOWS[k])ok(q.filter(i=>i===a||e.TYPES[i].includes(f)).length>=3,'gold '+k+' '+f+' '+q);
   ok(e.FP.some(p=>p.includes(a)&&p.every(i=>q.includes(i))),'fusion '+k);ok(String(q)===String(e.openPool(k,seed)),'same seed');for(const i of q)seen.add(k+i)
 }
 for(const k of e.HK){
   e.home();e.start(k);
   const s=e.S,a=e.HEROES[k].pool[0],set=o=>{s.lv.fill(0);for(const i in o)s.lv[i]=o[i]};
   ok(e.FLOWS[k].length===2&&e.FLOWS[k][0]!==e.FLOWS[k][1],'two flows '+k);for(const f of e.FLOWS[k])ok(e.TXT.flow[k][f]&&e.KIND[f],'flow text '+k+f);
   // The first level up is always the flow, whatever the level or the kind of card.
   s.flow=null;for(const gift of [false,true]){s.gift=gift;s.level=2;ok(String(e.draw3(false))===String(e.FLOWS[k].map(f=>30+e.KK.indexOf(f))),'flow first '+k)}
   for(const flow of e.FLOWS[k])for(const style of [null,...e.PATHS[k]]){
     paths++;s.flow=flow;s.style=style;s.seed=paths;s.pool=e.openPool(k,paths);
     const mate=s.pool.find(i=>i!==a&&e.isGold(i)&&e.fits(i)),other=s.pool.find(i=>!e.isGold(i)&&e.fits(i));
     set({[a]:1});ok(e.lights()===0&&!e.strong(),'start');if(other!==undefined){set({[a]:1,[other]:5});ok(e.lights()===0,'plain cards light nothing')}
     set({[a]:2,[mate]:1});ok(!e.strong(),'early');set({[a]:3,[mate]:1});ok(e.strong()&&!e.awake(),'strong at three');set({[a]:4,[mate]:2});ok(!e.awake(),'one short');set({[a]:4,[mate]:3});ok(e.awake(),'awake at six');set({[a]:5,[mate]:2});ok(e.awake(),'any gold counts');
     // A finished pair always shows up first.
     const f=e.FP.findIndex(p=>p.includes(a)&&p.every(i=>s.pool.includes(i)));set({[e.FP[f][0]]:5,[e.FP[f][1]]:5});s.level=8;s.fuse=[];s.gift=false;ok(e.draw3(false).some(c=>c>=100),'no fusion '+k);
     for(const seed of [37,77,154,231]){
       s.seed=seed;s.pool=e.openPool(k,seed);set({[a]:1});
       for(let level=3;level<=30;level++)for(const gift of [false,true]){
         if(level===12&&!gift)set({[a]:3,[e.openList().find(i=>i!==a)]:2});
         if(level===20&&!gift){const o={[a]:4};for(const i of s.pool)if(Object.keys(o).length<5&&e.fits(i))o[i]=2;set(o)}
         s.level=level;s.gift=gift;s.rolls=1;s.options=e.draw3(false);
         s.rolls=0;const rr=e.draw3(true),open=e.openList(),w=!gift&&level>=5&&(level-5)%4===0;
         for(const q of [s.options,rr]){
           total++;ok(q.length===3&&new Set(q).size===3,'unique '+q);ok(q.filter(wild).length===+w,'schedule '+level+' '+q);
           for(const c of q){if(c<20)ok(open.includes(c),'foreign '+k+' '+c);if(c>=60&&c<80){ways++;ok(!style&&e.PATHS[k].includes(e.SK[c-60]),'way '+k)}}
           if(!e.awake()&&open.some(e.isGold)){met++;ok(q.some(e.isGold),'no gold card '+k+' '+q)}
         }
       }
     }
   }
 }
 for(const style of e.SK){
   const hero=e.HK.find(k=>e.PATHS[k].includes(style));e.home();e.start(hero);
   const s=e.S;s.style=style;s.shield=false;s.echoes=[];s.tick=360;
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
 e.home();return {heroes:e.HK.length,paths,effects:tests,draws:total,withGold:met,ghostWays:ways,pools:runs,pairsSeen:seen.size}
}
