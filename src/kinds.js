// ----- Skill kinds. Every skill belongs to one or two; owning two or three of a kind switches on a bonus for the rest of the run.
// The hero only fixes the first skill. Which other skills can turn up is drawn anew for every run, from all of them.
const KIND={
 ghost:{name:'分身系',col:'#62ffe3',sign:'ghost',two:'分身傷害 +20%',three:'分身上限 +2 隻'},
 shot:{name:'子彈系',col:'#8fc8ff',sign:'rate',two:'射速 +20%',three:'子彈多穿過 1 隻怪'},
 area:{name:'範圍系',col:'#ffb067',sign:'area',two:'範圍招式傷害 +25%',three:'每打倒 20 隻大爆炸 1 次'},
 ail:{name:'異常系',col:'#d6e86a',sign:'ice',two:'打中毒、變慢的怪傷害 +20%',three:'異常的怪倒下會凍住旁邊的怪',more:'中毒、變慢、結冰、被夾住、跟著分身走，都算異常'},
 guard:{name:'保命系',col:'#a9baff',sign:'shield',two:'生命上限 +1',three:'每 20 秒回 1 顆心'},
 helper:{name:'幫手系',col:'#ffc2d8',sign:'cat',two:'幫手傷害 +30%',three:'幫手出手快 40%'}
};
const KK=Object.keys(KIND),TYPES=[['area'],['shot'],['ail','area'],['ghost','guard'],['ghost','ail'],['ghost','shot'],['shot','ail'],['area'],['guard'],['ghost','area'],['ghost','ail'],['guard'],['helper','shot'],['helper','ail'],['helper'],['area','ghost'],['area','guard'],['guard','helper'],['helper','shot']];
const SLOTS=5,OPEN=10;
// One big ghost cannot live with skills that eat, mirror, swap or pass things between ghosts.
const CLASH={9:[3,5,12,17],3:[9],5:[9],12:[9],17:[9]},STYLE_CLASH={flat:[3,9],party:[9],boss:[9]};
const isKind=(i,k)=>i<19&&TYPES[i].includes(k);
const tally_=lv=>{const n={};for(const k of KK)n[k]=0;lv.forEach((v,i)=>{if(v)for(const k of TYPES[i])n[k]++});return n};
function recount(){S.kinds=tally_(S.lv)}
const setOf=k=>S.kinds[k];
// The kind closest to three; the first skill's own kinds win a tie.
const aimKind=()=>[...new Set([...TYPES[primary()],...KK])].sort((a,b)=>setOf(b)-setOf(a))[0];
const fits=i=>!(CLASH[i]||[]).some(j=>S.lv[j])&&!(STYLE_CLASH[S.style]||[]).includes(i);
const openList=()=>{const room=S.pool.filter(i=>S.lv[i]).length<SLOTS;return S.pool.filter(i=>S.lv[i]?S.lv[i]<5:room&&fits(i))};
// Ten skills per run: the hero's own, two he is known to work well with, enough of one of his kinds for a set of three, and surprises.
function openPool(hero,seed_){
 const [s,...near]=HEROES[hero].pool,R=seed(mix(seed_,61)),all=shuffled(Array.from({length:19},(_,i)=>i).filter(i=>i!==s&&!(CLASH[s]||[]).includes(i)),R),out=[s],add=i=>{if(i!==undefined&&!out.includes(i))out.push(i)};
 shuffled(near,R).slice(0,2).forEach(add);
 const k=TYPES[s][floor(R()*TYPES[s].length)];for(const i of all)if(out.filter(j=>isKind(j,k)).length<4&&isKind(i,k))add(i);
 add(all.find(i=>!out.includes(i)&&fusePair(i,s)));
 for(const i of all)if(out.length<OPEN)add(i);
 return out
}
// Cards still missing for the awakening: the first skill at five, three skills of one kind.
const toAwakeFrom=lv=>max(0,5-lv[primary()])+max(0,3-max(...Object.values(tally_(lv))));
const toAwake=()=>toAwakeFrom(S.lv);
const toAwakeWith=c=>{const lv=[...S.lv];lv[c]++;return toAwakeFrom(lv)};
function newSet(before){
 const out=[];for(const k of KK)if(setOf(k)>before[k]&&(setOf(k)===2||setOf(k)===3)){if(k==='guard'&&setOf(k)===2){S.hpMax++;S.hp++}out.push([k,setOf(k)])}
 return out.sort((a,b)=>b[1]-a[1])
}
const setText=([k,n])=>KIND[k].name+' '+n+' 招：'+KIND[k][n>2?'three':'two'];
function kindChip(k,text,hot){const e=document.createElement('i'),b=document.createElement('b');e.className='kind'+(hot?' hot':'');e.style.setProperty('--k',KIND[k].col);b.textContent=text;e.append(sign(KIND[k].sign),b);return e}
function kindRow(c){
 const q=document.createElement('span'),sets=S.lv[c]?[]:TYPES[c].filter(k=>setOf(k)===1||setOf(k)===2);q.className='kinds';if(c===primary()){const e=document.createElement('i');e.className='kind own';e.textContent='★ 招牌招';q.append(e)}
 for(const k of TYPES[c])if(!sets.includes(k))q.append(kindChip(k,KIND[k].name));
 // A card that completes two or three of a kind says in words what that gives.
 for(const k of sets)q.append(kindChip(k,setText([k,setOf(k)+1]),true));return q
}
// Under the loadout: what the build adds up to so far.
function kindBar(el){el.replaceChildren(...KK.filter(k=>setOf(k)).sort((a,b)=>setOf(b)-setOf(a)).slice(0,4).map(k=>kindChip(k,KIND[k].name.slice(0,2)+' '+setOf(k),setOf(k)>1)))}
const ailing=e=>e.venom||e.chill>0||e.freeze>0||e.hold>0||e.lured>S.tick-3;
// Everything the bonuses add to one hit.
function kindAmp(e,echo,src){
 let k=1;if(echo&&setOf('ghost')>1)k*=1.2;if(src<19){if(setOf('area')>1&&isKind(src,'area'))k*=1.25;if(setOf('helper')>1&&isKind(src,'helper'))k*=1.3}
 if(setOf('ail')>1&&ailing(e))k*=1.2;return k
}
function kindKill(e){
 if(setOf('area')>2&&!e.pack?.dry&&++S.quake>=20&&S.tick>=(S.quakeAt||0)){S.quake=0;S.quakeAt=S.tick+60;S.queue.push({t:S.tick+1,k:'quake'})}
 if(setOf('ail')>2&&e.type!=='boss'&&ailing(e)){let n=0;for(const q of S.enemies)if(q!==e&&q.hp>0&&small(q)&&!(q.freeze>0)&&at(q,e)<30+q.r&&n<4){q.freeze=45;n++}if(n)halo(e.x,e.y,'#c8f4ff')}
}
const quick=()=>setOf('helper')>2?.6:1;
