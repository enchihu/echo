// ----- One build per run. At the first level up the player picks one of the hero's two flows. Skills of that flow, and the hero's own first skill, are "gold".
// Every gold card lights one cell: STRONG cells switch the flow's bonus on, FULL cells awaken the hero. That is the only rule to learn.
const KIND={
 ghost:{name:'分身流',col:'#62ffe3',sign:'ghost',bonus:'分身多 2 隻，傷害 +20%'},
 shot:{name:'子彈流',col:'#8fc8ff',sign:'rate',bonus:'射速 +20%，子彈多穿過 1 隻怪'},
 area:{name:'範圍流',col:'#ffb067',sign:'area',bonus:'金框招傷害 +25%，每打倒 20 隻大爆炸'},
 ail:{name:'冰毒流',col:'#d6e86a',sign:'ice',bonus:'打中的怪變慢，傷害 +20%'},
 guard:{name:'護身流',col:'#a9baff',sign:'shield',bonus:'多 1 顆心，每 20 秒回 1 顆心'},
 helper:{name:'幫手流',col:'#ffc2d8',sign:'cat',bonus:'幫手傷害 +30%，出手快 40%'}
};
// Which flows count a skill as gold.
const KK=Object.keys(KIND),TYPES=[['area','shot'],['shot'],['ail','area'],['ghost'],['ghost','ail','area'],['ghost','shot'],['shot','ail'],['area','ghost'],['guard'],['ghost','area'],['ghost','ail'],['guard'],['helper'],['helper'],['helper'],['area','ghost'],['guard'],['guard','ghost','helper'],['helper']];
const SLOTS=5,OPEN=7,STRONG=3,FULL=6;
// The two flows of every hero, and the skills that suit him. 0-8 are common; 9-18 belong to one hero and are only lent to heroes they make sense for.
const FLOWS={blade:['area','shot'],archer:['shot','ail'],plague:['ail','area'],storm:['ghost','ail'],soul:['ghost','area'],clock:['ghost','shot'],night:['ail','shot'],rebel:['area','ghost'],coach:['ghost','area'],guide:['ghost','ail'],debt:['guard','ghost'],rider:['helper','shot'],claw:['helper','ail'],cat:['helper','guard'],drill:['area','ghost'],shy:['guard','ail'],sub:['guard','helper'],gacha:['helper','shot']};
const SUITS={
 blade:[1,2,4,5,6,7,8],archer:[2,4,5,6,7,8],plague:[1,3,4,5,6,7,8],storm:[1,2,5,6,7,8],soul:[0,1,2,4,5,7,8],clock:[1,2,3,4,6,7,8],night:[0,1,2,3,4,5,7,8],rebel:[0,1,2,3,4,5,8],
 coach:[0,1,4,6,7,8,15],guide:[1,2,4,5,6,7,8,15],debt:[1,4,5,6,7,8,17],rider:[1,4,5,6,7,8,14,17],claw:[1,2,4,6,7,8,14,18],cat:[1,2,6,7,8,12,13,16],drill:[1,4,5,6,7,8,10],shy:[1,4,5,6,7,8,17],sub:[1,4,5,8,11,12,13,14],gacha:[1,5,6,7,8,11,12,13]
};
// Ghosts that never fight are no use to someone who eats or piles them up.
const STYLE_CLASH={flat:[3,9],party:[9],boss:[9]};
const isKind=(i,k)=>i<19&&TYPES[i].includes(k);
const goldIn=(i,k,own)=>i===own||isKind(i,k),isGold=i=>i<19&&!!S.flow&&goldIn(i,S.flow,primary());
// Lit cells: every level a gold skill has gained. The level the hero starts with does not count.
const litOf=lv=>S.flow?lv.reduce((n,v,i)=>n+(v&&isGold(i)?v-Number(i===primary()):0),0):0;
const lights=()=>litOf(S.lv),strong=()=>lights()>=STRONG,on=k=>S.flow===k&&strong();
const fits=i=>!(STYLE_CLASH[S.style]||[]).includes(i);
const openList=()=>{const room=S.pool.filter(i=>S.lv[i]).length<SLOTS;return S.pool.filter(i=>S.lv[i]?S.lv[i]<5:room&&fits(i))};
// Seven skills per run: the hero's own, at least two more gold ones for either flow, something to fuse with, and the rest of what suits him.
function openPool(hero,seed_){
 const s=HEROES[hero].pool[0],all=shuffled(SUITS[hero],seed(mix(seed_,61))),out=[s],add=i=>{if(i!==undefined&&!out.includes(i))out.push(i)};
 for(const k of FLOWS[hero])for(const i of all)if(isKind(i,k)&&out.filter(j=>goldIn(j,k,s)).length<3)add(i);
 if(!out.some(i=>fusePair(i,s)))add(all.find(i=>fusePair(i,s)));
 for(const i of all)if(out.length<OPEN)add(i);
 return out
}
// The six cells, on the card screen and in the pause sheet.
function flowBar(el){
 el.replaceChildren();if(!S.flow){el.hidden=true;return}el.hidden=false;
 const n=lights(),q=KIND[S.flow],b=document.createElement('b'),w=document.createElement('span'),t=document.createElement('em');b.textContent=q.name;w.className='cells';
 for(let i=0;i<FULL;i++){const c=document.createElement('i');c.className=(i<n?'on':'')+(i===STRONG-1?' mid':'')+(i===FULL-1?' end':'');w.append(c)}
 t.textContent=n>=FULL?'★ 已覺醒':n>=STRONG?'再 '+(FULL-n)+' 格覺醒':'再 '+(STRONG-n)+' 格變強';el.style.setProperty('--k',q.col);el.append(b,w,t)
}
const ailing=e=>e.venom||e.chill>0||e.freeze>0||e.hold>0||e.lured>S.tick-3;
// What the flow adds to one hit.
function flowAmp(e,echo,src){
 if(!strong())return 1;const k=S.flow;
 return k==='ghost'?echo?1.2:1:k==='area'?isGold(src)?1.25:1:k==='helper'?isKind(src,'helper')?1.3:1:k==='ail'?ailing(e)?1.2:1:1
}
function flowKill(e){if(on('area')&&!e.pack?.dry&&++S.quake>=20&&S.tick>=(S.quakeAt||0)){S.quake=0;S.quakeAt=S.tick+60;S.queue.push({t:S.tick+1,k:'quake'})}}
const quick=()=>on('helper')?.6:1;
// ----- Four numbers per hero, shown as cells on the hero page. A stat card adds one cell for the rest of the run.
// Health is hearts; speed and attack are cells around 3; every dodge cell is one hit in ten.
const heroStat=(h,i)=>HEROES[h].stat[i],cellOf=i=>heroStat(S.hero,i)+S.stats[i];
const speedAt=n=>.85+.05*n,powerAt=n=>.4+.4*n;
// Dodging is dealt out evenly instead of rolled: with 20 % it is exactly every fifth hit. Only where the count starts differs from run to run.
function slipAway(){S.slip+=cellOf(3)/10;if(S.slip<1-1e-9)return false;S.slip-=1;return true}
