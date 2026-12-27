// ----- Hearts on the floor. Kills fill a hidden counter; when it is full the next small foe drops one where it fell.
// Only while a heart is missing, only a few at a time, and it waits long enough to be worth a detour.
const HEART={need:[16,22,30,40],wait:900,max:2};
function dropHeart(q){
 if(S.hp>=S.hpMax||S.hearts.length>=HEART.max)return false;
 const b=S.b;S.hearts.push({x:clamp(q.x,b.l+8,b.r-8),y:clamp(q.y,b.t+12,b.b-8),born:S.tick,life:HEART.wait});halo(q.x,q.y,'#ff88a5');return true
}
function countHeart(e){
 if(S.hp>=S.hpMax)return;S.heartFill+=e.type==='brute'?3:1;
 if(S.heartFill>=tier(HEART.need)&&dropHeart(e))S.heartFill=0
}
function stepHearts(){
 const p=S.p,b=S.b;
 for(const h of S.hearts){
 h.life--;h.x=clamp(h.x,b.l+6,b.r-6);h.y=clamp(h.y,b.t+10,b.b-6);const d=at(h,p);
 if(d<26&&S.hp<S.hpMax){h.x+=(p.x-h.x)*.16;h.y+=(p.y-h.y)*.16}
 if(d<11&&S.hp<S.hpMax){h.life=0;S.hp++;S.eaten++;halo(p.x,p.y,'#ff88a5');burst(p.x,p.y,'#ff6d84',18,60);S.pops.push({x:p.x,y:p.y-20,v:1,heal:true,life:44,col:'#ff9db3'});chirp(620,1240,.18,.04,'triangle');buzz(14)}
 }
 S.hearts=S.hearts.filter(h=>h.life>0)
}
function drawHearts(){
 for(const h of S.hearts){
 if(h.life<180&&h.life%16<6)continue;
 const t=S.tick-h.born,hop=t<18?sin(t/18*PI)*12:0,beat=t%46<8?1:0,x=round(h.x),y=round(h.y-hop+sin(S.tick*.08)*1.2);
 oval(g,x,h.y+7,5,1,'#0b1026');glow(g,x,y,16+beat*3,'#ff4d6977');rawHeart(x-7-beat,y-7-beat,beat)
 }
}
const rawHeart=(x,y,big)=>g.drawImage(bake('heart'+big,14+2*big,14+2*big,c=>rawStamp(c,heart,{k:'#4a0f2c',r:'#ff4d69',p:'#ffd0d8'},0,0,2)),x,y);
