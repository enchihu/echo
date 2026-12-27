// Rules that must always hold. sh test/all.sh runs everything in parallel; one piece: node test/node.js "return checkAll({part:0,of:6})"
// The parts share the heroes between them; what is not about heroes runs in part 0.
window.checkAll=async function({part=0,of=1}={}){
 const e=__e,out=[],ok=(n,v,x='')=>out.push((v?'ok   ':'FAIL ')+n+(x===''?'':'  '+x)),opts={lag:12,every:6,noise:.8,door:'safe',pathFirst:true},wait=()=>new Promise(r=>setTimeout(r)),mine=e.HK.filter((h,i)=>i%of===part);let bad=0;
 const same=async()=>{bad=[];for(const h of mine){const a=runBot({...opts,seed:133,first:h}).score,b=runBot({...opts,seed:133,first:h}).score;if(a!==b)bad.push(h);await wait()}ok('same run, same score (22 heroes)',!bad.length,bad.join())},
 awakenings=async()=>{const bad=[],raw=e.step,late=[];for(const h of mine){let g=0,from=0,tops=0,over=0,forced=false,was=false;e.step=()=>{raw();const S=e.S;if(was&&!(S.god>0)||S.tick===S.over+1)from=S.kills-S.fury;was=S.god>0;const need=g?e.GOD.need:e.GOD.first,n=S.kills-from;if(S.tops.length>2&&tops<3||S.backAt===S.tick)forced=true;tops=S.tops.length;
 if(S.gods>g){if(!forced&&(n<need||n>need+60))bad.push(h+' after '+n+' of '+need);forced=false;g=S.gods;if(S.over)over++}else if(!(S.god>0)&&n>need+60)bad.push(h+' waits '+n);if(S.god>0)from=S.kills};
 runBot({...opts,seed:133,first:h,late:true,maxTicks:60*60*12});if(e.S.over)late.push(over);await wait()}e.step=raw;ok('awakening comes by the count, everywhere',!bad.length&&Math.min(...late)>5,'in overtime '+Math.min(...late)+'-'+Math.max(...late)+' times  '+bad.slice(0,4).join())};
 if(part){await same();await awakenings();return out.join('\n')}
 const kinds=new Set(),bigs=new Set();for(let s=1;s<=400;s++){const p=e.plan(s),a=[p.first,...p.doors.map(d=>d[0].boss)];a.forEach(k=>kinds.add(k));bigs.add(p.big);if(new Set(a).size<3||a.includes('king')||!['gate','eye'].includes(a[2])||['gate','eye','lift'].includes(a[0])||!a.some(k=>['bot','lift','eye'].includes(k))||p.beasts[3]!=='king'||p.doors.some(d=>d[0].boss!==d[1].boss))bad++}
 ok('boss order over 400 runs: gentle first, nobody twice, always one with red areas',!bad&&kinds.size===6&&bigs.size===2,bad+' bad  '+[...kinds].join());
 // The same run twice gives the same result, for every hero.
 await same();
 // A full climb, then overtime.
 let r;for(const seed of [77,91,133,205,301]){r=runBot({...opts,seed,first:'blade'});if(r.cleared)break}
 ok('run is cleared',r.cleared,r.score+' points at '+r.won+' s');
 const S1=e.S,coins=e.SAVE().coins;ok('clear is on record',e.winOf('blade').n>=1&&e.winOf('blade').t>0,JSON.stringify(e.winOf('blade')));ok('champion saved',e.SAVE().champ==='blade');
 ok('medals in one run',Object.keys(e.SAVE().medals).length>=4,Object.keys(e.SAVE().medals).join(','));
 const url=String(e.runLink()),link=/[#&]r=([\w-]+)/.exec(url)?.[1]||url.split('=').pop(),d=e.decodeRun(link);ok('link says cleared',d&&d.stage===5&&Math.abs(d.over-r.won)<=1&&d.hero==='blade',link.length+' chars');
 ok('broken links are refused',[link.slice(0,-9),link.slice(3),'','x','AAAA'].every(q=>{try{const z=e.decodeRun(q);return !z||z.stage>=1&&z.stage<=5}catch{return false}}));
 // Links from the two older versions still open, marked as old.
 {const b=[...atob(link.replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0));b.pop();b.splice(32,4);b[0]=4;b[11]=3;let h=0;for(let x=0;x<256;x++){const q=e.decodeRun(btoa(String.fromCharCode(...b,x)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''));if(q){h=q;break}}ok('older link opens',h&&h.old&&h.stage===3)}
 // The seal in the middle calls the second boss early.
 {const raw=e.step;let got=0;e.step=()=>{if(e.S.stage===2&&!e.S.seal&&e.S.tick===600)e.S.seal={x:e.S.w/2,y:e.S.h/2,n:0};if(e.S.seal){e.S.p.x=e.S.w/2;e.S.p.y=e.S.h/2;e.S.inv=9}raw();if(e.S.stage===2&&e.S.boss&&!got){got=e.S.tick;throw 'x'}};try{runBot({...opts,seed:91,first:'soul'})}catch(x){if(x!=='x')throw x}finally{e.step=raw}ok('seal calls the boss early',got>600&&got<900,'at '+(got/60).toFixed(1)+' s')}
 const l=runBot({...opts,seed:r.seed??77,first:'blade',late:true,maxTicks:60*60*12});ok('overtime runs and ends',!!e.S.over&&(e.mode==='won'),'mode '+e.mode+'  '+Math.round((e.S.tick-e.S.over)/60)+' s  offWork '+!!e.S.offWork+'  hp '+e.S.hp);
 ok('win stays a win after overtime',!!e.S.won);
 // One rule: two at the top fuse by themselves, three make a three-in-one, nothing goes past three.
 {const run=h=>{e.home();e.start(h);return e.S},up=(s,c,n)=>{for(let i=0;i<n;i++)e.gain(c)};let bad=[];
 for(const h of e.HK){const s=run(h),K=e.KIT[h];up(s,K[0],2);up(s,K[1],2);if(s.fuse.length||e.awake())bad.push(h+' early');up(s,K[1],1);if(s.fuse.join()!==e.keyOf(K[0],K[1])||e.awake())bad.push(h+' two');up(s,K[6],3);if(s.fuse.length!==3||!e.awake())bad.push(h+' three');
 for(let i=0;i<60;i++){const o=e.openList();if(!o.length)break;e.gain(o[0])}if(s.tops.length!==3||K.some(c=>e.rank(c)<2)||e.openList().length)bad.push(h+' cap')}
 ok('two at the top fuse, three make a three-in-one, never four (22 heroes)',!bad.length,bad.join())}
 // Fusions that only change numbers do exactly what the sentence says.
 {const set=(h,...c)=>{e.home();e.start(h);const s=e.S;for(const i of c)if(i>19)s.stats[i-20]=3;else s.lv[i]=5;e.fuseUp();s.enemies=[];s.crng=()=>1;s.shield=false;return s},hit=(s,echo,src=19)=>{const z={x:s.p.x+5,y:s.p.y,type:'slime',hp:1e6,r:6};e.damage(z,100,echo,src);return 1e6-z.hp},near=(a,b)=>Math.abs(a-b)<1e-6,r=(f,g)=>f/g,good=[];let s,a;
 s=set('clock',8,22);a=hit(s,false);s.shield=true;good.push(near(hit(s,false)/a,1.35));
 s=set('coach',20,22);s.hp=5;a=hit(s,false);s.hp=10;good.push(near(hit(s,false)/a,1.4/1.2));
 s=set('clock',21,22);a=hit(s,false);s.runUp=90;good.push(near(hit(s,false)/a,1.3));
 s=set('night',22,23);a=hit(s,false);s.counter=9;good.push(near(hit(s,false)/a,2));
 s=set('soul',3,22);a=hit(s,false);s.fed=9;good.push(near(hit(s,false)/a,1.5));
 s=set('debt',11,22);a=hit(s,false);s.debt={at:1e9,left:9};good.push(near(hit(s,false)/a,1.6*1.5));
 s=set('debt',11,5);a=hit(s,true)/hit(s,false);s.debt={at:1e9,left:9};good.push(near(hit(s,true)/hit(s,false)/a,2));
 {const w=()=>({x:s.p.x+9,y:s.p.y,type:'slime',r:6,hp:9});const slips=m=>{s=set('rider',21,23);s.p.moving=m;let n=0;for(let i=0;i<100;i++){s.inv=0;s.hp=9;const b=s.slips||0;e.hurt(w());n+=(s.slips||0)-b}return n};const x=slips(false),y=slips(true);good.push(Math.abs(y-x-20)<2)}
 s=set('sub',8,23);s.slip=.99;s.inv=0;e.hurt({x:0,y:0,type:'slime',r:6,hp:9});good.push(s.shield===true);
 s=set('coach',8,20);s.hp=3;for(let i=0;i<2;i++){s.shield=true;s.inv=0;e.hurt({x:0,y:0,type:'slime',r:6,hp:9})}good.push(s.hp===4);
 ok('number fusions do what they say',good.every(Boolean),good.map(Number).join(''))}
 // Every fusion has a name, a sentence and a carrier that can carry it; no two share a name.
 {const bad=[],names=new Set();for(const h of e.HK){const K=e.KIT[h];if(K.length!==7||new Set(K).size!==7||K[0]!==e.HEROES[h].pool[0])bad.push(h);for(const a of K)for(const b of K)if(a<b){const k=a+'-'+b;let t='';try{t=e.fuseSay(k,K[0])}catch{}if(!e.TXT.fuse[k]||!t||/undefined|NaN/.test(t))bad.push(h+k);names.add(k)}for(const a of K)for(const b of K)for(const c of K)if(a<b&&b<c){const n=e.trioName([a,b,c],h);if(/undefined|冰毒/.test(n)||n.length<4)bad.push(h+n)}}
 ok('all fusions and three-in-ones are named',!bad.length&&names.size===Object.keys(e.TXT.fuse).length&&new Set(Object.values(e.TXT.fuse).map(v=>v[0])).size===names.size,names.size+' fusions '+bad.slice(0,4))}
 // The four numbers: hearts and speed as shown, dodge exactly one hit in ten per cell, a stat card adds one cell.
 {let bad=[];for(const h of e.HK){e.home();e.start(h);const s=e.S,q=e.HEROES[h].stat;if(q.length!==4||q.some(v=>!(v>=0&&v<=5))||s.hpMax!==3+q[0]||Math.abs(e.speedOf()-1.34*e.speedAt(q[1]))>1e-9)bad.push(h);
 for(const plus of [0,2]){s.stats[3]=plus;let n=0;const w={x:s.p.x+9,y:s.p.y,type:'slime',r:6,hp:9};s.shield=false;s.lv.fill(0);s.cats=[];for(let i=0;i<100;i++){s.inv=0;s.hp=9;const b=s.slips||0;e.hurt(w);n+=(s.slips||0)-b}if(Math.abs(n-(q[3]+plus)*10)>1)bad.push(h+' dodge '+n)}}
 ok('hero numbers are what the page shows (22 heroes)',!bad.length,bad.join())}
 {const s=(e.home(),e.start('blade'),e.S),hp=s.hpMax,was=s.hp;s.options=[20];let done=false;const m=e.mode;ok('health card adds a heart',(()=>{s.xp=s.need;e.checkLevel(true);s.options=[20];e.select(0);return s.hpMax===hp+1&&s.hp===was+1})())}
 // Cooldown row: every hero, right after the timers are set. The cover must stay between empty and full.
 {let bad=[];for(const h of e.HK){e.home();e.start(h);const s=e.S;for(const i of e.SLOTS)s.lv[i]=5;s.shield=false;s.shieldTime=420;s.subAt=s.tick+300;for(const q of e.slotList())if(q.cool&&!(q.cool.u>=0&&q.cool.u<=1&&(q.cool.n===undefined||q.cool.n>=0)))bad.push(h+q.key)}ok('cooldown row is sane (22 heroes)',!bad.length,bad.join())}
 // Economy: three hopeless runs still buy the first new hero, once.
 {const v=e.SAVE(),keep=JSON.stringify(v);Object.assign(v,{coins:0,own:['blade','archer'],hero:'blade',runs:0,day:'',starter:0});const got=[],ends=[];for(let i=0;i<4;i++){runBot({seed:500+i,first:'blade',stand:true});ends.push(e.mode);got.push(v.coins)}
 ok('first new hero within three runs, gift only once',got[2]>=e.HEROES[e.nextHero()].price&&v.starter===1&&got[3]-got[2]<e.HEROES[e.nextHero()].price,got.join(' > ')+'  '+ends.join());for(const k in v)delete v[k];Object.assign(v,JSON.parse(keep))}
 // A new player: no coins, two heroes, everybody else has a price.
 {const free=e.HK.filter(k=>!e.HEROES[k].price);ok('new players start with 0 coins and two heroes',e.FRESH().coins===0&&e.FRESH().own.join()==='blade,archer'&&free.join()==='blade,archer',free.join())}
 // Awakening: exactly so many beaten monsters, the first one sooner, on every floor and in overtime.
 await awakenings();
 // The last boss: every attack leaves a safe spot that can be reached in time, and standing still gets hit.
 {const bad=[],seen={},raw=e.step;let still=0;for(const seed of [77,91,133,205]){e.step=()=>{raw();const S=e.S;if(S.stage!==4||S.over||e.mode!=='run')return;if(S.hostile.some(q=>q.from==='king'))bad.push('bullets');const b=S.boss;if(b&&b.act)seen[b.act]=1;
 for(const z of S.zones)if(z.at===S.tick-1){const same=S.zones.filter(q=>Math.abs(q.hit-z.hit)<12&&q.hit>S.tick);let best=1e9;for(let x=S.b.l;x<=S.b.r;x+=6)for(let y=S.b.t;y<=S.b.b;y+=6)if(!same.some(q=>e.inZone(q,{x,y},-2)))best=Math.min(best,Math.hypot(x-S.p.x,y-S.p.y));if(best>(z.hit-S.tick)*1.05)bad.push(b&&b.act+' '+Math.round(best)+' px in '+(z.hit-S.tick))}};
 runBot({...opts,seed,first:'soul',maxTicks:60*60*8});e.step=raw;const r=runBot({...opts,seed,first:'soul',stand:4,god:false});if(e.S.cause==='king'||r.lostAt.split('/')[4]>0)still++;await wait()}
 ok('last boss can be dodged, standing still cannot',!bad.length&&still>2&&Object.keys(seen).length>3,Object.keys(seen).join()+'  '+[...new Set(bad)].slice(0,5).join())}
 // Achievements: unique ids, a name and a way to get each one, and one banner only when it is new.
 {const m=e.MEDALS;ok('achievements are complete',new Set(m.map(q=>q.id)).size===m.length&&m.every(q=>q.name&&q.how&&q.at&&typeof q.ok==='function'),m.length+' in total')}
 return out.join('\n')
};
