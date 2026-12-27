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
// The result card: one look, no scrolling. Plays one real run, then dresses it up as every kind of ending. await fitResult()
window.fitResult=async function(){
 const e=__e,bad=[],p=document.getElementById('paper'),wait=()=>new Promise(r=>setTimeout(r,20));let n=0,low=0,tight=0,zoomed=0;e.LAMPS=false;
 const ids=e.MEDALS.map(q=>q.id).sort((a,b)=>e.MEDALS.find(q=>q.id===b).name.length-e.MEDALS.find(q=>q.id===a).name.length);
 let r,k=0;do r=runBot({seed:78+k,first:'plague',lag:12,every:6,noise:.8,door:'safe',pathFirst:true});while(r.mode!=='won'&&++k<6);if(r.mode!=='won')return 'no run was won';const S=e.S;
 for(const kind of ['won','lost','late'])for(const got of [0,1,3,6])for(const rival of [null,{nick:'一二三四五六七八',score:9999999,hero:'blade'}])for(const coins of [0,150,99999999]){
  e.RIVAL=rival;S.got=ids.slice(0,got);S.over=kind==='late'?1:0;S.offWork=kind==='late';e.mode=kind==='lost'?'lost':'won';if(kind==='lost')S.won=0;else S.won=99999;S.score=9999999;S.kills=9999;S.hits=9999;S.gods=99;S.cause='king';S.crowned=got>3;S.before=got?1700:0;e.SAVE().coins=coins;e.SAVE().own=['blade','archer'];
  e.panel();await wait();n++;const b=p.getBoundingClientRect();
  for(const q of p.querySelectorAll('#twin button,#again'))if(q.offsetParent){const c=q.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(q);const k=r.getBoundingClientRect();if(k.left<c.left+3||k.right>c.right-3)bad.push(kind+' label too wide '+q.id)}low=Math.max(low,b.bottom);if(p.querySelector('.cut'))tight++;if(p.style.zoom)zoomed++;
  const tag=[kind,got,rival?'rival':'',coins].join(' ');if(b.top<-1||b.bottom>innerHeight+1||p.scrollHeight>p.clientHeight+1)bad.push(tag+' '+Math.round(b.top)+'..'+Math.round(b.bottom)+' scroll '+(p.scrollHeight-p.clientHeight));
  for(const q of p.querySelectorAll('.stats,.bag,.chips,#got,#earn,#twin,#links,#duel,#quip,#heading,strong'))if(q.offsetParent){const c=q.getBoundingClientRect(),k=[...q.children].map(z=>z.getBoundingClientRect()).filter(z=>z.width);if(c.right>b.right+1||c.left<b.left-1||k.some(z=>z.right>b.right-2||z.left<b.left+2))bad.push(tag+' wide '+(q.id||q.className||q.tagName))}
 }
 e.RIVAL=null;return {size:innerWidth+'x'+innerHeight,screens:n,lowest:Math.round(low),shortened:tight,zoomed,bad:bad.length,first:bad.slice(0,6)}
};
