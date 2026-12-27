// Rules that must always hold. node test/node.js "return checkAll()"
window.checkAll=async function(){
 const e=__e,out=[],ok=(n,v,x='')=>out.push((v?'ok   ':'FAIL ')+n+(x===''?'':'  '+x)),opts={lag:12,every:6,noise:.8,door:'safe',pathFirst:true},wait=()=>new Promise(r=>setTimeout(r));
 let bad=0;for(let s=1;s<=400;s++){const p=e.plan(s),a=[p.first,...p.doors.map(d=>d[0].boss)];if(new Set(a).size<3||a.includes('king')||a[2]!=='gate'||p.doors.some(d=>d[0].boss!==d[1].boss))bad++}
 ok('boss order over 400 runs: gentle first, nobody twice',!bad,bad+' bad');
 // The same run twice gives the same result, for every hero.
 bad=[];for(const h of e.HK){const a=runBot({...opts,seed:133,first:h}).score,b=runBot({...opts,seed:133,first:h}).score;if(a!==b)bad.push(h);await wait()}
 ok('same run, same score (18 heroes)',!bad.length,bad.join());
 // A full climb, then overtime.
 let r;for(const seed of [77,91,133,205,301]){r=runBot({...opts,seed,first:'blade'});if(r.cleared)break}
 ok('run is cleared',r.cleared,r.score+' points at '+r.won+' s');
 const S1=e.S,coins=e.SAVE().coins;ok('clear is on record',e.winOf('blade').n>=1&&e.winOf('blade').t>0,JSON.stringify(e.winOf('blade')));ok('champion saved',e.SAVE().champ==='blade');
 ok('medals in one run',Object.keys(e.SAVE().medals).length>=4,Object.keys(e.SAVE().medals).join(','));
 const url=String(e.runLink()),link=/[#&]r=([\w-]+)/.exec(url)?.[1]||url.split('=').pop(),d=e.decodeRun(link);ok('link says cleared',d&&d.stage===5&&Math.abs(d.over-r.won)<=1&&d.hero==='blade',link.length+' chars');
 ok('broken links are refused',[link.slice(0,-9),link.slice(3),'','x','AAAA'].every(q=>{try{const z=e.decodeRun(q);return !z||z.stage>=1&&z.stage<=5}catch{return false}}));
 // Links from the two older versions still open, marked as old.
 {const b=[...atob(link.replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0));b.pop();b[0]=4;b[11]=3;let h=0;for(let x=0;x<256;x++){const q=e.decodeRun(btoa(String.fromCharCode(...b,x)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''));if(q){h=q;break}}ok('older link opens',h&&h.old&&h.stage===3)}
 // The seal in the middle calls the second boss early.
 {const raw=e.step;let got=0;e.step=()=>{if(e.S.stage===2&&!e.S.seal&&e.S.tick===600)e.S.seal={x:e.S.w/2,y:e.S.h/2,n:0};if(e.S.seal){e.S.p.x=e.S.w/2;e.S.p.y=e.S.h/2;e.S.inv=9}raw();if(e.S.stage===2&&e.S.boss&&!got){got=e.S.tick;throw 'x'}};try{runBot({...opts,seed:91,first:'soul'})}catch(x){if(x!=='x')throw x}finally{e.step=raw}ok('seal calls the boss early',got>600&&got<900,'at '+(got/60).toFixed(1)+' s')}
 const l=runBot({...opts,seed:r.seed??77,first:'blade',late:true,maxTicks:60*60*12});ok('overtime runs and ends',!!e.S.over&&(e.mode==='won'),'mode '+e.mode+'  '+Math.round((e.S.tick-e.S.over)/60)+' s  offWork '+!!e.S.offWork+'  hp '+e.S.hp);
 ok('win stays a win after overtime',!!e.S.won);
 // Fusions: one at 5 and the other at 3.
 e.home();e.start('blade');const s=e.S;s.flow='area';s.pool=[0,1,2,4,6,7,8];const [a,b]=e.FP.find(p=>p.every(i=>s.pool.includes(i)));s.lv[a]=5;s.lv[b]=2;const none=!e.draw3(false).some(c=>c>=100);s.lv[b]=3;ok('fusion needs 5 + 3',none&&e.draw3(false).some(c=>c>=100));
 // Each flow really does what the card says, and nothing before three cells are lit.
 {const set=(h,flow,o)=>{e.home();e.start(h);const s=e.S;s.flow=flow;s.pool=[...Array(19).keys()];for(const i in o)s.lv[i]=o[i];s.enemies=[];s.crng=()=>1;return s},hit=(s,src,echo,extra={})=>{const z={x:s.p.x+5,y:s.p.y,type:'slime',hp:1e6,r:6,...extra};e.damage(z,100,echo,src);z.lost=1e6-z.hp;return z},near=(a,b)=>Math.abs(a-b)<1e-6,good=[];
 const rate=(h,flow,o,src,echo,x={})=>hit(set(h,flow,o),src,echo,{...x}).lost;
 good.push(near(rate('blade','area',{0:4},0,false)/rate('blade','area',{0:3},0,false),1.25));
 good.push(near(rate('storm','ghost',{4:4},19,true)/rate('storm','ghost',{4:3},19,true),1.2));
 good.push(near(rate('claw','ail',{13:4},19,false)/rate('claw','ail',{13:3},19,false),1)&&near(rate('claw','ail',{13:4},19,false,{venom:2})/rate('claw','ail',{13:3},19,false,{venom:2}),1.2));
 good.push(hit(set('claw','ail',{13:4}),19,false).chill>0&&!hit(set('claw','ail',{13:3}),19,false).chill);
 good.push(near(rate('cat','helper',{14:4},14,false)/rate('cat','helper',{14:3},14,false),1.3));
 {const c0=(set('storm','ghost',{4:3}),e.ghostCap()),c1=(set('storm','ghost',{4:4}),e.ghostCap());good.push(c1===c0+2)}
 {const s=set('blade','area',{0:4});s.quake=19;const z={x:s.p.x+5,y:s.p.y,type:'slime',hp:1,r:6};s.enemies=[z];e.damage(z,50,false,19);good.push(s.queue.some(q=>q.k==='quake'))}
 {const go=n=>{const s=set('archer','shot',{1:n});s.shots=[];s.p.cool=0;s.enemies=[{x:s.p.x+20,y:s.p.y,type:'slime',hp:99,r:6}];e.shoot(s.p,false);return [s.shots[0].pier,s.p.cool]},[p0,c0]=go(3),[p1,c1]=go(4);good.push(!p0&&p1===1&&c1<c0)}
 ok('six flows do what they say',good.every(Boolean),good.map(Number).join(''))}
 // The four numbers: hearts and speed as shown, dodge exactly one hit in ten per cell, a stat card adds one cell.
 {let bad=[];for(const h of e.HK){e.home();e.start(h);const s=e.S,q=e.HEROES[h].stat;if(q.length!==4||q.some(v=>!(v>=0&&v<=5))||s.hpMax!==3+q[0]||Math.abs(e.speedOf()-1.34*e.speedAt(q[1]))>1e-9)bad.push(h);
 for(const plus of [0,2]){s.stats[3]=plus;let n=0;const w={x:s.p.x+9,y:s.p.y,type:'slime',r:6,hp:9};s.shield=false;s.lv.fill(0);s.cats=[];for(let i=0;i<100;i++){s.inv=0;s.hp=9;const b=s.slips||0;e.hurt(w);n+=(s.slips||0)-b}if(Math.abs(n-(q[3]+plus)*10)>1)bad.push(h+' dodge '+n)}}
 ok('hero numbers are what the page shows (18 heroes)',!bad.length,bad.join())}
 {const s=(e.home(),e.start('blade'),e.S),hp=s.hpMax,was=s.hp;s.options=[20];let done=false;const m=e.mode;ok('health card adds a heart',(()=>{s.flow='area';s.xp=s.need;e.checkLevel(true);s.options=[20];e.select(0);return s.hpMax===hp+1&&s.hp===was+1})())}
 // Cooldown row: every hero, right after the timers are set. The cover must stay between empty and full.
 {let bad=[];for(const h of e.HK){e.home();e.start(h);const s=e.S;for(let i=0;i<19;i++)s.lv[i]=5;s.shield=false;s.shieldTime=420;s.subAt=s.tick+300;for(const q of e.slotList())if(q.cool&&!(q.cool.u>=0&&q.cool.u<=1&&(q.cool.n===undefined||q.cool.n>=0)))bad.push(h+q.key)}ok('cooldown row is sane (18 heroes)',!bad.length,bad.join())}
 // Economy: three hopeless runs still buy the first new hero, once.
 {const v=e.SAVE(),keep=JSON.stringify(v);Object.assign(v,{coins:0,own:['blade'],hero:'blade',runs:0,day:'',starter:0});const got=[],ends=[];for(let i=0;i<4;i++){runBot({seed:500+i,first:'blade',stand:true});ends.push(e.mode);got.push(v.coins)}
 ok('first new hero within three runs, gift only once',got[2]>=e.HEROES[e.nextHero()].price&&v.starter===1&&got[3]-got[2]<e.HEROES[e.nextHero()].price,got.join(' > ')+'  '+ends.join());for(const k in v)delete v[k];Object.assign(v,JSON.parse(keep))}
 // Achievements: unique ids, a name and a way to get each one, and one banner only when it is new.
 {const m=e.MEDALS;ok('achievements are complete',new Set(m.map(q=>q.id)).size===m.length&&m.every(q=>q.name&&q.how&&q.at&&typeof q.ok==='function'),m.length+' in total')}
 return out.join('\n')
};
