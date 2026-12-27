// ----- Achievements. Each one: id, name, how to get it, icon, and a check that runs at one kind of moment.
// Checks only read the run; they never change it, so a challenge plays the same with or without them.
const count_=(p,n)=>()=>[Object.keys(SAVE.tally).filter(k=>k.startsWith(p)).length,n];
const MEDALS=[
 ['again','起步','又是我','第一次叫出分身','ghost','echo',S=>S.echoes.length>0],
 ['next','起步','下面一位','打倒第一隻 Boss','split','boss',()=>true],
 ['fee','起步','繳學費','第一次倒下','skull','die',()=>true],
 ['wake','起步','叫醒我','第一次覺醒',S=>S,'god',S=>S.gods>0],
 ['clear','起步','通關成功','打贏頂樓的 Boss','cup','win',()=>true],
 ['warm','戰鬥','熱身完畢','一局打倒 100 隻怪','skull','run',S=>S.kills>=100],
 ['cards','戰鬥','滿級分','第一次把一招升到滿級','crown','run',S=>S.tops.length>0],
 ['combo','戰鬥','這樣也行','第一次把兩招合體',4,'run',S=>S.fuse.length>0],
 ['combo2','戰鬥','三合一','一局做出 3 種合體',5,'run',S=>S.fuse.length>2],
 ['sweep','戰鬥','年終大掃除','沒覺醒時，3 秒內打倒 60 隻怪',0,'run',S=>S.kills-S.watch.pace[0]>=60],
 ['k1000','戰鬥','千人斬','一局打倒 1000 隻怪','skull','run',S=>S.kills>=1000],
 ['packed','戰鬥','人潮洶湧','場上同時有 40 隻怪，你還站著','split','run',S=>S.enemies.length>=40],
 ['party','戰鬥','揪團成功','同時有 6 隻分身幫你打','ghost','run',S=>!S.backAt&&S.echoes.length>=6],
 ['untouched','戰鬥','摸不到我','連續 60 秒沒受傷','night','run',S=>S.watch.calm>=120],
 ['edge','戰鬥','我還可以','剩 1 顆心撐過 10 秒','heart','run',S=>S.watch.thin>=20],
 ['back','戰鬥','起死回生','剩 1 顆心，又在同一層補回滿血','heart','run',S=>S.watch.low&&S.hpMax>2&&S.hp>=S.hpMax],
 ['snack','戰鬥','撿到就是賺到','一局撿到 7 顆心','heart','run',S=>S.eaten>=7],
 ['guard','戰鬥','門口保全','星盾一局擋下 5 次攻擊',8,'run',S=>S.blocked>=5],
 ['chest','戰鬥','打開看看','打開大地圖的寶箱','guide','chest',()=>true],
 ['early','戰鬥','不想等了','踩中央印記，提早叫出 Boss','gate','seal',()=>true],
 ['quick','戰鬥','急著下班','Boss 出現後 7 秒內打倒它',1,'boss',S=>S.tick-S.bossIn<=420],
 ['green','戰鬥','站對地方','連續躲過 10 次紅色範圍','boot','green',()=>true],
 ['know','厲害','醒著出塔','做出三合一，然後通關','crown','win',S=>S.awakeAt>0],
 ['plain','厲害','不靠搭配','沒做出三合一也通關',0,'win',S=>!S.awakeAt],
 ['fifty','厲害','清一色','一次覺醒清掉 50 隻','skull','god',S=>S.bestGod>=50],
 ['hundred','厲害','百人斬','一次覺醒清掉 100 隻','skull','god',S=>S.bestGod>=100],
 ['clean','厲害','今天手感好','一整層沒受傷','heart','boss',S=>!S.hurtHere],
 ['perfect','厲害','零客訴','整局沒受傷就通關','heart','win',S=>!S.hurtN],
 ['big','厲害','只剩一滴','剩 1 顆心打倒 Boss','heart','boss',S=>S.hp===1],
 ['fast','厲害','趕時間','用時 4 分鐘內通關',1,'win',S=>S.won<=240*60],
 ['risk','厲害','皮在癢','兩次都走險路，然後通關','gate','win',S=>S.picks.length>1&&S.picks.every(v=>v)],
 ['late','厲害','責任制','無盡模式撐滿 3 分鐘','loop','late',()=>true],
 ['duel','厲害','對不起啦','從朋友的連結通關','king','win',()=>!!RIVAL&&!RIVAL.mine],
 ['tree','好玩','木頭人','Boss 戰從頭到尾不動','coach','boss',S=>{const a=S.hist.slice(S.bossIn);return a.length>60&&a.every(q=>!q.moving)}],
 ['walk','好玩','我只負責走路','分身打倒八成怪，然後通關','ghost','win',S=>S.hits>=S.kills*.8],
 ['mine','好玩','都是分身打的','分身一局打倒 300 隻','ghost','god',S=>S.hits>=300],
 ['eat','好玩','吃飽還吃','一局吃掉 40 隻分身',3,'god',S=>S.feasts>=40],
 ['lamp','好玩','電費我付','大地圖把 5 盞燈全點亮','guide','lamp',()=>true],
 ['pause','好玩','老闆來了','Boss 戰的時候按暫停','gate','pause',S=>!!S.boss&&S.boss.hp>0],
 ['think','好玩','我再想一下','選一張牌想了 30 秒','clock','pick',S=>performance.now()-(S.offerAt||performance.now())>30000],
 ['self','好玩','輸給自己','被頂樓的 Boss 打倒','king','die',S=>S.stage===TOP&&S.cause==='king'],
 ['ways','收集','花式倒下','被 5 種東西打倒過','skull','die',()=>count_('d-',5)()[0]>=5,count_('d-',5)],
 ['faces','收集','都打過照面','打倒過全部 '+BK.length+' 種 Boss','faces','win',()=>BK.every(k=>SAVE.tally['b-'+k]),count_('b-',BK.length)],
 ['mixer','收集','什麼都加','做出 30 種不同的合體','cup','win',()=>count_('x-',30)()[0]>=30,count_('x-',30)],
 ['all','收集','全員下班',HK.length+' 個角色都通關','cup','win',()=>HK.every(k=>winOf(k).n),()=>[HK.filter(k=>winOf(k).n).length,HK.length]],
 ...HK.map(k=>['w-'+k,'角色通關',heroName(k),'用'+heroName(k)+'通關',k,'win',S=>S.hero===k])
].map(([id,group,name,how,icon,at,ok,count])=>({id,group,name,how,icon:id==='wake'?'crown':icon,at,ok,count}));
const medalOf=id=>MEDALS.find(q=>q.id===id);
let medalQueue=[],medalShown=0;
function award(id){
 if(SAVE.medals[id]||!medalOf(id))return;
 SAVE.medals[id]=Date.now();if(S)(S.got||=[]).push(id);persist();medalQueue.push(id);nextMedal()
}
function check(when){if(!S)return;for(const q of MEDALS)if(q.at===when&&!SAVE.medals[q.id]){let ok=false;try{ok=q.ok(S)}catch{}if(ok)award(q.id)}}
// Twice a second during a fight: a few things only achievements look at. Nothing in the game reads S.watch.
function watchRun(){
 const w=S.watch||={pace:[],calm:0,thin:0,low:false,hurt:0,stage:1};
 if(w.stage!==S.stage){w.stage=S.stage;w.low=false;w.thin=0}
 if(S.god>0||S.backAt)w.pace=[];w.pace.push(S.kills);if(w.pace.length>7)w.pace.shift();
 if(S.hurtN!==w.hurt){w.hurt=S.hurtN;w.calm=0}else w.calm++;
 if(S.hp===1&&S.hpMax>1){w.thin++;w.low=true}else w.thin=0;
 check('run')
}
// A banner drops in from the top edge, stays under the hearts and the score, and leaves the same way. One at a time.
function nextMedal(){
 const el=$('medal'),now=performance.now();if(!medalQueue.length||now<medalShown)return;
 // The result card lists everything that was earned, so only one banner plays over it, higher up.
 const end=mode==='won'||mode==='lost',q=medalOf(medalQueue.shift());if(end)medalQueue=[];
 const ms=medalQueue.length?2300:3200,t=document.createElement('div'),r=mode==='home'?null:$('board').getBoundingClientRect();medalShown=now+ms-40;
 for(const [k,v] of [['i','成就解鎖'],['b',q.name],['em',q.how]]){const e=document.createElement(k);e.textContent=v;t.append(e)}
 el.replaceChildren(medalIcon(q),t);el.style.setProperty('--y',end||!r||!r.height?'max(8px,env(safe-area-inset-top))':round(r.top+r.height*.072)+'px');el.style.setProperty('--t',ms+'ms');
 el.hidden=false;el.className='';void el.offsetWidth;el.className='go';sfx('award');buzz(18);
 setTimeout(()=>{el.hidden=true;nextMedal()},ms)
}
// Icons reuse what is already drawn: heroes, bosses, items.
function medalIcon(q){
 const c=cache(24,24),i=q.icon;rawOval(c,12,12,11,11,'#263457');ring(c,12,12,11,'#a27a39');spark(c,4,4,2,'#ffdd83');
 if(typeof i==='function'){i(c);return c.canvas}
 if(HEROES[i]){portrait(c,i,12,23,1,0,false);return c.canvas}
 if(BOSSES[i]){creature(c,i,12,14,0,'idle',.62);return c.canvas}
 if(GLYPH[i]){rawStamp(c,GLYPH[i],GL,7,7);return c.canvas}
 if(typeof i==='number'){c.imageSmoothingEnabled=false;c.drawImage(!isSkill(i)?emblem(i,'#ffd45a'):icons[i].canvas,0,0);return c.canvas}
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
