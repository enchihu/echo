// ----- Hearts on the floor. While one is missing, kills fill a hidden counter; a full counter drops one where the monster fell.
// Counted, never rolled. Few per floor, and never two at once in a row, so the first floors stay tight. Bosses throw some as well.
const HEART={need:36,low:15,gap:360,cap:[1,2,3,3],wait:720,max:2,boss:[[.5],[2/3,1/3],[2/3,1/3],[2/3,1/3]]};
function dropHeart(q){
 if(S.hp>=S.hpMax||S.hearts.length>=HEART.max)return false;
 const b=S.b;S.hearts.push({x:clamp(q.x,b.l+8,b.r-8),y:clamp(q.y,b.t+12,b.b-8),born:S.tick,life:HEART.wait});halo(q.x,q.y,'#ff88a5');return true
}
// In overtime every way of healing gets harder by the half minute, or a good build would never go home.
const tired=()=>S.over?1.5**floor((S.tick-S.over)/1800):1;
function mend(n=1){
 if(S.hp>=S.hpMax)return 0;if(S.over){S.mendFill+=1;if(S.mendFill<tired())return 0;S.mendFill=0}
 n=min(n,S.hpMax-S.hp);S.hp+=n;return n
}
function countHeart(e){
 if(S.hp>=S.hpMax)return;S.heartFill+=e.type==='brute'?3:1;
 if(S.tick>=S.heartAt&&(S.over||S.heartsLeft>0)&&S.heartFill>=(S.hp===1?HEART.low:HEART.need)*tired()&&dropHeart(e)){S.heartFill=0;S.heartAt=S.tick+HEART.gap;S.heartsLeft--}
}
// Thrown toward the hero, so it never lies under the boss.
function bossHeart(){
 const list=HEART.boss[S.stage-1],e=S.enemies.find(q=>q.type==='boss'&&q.hp>0);if(S.over||!e||S.bossDrop>=list.length)return;
 const u=S.enemies.reduce((n,q)=>n+(q.type==='boss'?max(0,q.hp):0),0)/S.bossMax;
 if(u<=list[S.bossDrop]){const d=at(e,S.p)||1,k=min(40,d*.6);S.bossDrop++;dropHeart({x:e.x+(S.p.x-e.x)/d*k,y:e.y+(S.p.y-e.y)/d*k})}
}
function stepHearts(){
 const p=S.p,b=S.b;
 for(const h of S.hearts){
 h.life--;h.x=clamp(h.x,b.l+6,b.r-6);h.y=clamp(h.y,b.t+10,b.b-6);const d=at(h,p);
 if(S.hp>=S.hpMax)continue;
 if(d<26){h.x+=(p.x-h.x)*.16;h.y+=(p.y-h.y)*.16}
 if(d<11||S.echoes.some(e=>at(e,h)<9)){h.life=0;S.hp++;S.eaten++;halo(p.x,p.y,'#ff88a5');burst(p.x,p.y,'#ff6d84',18,60);S.pops.push({x:p.x,y:p.y-20,v:1,heal:true,life:44,col:'#ff9db3'});sfx('life');buzz(14)}
 }
 S.hearts=S.hearts.filter(h=>h.life>0)
}
function drawHearts(){
 for(const h of S.hearts){
 if(!calm.matches&&h.life<180&&h.life%16<6)continue;
 const t=S.tick-h.born,hop=t<18?sin(t/18*PI)*12:0,beat=t%46<8?1:0,x=round(h.x),y=round(h.y-hop+sin(S.tick*.08)*1.2);
 oval(g,x,h.y+7,5,1,'#0b1026');glow(g,x,y,16+beat*3,'#ff4d6977');spark(g,x+6,y-6,2,beat?"#fffcd6":"#ff98aa");rawHeart(x-7-beat,y-7-beat,beat)
 }
}
const rawHeart=(x,y,big)=>g.drawImage(bake('heart'+big,14+2*big,14+2*big,c=>rawStamp(c,heart,{k:'#4a0f2c',r:'#ff4d69',p:'#ffd0d8'},0,0,2)),x,y);
