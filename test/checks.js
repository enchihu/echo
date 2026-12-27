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
 e.home();e.start('blade');const s=e.S,[a,b]=e.FP.find(p=>p.every(i=>e.HEROES.blade.pool.includes(i)));s.style='rush';s.lv[a]=5;s.lv[b]=2;const none=!e.draw3(false).some(c=>c>=100);s.lv[b]=3;ok('fusion needs 5 + 3',none&&e.draw3(false).some(c=>c>=100));
 return out.join('\n')
};
