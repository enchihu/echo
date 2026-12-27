// Load in test/test.html after building. Run checkRoutes() from the console.
window.checkRoutes=function(){
 const e=__e,ok=(v,msg)=>{if(!v)throw Error(msg)},wild=c=>c>=40&&c<60;
 let total=0,paths=0,tests=0;
 for(const k of e.HK){
   e.home();e.start(k);
   const s=e.S,[a,...rest]=e.HEROES[k].pool,map=e.PATHS[k],styles=Object.keys(map),link=c=>e.FP.some(pair=>pair.includes(a)&&pair.includes(map[e.SK[c-60]]));
   const found=new Set();
   for(let seed=1;seed<=100;seed++){
     s.seed=seed;s.level=4;s.style=null;s.gift=false;s.rolls=1;
     const initial=e.draw3(false);
     ok(initial.length===3&&initial.some(link)&&new Set(initial).size===3,'links '+k);
     for(const c of initial)found.add(e.SK[c-60]);
     s.options=initial;s.rolls=0;
     let rr=e.draw3(true);
     ok(new Set(rr).size===3&&rr.some(link)&&rr.some(c=>!initial.includes(c)),'style reroll '+k)
   }
   ok(found.size===styles.length,'style availability '+k+' '+[...found]);
   for(const style of styles){
     const b=map[style];paths++;s.style=style;ok(rest.includes(b),k+' mate');
     s.lv[a]=3;s.lv[b]=2;ok(!e.attuned(),'early');s.lv[b]=3;ok(e.attuned(),'late');
     s.lv[a]=5;s.lv[b]=5;s.level=8;s.gift=false;
     const index=e.FP.findIndex(pair=>pair.includes(a)&&pair.includes(b));
     if(index>=0)ok(e.draw3(false)[0]===100+index,'no fusion '+k);
     s.lv[a]=1;s.lv[b]=0;
     for(const seed of [37,77,154,231,308,385,462,1101]){
       s.seed=seed;
       for(let level=5;level<=30;level++)for(const gift of [false,true]){
         s.level=level;s.gift=gift;s.rolls=1;s.options=e.draw3(false);
         s.rolls=0;const rr=e.draw3(true);
         for(const q of [s.options,rr]){
           total++;const w=!gift&&level%5===1;
           ok(q.length===3&&new Set(q).size===3,'unique '+q);
           ok(q.filter(wild).length===+w,'schedule '+level+' '+q);
           if(w)ok(q.includes(a)&&q.includes(b)&&wild(q[2])&&rr[2]!==s.options[2],'build '+q);
           for(const c of q)if(c<20)ok(e.HEROES[k].pool.includes(c),'foreign')
         }
       }
     }
   }
 }
 for(const style of e.SK){
   const hero=e.HK.find(k=>style in e.PATHS[k]);e.home();e.start(hero);
   const s=e.S;s.style=style;s.lv[e.HEROES[hero].pool[0]]=s.lv[e.partner()]=3;s.echoes=[];s.tick=360;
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
 e.home();return {heroes:e.HK.length,paths,effects:tests,draws:total}
}
