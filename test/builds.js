// Does the build matter? Three players on the same seeds: 'match' goes for skills that suit each other, 'odd' trains three that do not, 'random' takes any card.
// node test/builds.js '{"seeds":6,"hands":"standard"}'   hands: standard | slow | circle.  "set" is js run first, to try other numbers.
const {spawnSync}=require('child_process'),path=require('path'),a=JSON.parse(process.argv[2]||'{}');
const hands={standard:{lag:12,every:6,noise:.8},slow:{lag:24,every:8,noise:1.1},circle:{lag:12,every:6,noise:.8,circle:true}}[a.hands||'standard'];
const pre=`const run_=runBot,plan_={};for(const h of __e.HK){const k=__e.KIT[h],l=[];for(let x=0;x<7;x++)for(let y=x+1;y<7;y++)for(let z=y+1;z<7;z++){const t=[k[x],k[y],k[z]],n=[[0,1],[0,2],[1,2]].filter(([i,j])=>__e.special(__e.keyOf(t[i],t[j]))).length;l.push({t,n,own:x===0?1:0})}
 l.sort((p,q)=>Math.min(2,q.n)+q.own-Math.min(2,p.n)-p.own||q.n-p.n);plan_[h]={match:l[0].t,odd:l.filter(o=>!o.n).sort((p,q)=>q.own-p.own)[0].t}}
window.runBot=o=>run_(o.plan==='random'?{...o,chooser:'random'}:{...o,pathFirst:true,aim:plan_[o.first][o.plan]});${a.set||''}`;
const r=spawnSync(process.execPath,[path.join(__dirname,'many.js'),JSON.stringify({seeds:a.seeds||6,from:a.from||0,procs:a.procs,heroes:a.heroes,by:a.by||['tag'],raw:a.raw,opts:{...hands,...a.opts},each:(a.plans||['match','odd','random']).map(plan=>({plan})),pre})],{encoding:'utf8',maxBuffer:1e9});
process.stdout.write(r.stdout);process.stderr.write(r.stderr);
