// Many bot runs spread over the processor cores.
// node test/many.js '{"seeds":8,"opts":{"door":"safe"},"heroes":["blade"],"by":["hero","style"],"pre":"js run before the games"}'
const {spawn}=require('child_process'),os=require('os'),path=require('path');
const a=JSON.parse(process.argv[2]||'{}'),procs=a.procs||Math.max(2,os.cpus().length-2),seeds=a.seeds||6,from=a.from||0;
const code=k=>`const A=${JSON.stringify(a)},out=[];${a.pre||''};let i=0;for(let s=1+${from};s<=${seeds+from};s++)for(const h of A.heroes||__e.HK)for(const v of A.each||[{}]){if(i++%${procs}!==${k})continue;const r=runBot({seed:s*77,first:h,lag:12,every:6,noise:.8,door:'safe',...A.opts,...v});r.tag=JSON.stringify(v);r.seed=s;out.push(r)}return JSON.stringify(out)`;
const t0=Date.now();
Promise.all(Array.from({length:procs},(_,k)=>new Promise((ok,no)=>{const c=spawn(process.execPath,[path.join(__dirname,'node.js'),code(k)],{env:process.env});let o='',e='';c.stdout.on('data',d=>o+=d);c.stderr.on('data',d=>e+=d);c.on('close',n=>n?no(new Error(e.slice(-900))):ok(JSON.parse(o)))}))).then(p=>{
 const all=p.flat(),q=(l,f)=>{l=[...l].sort((x,y)=>x-y);return l.length?l[Math.floor((l.length-1)*f)]:0},avg=l=>l.length?l.reduce((n,v)=>n+v,0)/l.length:0;
 if(a.raw){console.log(JSON.stringify(all));return}
 const line=(name,R)=>{const W=R.filter(r=>r.cleared||r.mode==='won');return `${name.padEnd(10)} n${String(R.length).padStart(4)}  win ${String(Math.round(W.length/R.length*100)).padStart(3)}%  died@ ${[1,2,3,4].map(k=>R.filter(r=>!(r.cleared||r.mode==='won')&&r.at===k).length).join('/').padEnd(12)} min ${(avg(R.map(r=>r.n))/3600).toFixed(1)}  lost ${avg(R.map(r=>r.lost||0)).toFixed(1)}  heal ${avg(R.map(r=>r.healed||0)).toFixed(1)}  lv ${q(R.map(r=>r.level),.5)}  clear@ ${q(W.map(r=>r.won),.5)}s  awake ${Math.round(R.filter(r=>r.awake).length/R.length*100)}%@${q(R.filter(r=>r.awake).map(r=>r.awake),.5)}  god ${q(R.map(r=>r.gods),.5)}x best ${q(R.map(r=>r.bestGod),.5)}/${q(R.map(r=>r.bestGod),.9)}  over ${q(R.map(r=>r.over),.5)}/${q(R.map(r=>r.over),.9)}  score ${[.1,.5,.9].map(f=>Math.round(q(R.map(r=>r.score),f)/1000)+'k').join('/')}`};
 console.log(line('all',all));
 {const m=k=>[1,2,3,4,5].map(i=>avg(all.map(r=>+r[k].split('/')[i])).toFixed(1)).join(' / ');console.log('per floor  lost',m('lostAt'),'  kills',m('killAt'),'  sec',m('timeAt'),'  cards at',[0,1,2,3,4,5,6,7,8,9].map(i=>q(all.filter(r=>r.levelAt.length>i).map(r=>r.levelAt[i]),.5)).join(','))}
 for(const by of a.by||['hero']){const m={};for(const r of all)(m[r[by]]??=[]).push(r);console.log('-- '+by);Object.entries(m).map(([k,R])=>[k,R,R.filter(r=>r.cleared||r.mode==='won').length/R.length]).sort((x,y)=>y[2]-x[2]).forEach(([k,R])=>console.log(line(k,R)))}
 console.log(((Date.now()-t0)/1000).toFixed(0)+' s')
}).catch(e=>{console.error(String(e));process.exit(1)});
