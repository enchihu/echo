// In the browser, on test/test.html: do all card screens fit? Returns the worst case. fetch('/test/fit.js').then(r=>r.text()).then(eval), then await fitCards()
window.fitCards=async function(){
 const e=__e,bad=[];let n=0,low=0;
 for(const h of e.HK)for(let k=0;k<8;k++){
  e.home();e.start(h);const S=e.S,F=e.FLOWS[h];S.hold=false;S.seed=k*37+5;S.pool=e.openPool(h,S.seed);S.rolls=1;S.level=[2,3,5,8,9,12,13,17][k];
  if(k){S.flow=F[k%2];const a=S.pool[0],m=S.pool.filter(i=>i!==a&&e.isGold(i));S.lv[a]=[0,1,3,4,4,5,4,4][k];S.lv[m[0]]=[0,0,0,3,2,4,2,4][k];if(k>4)S.lv[S.pool.find(i=>!S.lv[i])]=2}
  e.offer(false);await new Promise(r=>requestAnimationFrame(r)||setTimeout(r,30));
  const box=document.querySelector('#menu').getBoundingClientRect(),last=[...document.querySelectorAll('#reroll,.pick')].filter(q=>q.offsetParent).map(q=>q.getBoundingClientRect().bottom);n++;low=Math.max(low,...last);
  if(box.top<-1||Math.max(...last)>innerHeight+1)bad.push(h+k+' '+Math.round(box.top)+'..'+Math.round(Math.max(...last)));
  for(const q of document.querySelectorAll('.pick'))if(q.offsetParent)for(const z of q.querySelectorAll('.name,.say,.bonus,.nums,small'))if(z.scrollWidth>z.clientWidth+2)bad.push(h+k+' wide '+z.textContent.slice(0,14))
 }
 return {size:innerWidth+'x'+innerHeight,screens:n,lowest:Math.round(low),bad:bad.length,first:bad.slice(0,5)}
};
