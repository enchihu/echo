// ----- Achievements. Each one: id, name, how to get it, icon, and a check that runs at one kind of moment.
// Checks only read the run; they never change it, so a challenge plays the same with or without them.
const count_=(p,n)=>()=>[Object.keys(SAVE.tally).filter(k=>k.startsWith(p)).length,n];
const MEDALS=[
 ['again','起步','又是我','第一次叫出分身','ghost','echo',S=>S.echoes.length>0],
 ['next','起步','下面一位','打倒第一隻 Boss','split','boss',()=>true],
 ['fee','起步','繳學費','第一次倒下','skull','die',()=>true],
 ['wake','起步','叫醒我','第一次覺醒',S=>S,'god',S=>S.awakeAt>0],
 ['clear','起步','通關成功','打贏頂樓的 Boss','cup','win',()=>true],
 ['know','厲害','醒著出塔','覺醒後通關','crown','win',S=>S.awakeAt>0],
 ['plain','厲害','不靠搭配','沒覺醒也通關',0,'win',S=>!S.awakeAt],
 ['fifty','厲害','清一色','一次無敵清掉 50 隻','skull','god',S=>S.bestGod>=50],
 ['hundred','厲害','百人斬','一次無敵清掉 100 隻','skull','god',S=>S.bestGod>=100],
 ['clean','厲害','今天手感好','一整層沒受傷','heart','boss',S=>!S.hurtHere],
 ['perfect','厲害','零客訴','整局沒受傷就通關','heart','win',S=>!S.hurtN],
 ['big','厲害','只剩一滴','剩 1 顆心打倒 Boss','heart','boss',S=>S.hp===1],
 ['fast','厲害','趕時間','用時 3 分 40 秒內通關',1,'win',S=>S.won<=220*60],
 ['risk','厲害','皮在癢','兩次都走險路，然後通關','gate','win',S=>S.picks.length>1&&S.picks.every(v=>v)],
 ['late','厲害','責任制','加班撐滿 3 分鐘','clock','late',()=>true],
 ['duel','厲害','對不起啦','從朋友的連結通關','king','win',()=>!!RIVAL&&!RIVAL.mine],
 ['tree','好玩','木頭人','Boss 戰從頭到尾不動','coach','boss',S=>{const a=S.hist.slice(S.bossIn);return a.length>60&&a.every(q=>!q.moving)}],
 ['walk','好玩','我只負責走路','分身打倒八成怪，然後通關','ghost','win',S=>S.hits>=S.kills*.8],
 ['mine','好玩','都是分身打的','分身一局打倒 300 隻','ghost','god',S=>S.hits>=300],
 ['eat','好玩','吃飽還吃','一局吃掉 40 隻分身',3,'god',S=>S.feasts>=40],
 ['lamp','好玩','電費我付','第 2 層把 5 盞燈全點亮','guide','lamp',()=>true],
 ['pause','好玩','老闆來了','Boss 戰的時候按暫停','gate','pause',S=>!!S.boss&&S.boss.hp>0],
 ['think','好玩','我再想一下','選一張牌想了 30 秒','clock','pick',S=>performance.now()-(S.offerAt||performance.now())>30000],
 ['self','好玩','輸給自己','被頂樓的 Boss 打倒','king','die',S=>S.stage===TOP&&S.cause==='king'],
 ['ways','收集','花式倒下','被 5 種東西打倒過','skull','die',()=>count_('d-',5)()[0]>=5,count_('d-',5)],
 ['styles','收集','八種走法','8 種流派都通關過','cup','win',()=>count_('s-',8)()[0]>=8,count_('s-',8)],
 ['all','收集','全員下班','18 個角色都通關','cup','win',()=>HK.every(k=>winOf(k).n),()=>[HK.filter(k=>winOf(k).n).length,HK.length]],
 ...HK.map(k=>['w-'+k,'角色通關',heroName(k),'用'+heroName(k)+'通關',k,'win',S=>S.hero===k])
].map(([id,group,name,how,icon,at,ok,count])=>({id,group,name,how,icon:id==='wake'?'crown':icon,at,ok,count}));
const medalOf=id=>MEDALS.find(q=>q.id===id);
let medalQueue=[],medalShown=0;
function award(id){
 if(SAVE.medals[id]||!medalOf(id))return;
 SAVE.medals[id]=Date.now();if(S)(S.got||=[]).push(id);persist();medalQueue.push(id);nextMedal()
}
function check(when){if(!S)return;for(const q of MEDALS)if(q.at===when&&!SAVE.medals[q.id]){let ok=false;try{ok=q.ok(S)}catch{}if(ok)award(q.id)}}
// One slim line at the top edge, one at a time, never over the thumb.
function nextMedal(){
 const el=$('medal'),now=performance.now();if(!medalQueue.length||now<medalShown)return;
 const q=medalOf(medalQueue.shift());medalShown=now+2600;el.replaceChildren(medalIcon(q),(()=>{const b=document.createElement('b');b.textContent=q.name;return b})());
 el.hidden=false;el.className='';void el.offsetWidth;el.className='go';sfx('award');
 setTimeout(()=>{el.hidden=true;nextMedal()},2650)
}
// Icons reuse what is already drawn: heroes, bosses, items.
function medalIcon(q){
 const c=cache(24,24),i=q.icon;rawOval(c,12,12,11,11,'#263457');ring(c,12,12,11,'#a27a39');spark(c,4,4,2,'#ffdd83');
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
