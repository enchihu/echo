// Load in test/test.html after building. Run checkRoutes() from the console.
window.checkRoutes=function(){
 const e=__e,ok=(v,msg)=>{if(!v)throw Error(msg)},wild=c=>c>=40&&c<80,owner={};
 let total=0,tests=0,met=0,ways=0,steer=0,held=0;for(const h of e.HK){const a=e.HEROES[h].pool[0];owner[a]=h}
 // A signature skill belongs to one hero. Only the nine common ones can be trained by others. 25 and up are signatures too.
 for(const h of e.HK)ok(e.KIT[h].slice(1).every(c=>c<9&&c!==3||c>19&&c<24)&&e.KIT[h].filter(c=>c>19&&c<24).length<=2,'odd kit '+h);
 for(const k of e.HK){
   const K=e.KIT[k],a=K[0];
   for(const style of [null,...e.PATHS[k]])for(const seed of [37,77,154,231,308]){
     e.home();e.start(k);const s=e.S;s.seed=seed;s.style=style;let R=seed;
     for(let level=2;level<=24;level++)for(const gift of [false,true]){
       if(gift&&level%3)continue;
       s.level=level;s.gift=gift;s.rolls=1;s.options=e.draw3(false);const rolled=(s.rolls=0,e.draw3(true)),open=e.openList(),w=!gift&&level>=5&&(level-5)%4===0;
       for(const q of [s.options,rolled]){
         total++;ok(q.length<=3&&q.length>0&&new Set(q).size===q.length,'unique '+q);ok(q.length===3||open.length<3,'three cards '+k+' '+q);ok(q.filter(wild).length===+w,'schedule '+level+' '+q);
         for(const c of q){if(c<40&&c!==24)ok(open.includes(c),'foreign '+k+' '+c);if(c>=60&&c<80){ways++;ok(!style&&e.PATHS[k].includes(e.SK[c-60]),'way '+k)}}
         // From the third level up on, two cards carry on what was started, as long as there is anything to carry on.
         if((level>3||gift)&&!w){held++;const g=open.filter(e.rank).length;ok(q.filter(c=>c<40&&c!==24&&e.rank(c)).length>=Math.min(2,g),'nothing to carry on '+k+' '+q);steer++}
         // A card that fuses or awakens says so.
         for(const c of q)if(c<40&&c!==24&&e.rank(c)===2){met++;const n=e.pairNote(c);ok(n&&n.includes(['練滿','合體','三合一'][s.tops.length]),'note '+k+c)}
       }
       R=(Math.imul(R,1664525)+1013904223)>>>0;const c=s.options.filter(c=>c<40&&c!==24);if(c.length)e.gain(c[R%c.length])
     }
     ok(s.tops.length<=3,'past three')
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
 e.home();return {heroes:e.HK.length,effects:tests,draws:total,steered:steer,topCards:met,ghostWays:ways}
}
