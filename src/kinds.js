// ----- One rule per run: train something to the top, and it fuses by itself with everything else that is already there.
// Three things at most reach the top. The third one makes it a three-in-one. Every hero has seven things to train, and any two of them fuse.
// 0-18 and 25-28 are skills, 20-23 the four numbers (hearts, speed, attack, dodge). The first one is the hero's own skill.
const KIT={
 blade:[0,7,6,4,1,8,21],archer:[1,7,6,4,2,21,23],plague:[2,7,4,6,8,20,21],storm:[4,5,6,7,1,22,23],soul:[3,5,7,4,2,20,22],clock:[5,1,4,6,8,21,22],night:[6,1,2,4,5,22,23],rebel:[7,1,2,4,5,21,22],
 coach:[9,7,6,4,8,20,22],guide:[10,2,7,6,5,8,21],debt:[11,7,5,4,8,20,22],rider:[12,6,7,4,1,21,23],claw:[13,7,6,4,2,21,22],cat:[14,2,6,7,8,21,23],drill:[15,4,7,6,5,20,22],shy:[16,6,4,7,8,21,23],sub:[17,5,4,1,8,21,23],gacha:[18,1,4,6,7,22,23],
 idol:[25,7,6,4,2,21,23],mover:[26,6,7,4,8,20,22],ball:[27,7,6,1,4,21,22],slack:[28,1,5,6,4,22,23]
};
const TOP3=3,FULL=3;
// Three levels to the top. Inside, a skill still counts 1, 3, 5: every formula in the game was tuned for that.
const RANK=[0,1,2,2,3,3],UP=[1,3,3,5,5,5];
const isSkill=c=>c<19||c>24&&c<40,kit=()=>KIT[S.hero],rank=c=>isSkill(c)?RANK[S.lv[c]]:S.stats[c-20],awake=()=>S.tops.length>=TOP3;
// The hero's own skill is past the first level: small extra tricks of the helper heroes switch on.
const adept=()=>S.lv[primary()]>2;
const itemName=c=>isSkill(c)?TXT.skill[c]:TXT.stat[c-20][0],itemCol=c=>isSkill(c)?skills[c][1]:statColor[c-20],itemArt=c=>isSkill(c)?icons[c].canvas:statIcon(c-20);
// The same art, centred on a square, so skills and numbers line up side by side.
function itemPic(c){const a=cache(24,24),q=itemArt(c),k=q.width>=24?1:min(22/q.width,22/q.height)>1.2?1.2:1,w=round(q.width*k),h=round(q.height*k);a.imageSmoothingEnabled=false;a.drawImage(q,round((24-w)/2),round((24-h)/2),w,h);return a.canvas}
const keyOf=(a,b)=>a<b?a+'-'+b:b+'-'+a;
// What can still be trained. With three at the top, the others stop one level short.
const openList=()=>kit().filter(c=>rank(c)<(awake()?FULL-1:FULL));
// Who carries a fusion: the hero's own skill if it is part of it, otherwise the one that hits most often. The other one is what it adds to every hit.
const ORDER=[1,4,2,7,6,5,8];
function roles(k,own=primary()){
 const [a,b]=k.split('-').map(Number);if(a===own)return [a,b];if(b===own)return [b,a];
 const c=ORDER.find(i=>i===a||i===b);return c===b?[b,a]:[a,b]
}
const fuseName=k=>TXT.fuse[k][0],special=k=>!!TXT.fuse[k][2];
// Sentences for the fusions that follow the shared rule: who is hit, and what the hero does an extra time.
const HIT={0:'砍中的怪',1:'射中的怪',2:'中毒的怪',3:'吃分身時，旁邊的怪',4:'被電到的怪',5:'倒影打中的怪',6:'冰彈打中的怪',7:'被炸到的怪',9:'大分身碰到的怪',10:'追著分身走的怪',12:'餐袋撞到的怪',13:'被夾到的怪',14:'貓抓到的怪',15:'被震到的怪',16:'被你推開的怪',17:'代班打中的怪',18:'抽獎打中的怪',25:'被圈住的怪',26:'被冰箱撞到的怪',27:'被球打中的怪',28:'被你震開的怪'};
const DOES={0:'多轉一圈大的',1:'往四周射出飛刀',2:'噴出一團毒霧',3:'炸開一圈，再狂暴 1 秒',4:'用雷劈旁邊的怪',5:'讓所有分身一起射一圈',6:'凍住旁邊的怪',7:'在腳邊爆炸一次',9:'讓大分身重踏一下',10:'引爆每隻分身周圍的區域',11:'攻擊全場的怪',12:'多丟一包餐袋',13:'多放一個夾子',14:'讓所有貓馬上出手',15:'多震一拍',16:'把怪推開一次',17:'讓每隻分身多打一下',18:'多抽 1 次獎',25:'在身邊畫一圈',26:'讓冰箱甩一大圈',27:'多踢一顆球',28:'讓旁邊的怪睡著'};
const COLD={3:1,7:3,9:3,10:2,13:2,15:3,16:1,17:1,18:1,25:2,26:3,27:2,28:1},cold=h=>COLD[h]||4,called=h=>'「'+TXT.skill[h]+'」';
const SAYS={
 7:h=>HIT[h]+'腳下起火，燒傷周圍的怪',6:h=>called(h)+(cold(h)>1?'每打中 '+cold(h)+' 下，就':'打中怪，就會')+'放出寒氣，凍住旁邊的怪',4:h=>HIT[h]+'會導電，再電附近 2 隻',2:h=>HIT[h]+'會中毒，還會傳給旁邊的怪',
 1:h=>HIT[h]+'身上會噴出 6 把飛刀',5:h=>called(h)+'打中怪時，倒影會再打旁邊一隻',8:h=>'星盾破掉時，會'+DOES[h]+'。打中怪，星盾也會早點回來',
 20:h=>called(h)+'每打倒 25 隻怪，就回 1 顆心',21:h=>'每跑一段路就'+DOES[h],22:h=>called(h)+'每 6 下重擊一次，震傷附近的怪',23:h=>'每次閃過攻擊，就會'+DOES[h]
};
const fuseSay=(k,own)=>{if(special(k))return TXT.fuse[k][2];const [h,e]=roles(k,own);return SAYS[e](h)};
// The name of three things at the top: two signs plus the hero's own word, or all three signs.
const MARK={7:'火',6:'冰',4:'雷',2:'毒',1:'刀',5:'鏡',8:'盾',20:'血',21:'風',22:'力',23:'閃'},MARKS=[21,6,4,2,7,1,5,22,23,20,8];
const WORD={blade:'斬',archer:'箭',plague:'毒',storm:'雷',soul:'鍋',clock:'影',night:'彈',rebel:'爆',coach:'槓',guide:'團',debt:'單',rider:'餐',claw:'爪',cat:'喵',drill:'操',shy:'退',sub:'班',gacha:'抽',idol:'粉',mover:'箱',ball:'球',slack:'魚'};
function trioName(list=S.tops,h=S.hero){
 const own=KIT[h][0],s=MARKS.filter(c=>c!==own&&list.includes(c)).map(c=>MARK[c]).join('').replace('冰毒','寒毒').replace('風冰','風雪').replace('火血','熱血');
 return list.includes(own)?s+'雙'+WORD[h]:s+'三合一'
}
// Pairs with an effect of their own suit each other: each one makes every hit stronger, two of them count at most.
// This is what separates a run with a plan from one that takes any card.
const MATCH={amp:1,most:2},matches=(list=S.tops)=>{let n=0;for(const a of list)for(const b of list)if(a<b&&TXT.fuse[a+'-'+b]&&special(a+'-'+b))n++;return min(MATCH.most,n)};
// Three in one: the hero's own skill goes off by itself, in ticks.
const EVERY={gacha:240,debt:180,shy:150,soul:150},every=h=>EVERY[h]||120,wakeSay=(h=S.hero)=>'每 '+every(h)/60+' 秒自動'+DOES[KIT[h][0]];
// After any pick: whatever has just reached the top fuses with everything that was there before.
function fuseUp(){
 for(const c of kit())if(rank(c)>=FULL&&!S.tops.includes(c))S.tops.push(c);
 for(const a of S.tops)for(const b of S.tops)if(a<b&&!S.fuse.includes(a+'-'+b)&&TXT.fuse[a+'-'+b]){S.fuse.push(a+'-'+b);SAVE.tally['x-'+a+'-'+b]=1}
 const c=S.carry={};for(const k of S.fuse)if(!special(k)){const [h,e]=roles(k);(c[h]??=[]).push(e)}
 S.trio=S.tops.filter(c=>c!==primary());S.match=matches()
}
const carriers=e=>Object.keys(S.carry).filter(h=>S.carry[h].includes(e)).map(Number);
// ----- What a fusion adds to a hit. Never triggers itself.
function knives(p,n,power,echo=false,turn=S.tick*.1){for(let i=0;i<n;i++){const a=TAU*i/n+turn;S.shots.push({x:p.x,y:p.y,vx:cos(a)*3,vy:sin(a)*3,life:32,echo,power,hits:[],src:1,knife:true})}}
const heavy_=e=>e.type==='boss'||e.type==='foe',around=(e,r)=>S.enemies.filter(q=>q!==e&&q.hp>0&&at(q,e)<r+q.r);
// Most monsters fall at the first hit, so every addition also does something to those standing next to them.
function imbue(e,src,echo,raw,list){
 if(S.imb)return;S.imb=true;const t=S.tick,st=S.stage,dead=!(e.hp>0),did=k=>{const q=keyOf(src,k);if(fused(q))shout(q,fuseName(q)+'！')},
 wait=(k,n)=>{const id=src+k;if(t<(S.cd[id]||0))return false;S.cd[id]=t+n;return true},nth=(k,n)=>{const id=src+k;S.cd[id]=(S.cd[id]||0)+1;if(S.cd[id]<n)return false;S.cd[id]=0;return true};
 for(const k of list){
 if(k===7){if(wait('f',7)){const f=S.fires.find(f=>at(f,e)<9);if(f)f.life=170;else{if(S.fires.length>27)S.fires.shift();S.fires.push({x:e.x,y:e.y+e.r-2,life:170})}did(k)}}
 else if(k===6){if(!dead)e.chill=max(e.chill||0,75);if(nth('c',cold(src))){chillOut(e,38,70);did(k)}}
 else if(k===4){if(wait('z',12)){const far=around(e,64).sort((a,b)=>at(a,e)-at(b,e)).slice(0,2);if(far.length){S.arcs.push({path:[origin(e),...far.map(origin)],life:14});for(const q of far)damage(q,5+2*st,echo,4);did(k)}}}
 else if(k===2){if(!dead)e.venom=max(e.venom||0,3.2);if(wait('v',8)){for(const q of around(e,30))q.venom=max(q.venom||0,3.2);burst(e.x,e.y,'#a4f04c',7,44);did(k)}}
 else if(k===1){if(wait('k',36)){knives(e,6,4+2*st,echo);did(k)}}
 else if(k===5){if(wait('m',9)){const q=nearestTo(e,around(e,58))||(dead?null:e);if(q){S.arcs.push({path:[{x:q.x-8,y:q.y-8},{x:q.x+8,y:q.y+8}],life:9,extra:true});damage(q,raw*.8,true,5);did(k)}}}
 else if(k===22){if(nth('h',6)){blast(e,34,'#ffb067');if(!dead)damage(e,raw*2,echo,src);for(const q of around(e,34)){damage(q,raw*1.2,echo,src);shove(q,e,8)}did(k)}}
 else if(k===20){if(dead&&++S.meals>=25&&t>=S.mealAt){S.meals=0;S.mealAt=t+600;if(mend()){halo(S.p.x,S.p.y,'#ff88a5');did(k)}}}
 else if(k===8){if(S.lv[8]&&!S.shield)S.shieldTime-=6}
 }
 S.imb=false
}
// Everything around a spot stands still; bosses only slow down.
function chillOut(z,r,n){blast(z,r,'#a8ecff');for(const e of S.enemies)if(e.hp>0&&at(e,z)<r+e.r){if(heavy_(e))e.chill=max(e.chill||0,150);else e.freeze=max(e.freeze||0,n)}}
// The hero's trick, once more: small while running, big when a shield breaks or a hit is dodged.
function proc(s,big){
 const p=S.p,st=S.stage,d=big?14+8*st:6+4*st,live=S.enemies.filter(e=>e.hp>0);
 switch(s){
 case 0:S.queue.push({t:S.tick+1,k:'spin',r:big?78:58,d});break;
 case 1:knives(p,big?14:8,d*.6);break;
 case 2:S.clouds.push({x:p.x,y:p.y,r:big?42:27,life:big?300:200,power:big?1.6:1,echo:false});for(const e of live)if(at(e,p)<(big?48:30)+e.r)e.venom=max(e.venom||0,3.2);break;
 case 3:explode(p,big?70:50,d,false,'#ff629a',3);S.rage=max(S.rage,60);break;
 case 4:{const l=live.filter(e=>at(e,p)<(big?130:92)).sort((a,b)=>at(a,p)-at(b,p)).slice(0,big?9:4);for(const e of l){S.arcs.push({path:[{x:e.x+6,y:S.cam.y+34},origin(e)],life:14});damage(e,d,false,4)}if(l.length)sfx('arc');break}
 case 5:for(const e of S.echoes.length?S.echoes:[p])knives(e,big?8:5,d*.45,e!==p);break;
 case 6:{const r=big?76:48;chillOut(p,r,big?90:50);for(const e of live)if(at(e,p)<r+e.r)damage(e,d*.6,false,6);break}
 case 7:explode(p,big?68:46,d,false,'#ffa657',7);break;
 case 9:{const e=S.echoes.find(q=>q.stack)||p,r=30+6*(e.stack||1)+(big?14:0);explode(e,r,d,true,'#ffd45a',9);for(const z of live)if(at(z,e)<r)shove(z,e,9);break}
 case 10:for(const e of S.echoes.length?S.echoes:[p])explode(e,big?44:32,d*.8,true,'#6ff0b0',10);break;
 case 11:wideBlast(d*.6,11);break;
 case 12:for(let i=0;i<(big?3:1);i++)S.bags.push({x:p.x+i*6-6,y:p.y,hop:0,to:null,seen:[],hit:[],life:420});break;
 case 13:for(let i=0;i<(big?5:1);i++)S.traps.push({x:p.x+(big?22*cos(i*TAU/5):0),y:p.y+(big?22*sin(i*TAU/5):0),life:720});break;
 case 14:for(const c of S.cats){c.cool=0;if(big||awake())relayShot(c,14,d*.7)}break;
 case 15:{const from=[p,...S.echoes];for(const z of from)blast(z,big?52:38,'#8fb8ff');for(const e of live){const n=from.filter(z=>at(e,z)<(big?52:38)+e.r).length;if(n){damage(e,d*(1+.25*min(3,n-1)),n>1,15);shove(e,p,3)}}break}
 case 16:S.gas=max(S.gas,big?180:100);release(p,false);break;
 case 17:for(const e of S.echoes.slice(0,big?6:4))relayShot(e,17,d*1.2);break;
 case 18:S.queue.push({t:S.tick+1,k:'pull'});break;
 case 25:{const r=big?66:44;hoop(Array.from({length:14},(_,i)=>({x:p.x+r*cos(i*TAU/14),y:p.y+r*sin(i*TAU/14)})),d,false,true);break}
 case 26:{const r=big?70:48;for(const e of live)if(at(e,p)<r+e.r){damage(e,d,false,26);shove(e,p,8)}blast(p,r,'#dfe8ff');if(S.load){const o=S.load,k=at(o,p)||1;o.px=o.x+(o.y-p.y)/k*6;o.py=o.y-(o.x-p.x)/k*6}break}
 case 27:for(let i=0;i<(big?3:1);i++){const o={x:p.x+i*6-6,y:p.y-4,vx:0,vy:0,cool:0,chain:0,chainAt:0,by:p,hits:[],tmp:110};S.balls.push(o);const l=[...live].sort((a,b)=>at(a,p)-at(b,p))[i];if(l){const a=Math.atan2(l.y-o.y,l.x-o.x);o.vx=cos(a)*5;o.vy=sin(a)*5;o.chain=1;o.cool=S.tick+30}}break;
 case 28:chillOut(p,big?80:54,big?110:70);for(const e of live)if(at(e,p)<(big?80:54)+e.r)damage(e,d*.6,false,28);break
 }
}
const procs=(e,big)=>{for(const s of carriers(e)){proc(s,big);shout(keyOf(s,e),fuseName(keyOf(s,e))+'！')}};
// Everything fusions do by the clock. Called once per tick.
function fuseStep(p,t){
 const st=S.stage;
 if(S.fires.length){
 S.fires=S.fires.filter(f=>--f.life>0);
 if(t%15===7){const was=S.imb;S.imb=true;for(const e of S.enemies)if(e.hp>0&&S.fires.some(f=>at(f,e)<13+e.r))damage(e,3+2*st,false,7);S.imb=was}
 }
 if(S.counter>0)S.counter--;if(S.fed>0)S.fed--;
 if(p.moving){
 S.stride+=hypot(p.vx,p.vy);if(S.stride>=130){S.stride=0;procs(21,false)}
 if(fused('20-21')&&++S.jog>=1200){S.jog=0;if(mend()){halo(p.x,p.y,'#ff88a5');shout('20-21',TXT.fuse['20-21'][1])}}
 if(fused('8-21'))for(const e of S.enemies)if(e.hp>0&&!heavy_(e)&&at(e,p)<e.r+11&&t>=(e.ram||0)){e.ram=t+26;damage(e,8+5*st,false,8);shove(e,p,17);burst(e.x,e.y,'#9fd8ff',5,50);shout('8-21',TXT.fuse['8-21'][1])}
 }
 if(fused('4-11')&&S.debt&&!S.debt.done&&t%60===10){proc(4,false);shout('4-11',TXT.fuse['4-11'][1])}
 if(awake()&&!(S.god>0)&&t%every(S.hero)===50)proc(primary(),false)
}
// What fusions add to every hit.
function fuseAmp(echo,src){
 let k=1;if(!S.fuse.length)return 1;
 k*=1+MATCH.amp*S.match;if(S.shield&&fused('8-22'))k*=1.35;if(fused('20-22'))k*=1+.04*S.hp;if(S.runUp>60&&fused('21-22'))k*=1.3;
 if(S.counter>0)k*=2;if(S.fed>0)k*=1.5;if(S.debt&&!S.debt.done){if(fused('11-22'))k*=1.6;if(echo&&fused('5-11'))k*=2}
 return k
}
// ----- Three boxes on the card screen and in the pause sheet: what is at the top, and what is still missing.
function trioBar(el){
 el.hidden=false;el.replaceChildren();const n=S.tops.length,w=document.createElement('span'),t=document.createElement('em');w.className='cells';
 for(let i=0;i<TOP3;i++){const c=document.createElement('i');if(S.tops[i]!==undefined){c.className='on';c.append(itemPic(S.tops[i]))}w.append(c)}
 t.textContent=n>2?'★ 三合一　'+trioName():n>1?fuseName(S.fuse[0])+'！再滿 1 招就三合一':n?'再練滿 1 招就合體':'練滿 2 招就合體，3 招就三合一';el.append(w,t)
}
// The line under a card: what this pick leads to.
function pairNote(c){
 const r=rank(c),top=S.tops;
 if(r===FULL-1){
 if(top.length===2)return '★ 選這張就三合一'+(matches([...top,c])>S.match?'，又一組絕配，傷害再多一倍：':'：')+trioName([...top,c])+'，'+wakeSay();
 if(top.length===1){const k=keyOf(top[0],c);return '★ 選這張就'+(special(k)?'絕配合體，傷害多一倍：':'合體：')+fuseName(k)+'，'+fuseSay(k)}
 return '★ 選這張就練滿'
 }
 if(awake())return null;
 const suits=q=>special(keyOf(q,c)),best=l=>l.find(suits)??l[0],mate=best(top.filter(q=>q!==c))??best(kit().filter(q=>q!==c&&rank(q)).sort((a,b)=>rank(b)-rank(a)));if(mate===undefined)return null;
 if(suits(mate))return '和「'+itemName(mate)+'」是絕配：都練滿，傷害多一倍';
 return '練滿後和「'+itemName(mate)+'」合體：'+fuseName(keyOf(mate,c))
}
// ----- Four numbers per hero, shown as cells on the hero page. A stat card adds one cell for the rest of the run.
// Health is hearts; speed and attack are cells around 3; every dodge cell is one hit in ten.
const heroStat=(h,i)=>HEROES[h].stat[i],cellOf=i=>heroStat(S.hero,i)+S.stats[i];
const speedAt=n=>.85+.05*n,powerAt=n=>.4+.4*n;
// Dodging is dealt out evenly instead of rolled: with 20 % it is exactly every fifth hit. Only where the count starts differs from run to run.
function slipAway(){S.slip+=cellOf(3)/10+(S.p.moving&&fused('21-23')?.2:0);if(S.slip<1-1e-9)return false;S.slip-=1;return true}
// Flames on the ground, warm yellow: they only hurt monsters.
function drawFires(t){
 for(const f of S.fires){const a=min(1,f.life/40);g.globalAlpha=.3*a;oval(g,f.x,f.y,13,6,'#ff9a3d');g.globalAlpha=a;
 for(let i=0;i<4;i++){const h=round((i%3?9:5)+2*sin(t*9+i*2+f.x)),x=round(f.x-9+i*5),y=round(f.y);box(g,x,y-h*.45,5,h*.45,'#f07a2c');box(g,x+1,y-h*.75,3,h*.6,'#ff9a3d');box(g,x+2,y-h,1,h*.4,'#ffb85a');box(g,x+2,y-h*.4,1,h*.4,'#ffe89a')}g.globalAlpha=1}
}
