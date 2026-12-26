// Which boss hurts most? Every stage of a run uses the same boss, the harmless 搶食 rule after stage 1, normal boss life.
// Counts hearts lost and seconds spent from the moment the boss appears until it falls.
window.bossTest=async function({seeds=3,heroes=__e.HK,kinds=['gate','split','king','eater'],lag=12,every=6,noise=.5}={}){
 const e=__e,raw=e.step,sum={};let cur=null,kind='',hp=0;
 e.step=()=>{raw();const S=e.S;if(S.over)return;
  const on=S.enemies.some(o=>o.type==='boss'&&o.hp>0);
  if(on&&(!cur||cur.stage!==S.stage)){cur={stage:S.stage,lost:0,t:0,died:0};(sum[kind+S.stage]??=[]).push(cur);hp=S.hp}
  if(cur&&cur.stage===S.stage&&on){cur.t++;if(S.hp<hp)cur.lost+=hp-S.hp;hp=S.hp;if(S.hp<=0)cur.died=1}};
 try{for(kind of kinds)for(const first of heroes)for(let s=1;s<=seeds;s++){
  const seed=s*91,p=e.plan(seed),plan={...p,first:kind,doors:p.doors.map(d=>d.map(q=>({...q,rule:'feast',boss:kind,mult:1})))};cur=null;
  runBot({seed,first,door:'safe',lag,every,noise,maxTicks:60*60*5,force:{plan,bossKind:kind}});await new Promise(r=>setTimeout(r))}
 }finally{e.step=raw}
 return Object.fromEntries(Object.entries(sum).map(([k,a])=>[k,{n:a.length,lost:+(a.reduce((q,o)=>q+o.lost,0)/a.length).toFixed(2),died:Math.round(a.filter(o=>o.died).length/a.length*100)+'%',sec:Math.round(a.reduce((q,o)=>q+o.t,0)/a.length/60)}]))
};
