// ----- What a hero asks for before he can be bought. The seven cheapest and the two free ones ask for nothing.
// Everything here is read from what is already saved, so old wins and achievements count. A hero you own stays yours.
const GATE=true;
const wins=()=>HK.filter(k=>winOf(k).n).length,got_=id=>()=>[+!!SAVE.medals[id],1],with_=k=>()=>[+(winOf(k).n>0),1];
const NEEDS={
 clock:['通關 1 次',()=>[min(1,wins()),1]],
 coach:['用'+heroName('blade')+'通關',with_('blade')],
 night:['用'+heroName('archer')+'通關',with_('archer')],
 guide:['打開大地圖裡的寶箱',got_('chest')],
 cat:['一局撿到 7 顆心',got_('snack')],
 shy:['連續 60 秒沒受傷',got_('untouched')],
 drill:['同時有 6 隻分身',got_('party')],
 rebel:['兩次都走險路，然後通關',got_('risk')],
 sub:['用 3 個不同角色通關',()=>[wins(),3]],
 gacha:['用 7 個不同角色通關',()=>[wins(),7]],
 debt:['擁有 8 個角色',()=>[SAVE.own.length,8]],
 mover:['用'+heroName('coach')+'通關',with_('coach')],
 ball:['用'+heroName('drill')+'通關',with_('drill')],
 idol:['拿到 25 個成就',()=>[Object.keys(SAVE.medals).length,25]],
 slack:['無盡模式撐滿 3 分鐘',got_('late')]
};
const needOf=k=>{const q=NEEDS[k];if(!q)return null;const [n,m]=q[1]();return {text:q[0],n:min(n,m),m,ok:n>=m}};
const ready=k=>{const q=needOf(k);return !GATE||!q||q.ok},canBuy=k=>!SAVE.own.includes(k)&&ready(k)&&HEROES[k].price<=SAVE.coins;
// The line under the hero's name.
function needLine(k){
 const q=SAVE.own.includes(k)?null:needOf(k),el=$('hNeed');el.hidden=!q;if(!q)return;
 const a=document.createElement('b'),b=document.createElement('span'),c=document.createElement('em');a.textContent='解鎖條件';b.textContent=q.text;c.textContent=q.ok?'✓ 達成':!GATE?'試玩版先不擋':q.m>1?q.n+' / '+q.m:'還沒達成';el.className=q.ok?'ok':'';el.replaceChildren(a,b,c)
}
