// ----- Achievements. Each one: id, name, how to get it, icon, and a check that runs at one kind of moment.
// Checks only read the run; they never change it, so a challenge plays the same with or without them.
const MEDALS=[];
const medalOf=id=>MEDALS.find(q=>q.id===id);
let medalQueue=[],medalShown=0;
function award(id){
 if(SAVE.medals[id]||!medalOf(id))return;
 SAVE.medals[id]=Date.now();if(S&&!S.won2)(S.got||=[]).push(id);persist();medalQueue.push(id);nextMedal()
}
function check(when){if(!S)return;for(const q of MEDALS)if(q.at===when&&!SAVE.medals[q.id]){let ok=false;try{ok=q.ok(S)}catch{}if(ok)award(q.id)}}
// One slim line at the top edge, one at a time, never over the thumb.
function nextMedal(){
 const el=$('medal'),now=performance.now();if(!medalQueue.length||now<medalShown)return;
 const q=medalOf(medalQueue.shift());medalShown=now+2600;el.replaceChildren(medalIcon(q),(()=>{const b=document.createElement('b');b.textContent=q.name;return b})());
 el.hidden=false;el.className='';void el.offsetWidth;el.className='go';sfx('coin');
 setTimeout(()=>{el.hidden=true;nextMedal()},2650)
}
// Icons reuse what is already drawn: heroes, bosses, items.
function medalIcon(q){
 const c=cache(24,24),i=q.icon;
 if(typeof i==='function'){i(c);return c.canvas}
 if(HEROES[i]){portrait(c,i,12,23,1,0,false);return c.canvas}
 if(BOSSES[i]){creature(c,i,12,14,0,'idle',.62);return c.canvas}
 if(typeof i==='number'){c.imageSmoothingEnabled=false;c.drawImage(i>18?emblem(i,'#ffd45a'):icons[i].canvas,0,0);return c.canvas}
 rawStamp(c,...({heart:[heart,hpOn,2,3,3],skull:[skull,skullHud,2,2,3],ghost:[echoMark,echoHud,4,4,2],crown:[crown,crownMap,3,6,2],cup:[trophy,{k:'#281d37',g:'#ffc644',o:'#e98132',y:'#ffea83',w:'#fffbc4',a:'#ac5030'},5,5,1]}[i]||[crown,crownMap,3,6,2]));return c.canvas
}
function openMedals(){
 if(mode!=='home')return;unlock();chirp(420,710,.12);SAVE.seenMedals=Object.keys(SAVE.medals).length;persist();
 const have=MEDALS.filter(q=>SAVE.medals[q.id]).length;$('medalCount').textContent=have+' / '+MEDALS.length;
 const list=$('medalList');list.replaceChildren();let group='';
 for(const q of MEDALS){
 if(q.group!==group){group=q.group;const h=document.createElement('h2');h.textContent=group;list.append(h)}
 const row=document.createElement('div'),t=document.createElement('span'),b=document.createElement('b'),e=document.createElement('em'),got=!!SAVE.medals[q.id];
 b.textContent=q.name;t.append(b,document.createElement('br'),q.how);if(!got&&q.count){const [n,m]=q.count();e.textContent=min(n,m)+'/'+m}else if(got)e.textContent='✓';
 row.className=got?'gold1':'off';row.append(medalIcon(q),t,e);list.append(row)}
 $('medals').hidden=false;$('medals').scrollTop=0
}
