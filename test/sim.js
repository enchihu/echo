window.sim=async function(n=10,opts={},who=__e.HK){
 const B=Object.fromEntries(who.map(k=>[k,[k,null]])),rows=[],boss={},ruleDeath={},all=[];
 const q=(a,f)=>{a=[...a].sort((x,y)=>x-y);return a.length?a[Math.floor((a.length-1)*f)]:null};
 for(const [k,[first,prio]] of Object.entries(B)){const R=[];
  for(let s=1;s<=n;s++){R.push(runBot({seed:s*77,first,prio,...opts}));await new Promise(r=>setTimeout(r))}
  R.forEach(r=>{all.push(r);r.boss.forEach((b,i)=>{(boss[(i+1)+b]??=[]).push(r.bossAt[i])});if(r.mode==='lost'&&r.at>1){const x=r.at+r.rule.at(-1);ruleDeath[x]=(ruleDeath[x]||0)+1}});
  rows.push([k,'clear',R.filter(r=>r.mode==='won').length+'/'+n,'died',[1,2,3].map(i=>R.filter(r=>r.mode==='lost'&&r.at===i).length).join('/'),'lvl',q(R.map(r=>r.level),.5),'max',q(R.map(r=>r.max),.5),'fuse',R.filter(r=>r.fuse).length,'∞',q(R.filter(r=>r.over).map(r=>r.over),.5),'score',[.1,.5,.9].map(f=>q(R.map(r=>r.score),f)).join('/')].join(' '))}
 const by=(f)=>{const m={};for(const r of all)for(const k of f(r)){const q=m[k]??=[0,0];q[0]++;if(r.mode==='won')q[1]++}return Object.fromEntries(Object.entries(m).map(([k,[a,b]])=>[k,Math.round(b/a*100)+'% of '+a]))};
 const cause={};all.filter(r=>r.mode==='lost').forEach(r=>cause[r.cause]=(cause[r.cause]||0)+1);
 return {rows,styles:by(r=>r.style?[r.style]:[]),mods:by(r=>r.mods?r.mods.split(','):[]),win:Math.round(all.filter(r=>r.mode==='won').length/all.length*100),boss:Object.fromEntries(Object.entries(boss).map(([k,v])=>[k,v.length+'x '+q(v,.5)+'s'])),ruleDeath,cause,stuck:all.filter(r=>r.mode==='run').length}
};
