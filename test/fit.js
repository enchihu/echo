// In the browser, on test/test.html: do all card screens and hero pages fit? Returns the worst case. fetch('/test/fit.js').then(r=>r.text()).then(eval), then await fitCards()
window.fitCards=async function(){
 const e=__e,bad=[],wait=()=>new Promise(r=>requestAnimationFrame(r)||setTimeout(r,30));let n=0,low=0;
 // Every possible card once: each thing at each level, with nothing, one or two others at the top.
 for(const h of e.HK){const K=e.KIT[h];for(let k=0;k<21;k++){
  e.home();e.start(h);const S=e.S,up=(c,m)=>{while(e.rank(c)<m)e.gain(c)};S.hold=false;S.rolls=1;S.level=[2,6,9][k%3];
  const at=i=>K[(k+i)%7],tops=k%3;for(let i=0;i<tops;i++)up(at(i+3),3);for(let i=0;i<3;i++)up(at(i),[0,1,2][(k/7|0)]);
  const raw=[at(0),at(1),k%2?at(2):40+(k*5)%13];e.offer(false);S.options=raw;e.showCards();await wait();
  const box=document.querySelector('#menu').getBoundingClientRect(),last=[...document.querySelectorAll('#reroll,.pick')].filter(q=>q.offsetParent).map(q=>q.getBoundingClientRect().bottom);n++;low=Math.max(low,...last);
  if(box.top<-1||Math.max(...last)>innerHeight+1)bad.push(h+k+' '+Math.round(box.top)+'..'+Math.round(Math.max(...last)));
  for(const q of document.querySelectorAll('.pick,#kindbar'))if(q.offsetParent)for(const z of q.querySelectorAll('.name,.say,.bonus,.nums,small,em'))if(z.scrollWidth>z.clientWidth+2&&getComputedStyle(z).display!=='inline')bad.push(h+k+' wide '+z.textContent.slice(0,14))
 }}
 return {size:innerWidth+'x'+innerHeight,screens:n,lowest:Math.round(low),bad:bad.length,first:bad.slice(0,6)}
};
