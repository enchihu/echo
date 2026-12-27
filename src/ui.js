// ----- Pictures before words. Cards, doors and results show small signs with a number; the full sentence lives in the pause sheet.
const GL={k:'#0a0f26',w:'#fff6de',b:'#7fd4ff',d:'#3f7fc0',y:'#ffd45a',o:'#ff8a4c',r:'#ff5a72',p:'#d79bff',g:'#7dffb0',m:'#8a9ac4'};
const GLYPH={
 dmg:['......kkk','.....kwwk','....kwbwk','...kwbwk.','kkkwbwk..','kyywwk...','.koyk....','koykyk...','kkk.kk...'],
 clock:['..kkkkk..','.kbbbbbk.','kbwwkwwbk','kbwwkwwbk','kbwwkkkbk','kbwwwwwbk','kbwwwwwbk','.kbbbbbk.','..kkkkk..'],
 rate:['.........','kyk..kyk.','.kyk..kyk','..kyk..ky','...kyk..k','..kyk..ky','.kyk..kyk','kyk..kyk.','.........'],
 boot:['....kkkk.','....kooyk','bbb.koook','....koook','bb..kooow','....koookk','bbb.koooook','....kyyyyyk','.....kkkkk.'],
 crit:['....r....','..rrrrr..','.r..r..r.','.r.....r.','rrr.y.rrr','.r.....r.','.r..r..r.','..rrrrr..','....r....'],
 mag:['kkkk.kkkk','kwwk.kwwk','krrk.krrk','krrk.krrk','krrk.krrk','krrrkrrrk','.krrrrrk.','..krrrk..','...kkk...'],
 shield:['kkkkkkkkk','kbbbwdddk','kbbbwdddk','kwwwwwwwk','kdddwbbbk','.kddwbbk.','.kddwbbk.','..kdwbk..','...kkk...'],
 area:['....o....','.o..o..o.','..oyyyo..','..ywwwy..','oyywwwyyo','..ywwwy..','..oyyyo..','.o..o..o.','....o....'],
 ice:['....w....','.w..b..w.','..b.b.b..','...bwb...','wbbwwwbbw','...bwb...','..b.b.b..','.w..b..w.','....w....'],
 card:['kkkkkkkk.','kyyyyyyk.','kddddddk.','kddwwddk.','kdwwwwdk.','kddwwddk.','kddwwddk.','kyyyyyyk.','kkkkkkkk.'],
 dice:['kkkkkkkkk','kwwwwwwwk','kwkwwwkwk','kwwwwwwwk','kwwwkwwwk','kwwwwwwwk','kwkwwwkwk','kwwwwwwwk','kkkkkkkkk'],
 moon:['...www...','.www.....','.ww......','www......','www......','www.....w','.www...ww','.wwwwwww.','...www...'],
 slip:['w...w...w','.w...w...','..w...w..','...w...w.','bbbbbbbbb','.........','dddddddd.','.........','..ddddddd'],
 squeeze:['o...o...o','.o..o..o.','..o.o.o..','.........','ooo.w.ooo','.........','..o.o.o..','.o..o..o.','o...o...o'],
 again:['..www..w.','.w...w.w.','w.....ww.','w....www.','w........','w......w.','.w....w..','..wwww...','.........'],
 home:['....w....','...www...','..wwwww..','.wwwwwww.','wwwwwwwww','.www.www.','.ww...ww.','.ww...ww.','.ww...ww.'],
 save:['...www...','...www...','...www...','.wwwwwww.','..wwwww..','...www...','w...w...w','w.......w','wwwwwwwww'],
 person:['...www...','..wwwww..','..wwwww..','..wwwww..','...www...','.........','.wwwwwww.','wwwwwwwww','wwwwwwwww'],
 duel:['w.......w','ww.....ww','.ww...ww.','..ww.ww..','...www...','..ww.ww..','y.w...w.y','.y.....y.','y.y...y.y'],
 play:['ww.......','wwww.....','wwwwww...','wwwwwwww.','wwwwwwwww','wwwwwwww.','wwwwww...','wwww.....','ww.......'],
 gear:['...w.w...','.w.www.w.','..wwwww..','wwww.wwww','.ww...ww.','wwww.wwww','..wwwww..','.w.www.w.','...w.w...']
};
// Signs that already exist as art elsewhere in the game.
const signArt=k=>GLYPH[k]?[GLYPH[k],GL]:({heart:[heart,hpOn],skull:[skull,{k:'#0a0f26',w:'#ffd6d6'}],ghost:[echoMark,{w:'#62ffe3',d:'#1a4a6a'}],bad:[echoMark,{w:'#ff7f94',d:'#5a1026'}],orb:[orbBig,orbMap],cat:[catArt,catMap],trap:[trapArt,trapMap],bag:[bagArt,bagMap],crown:[crown,crownMap]})[k];
function sign(k,no=false){
 let q;if(k==='you'){const c=cache(24,20);portrait(c,S&&mode!=='home'?S.hero:SAVE.hero,11,19,.8,0,false);q=c}
 else{const [a,m]=signArt(k),w=max(...a.map(r=>r.length));q=cache(w*2,a.length*2);rawStamp(q,a,m,0,0,2)}
 if(no){const {width:w,height:h}=q.canvas;for(const [o,col] of [[1,'#0a0f26'],[0,'#ff5a72']]){pixelLine(q,1,1+o,w-3,h-3+o,col,2);pixelLine(q,w-3,1+o,1,h-3+o,col,2)}}
 return q.canvas
}
// One chip: [sign, text, mood]. mood 'bad' is a price, 'no' crosses the sign out.
function chip([k,v='',mood],old){
 const e=document.createElement('i'),b=document.createElement('b');e.className='chip'+(mood?' bad':'');e.append(sign(k,mood==='no'));
 if(old!==undefined&&old!==v){const o=document.createElement('u');o.textContent=old+' ▸';e.append(o)}
 if(v!==''){b.textContent=v;e.append(b)}return e
}
function chips(list,before){const q=document.createElement('span');q.className='chips';list.forEach((c,i)=>q.append(chip(c,before&&before[i]?before[i][1]:undefined)));return q}
const face=(el,k,text='')=>{el.replaceChildren(sign(k),text)};

// Skills: a few words when it is new, only the numbers that change after that.
const SAY=['砍身邊一整圈','射得更快','走過的路會留毒','吃掉分身變強','分身之間放電','對面多一組分身','打中會變慢','打倒的怪會爆炸','自動擋一下','分身疊成一隻大的','怪會跟著分身走','受傷可以先欠著','餐袋在分身間傳','沿路放夾子','打怪來一隻貓','每秒一次震波','怪靠近就推開','快被打到就換位','打怪就抽獎'];
const NUM=[
 l=>[['dmg',3+2*l]],l=>[['rate','+'+rate(l)+'%']],l=>[['clock',1+l+'s']],l=>[['dmg','+'+boost(l)+'%'],['ghost','×'+(S.hero==='soul'?2:4)],['heart','+1']],
 l=>[['clock',interval(l).toFixed(1)+'s']],l=>[['dmg',25+15*l+'%']],l=>[['ice','−'+(28+6*l)+'%'],['dmg','+'+(10+6*l)+'%']],l=>[['area',round((3+l*3)*bang())]],
 l=>[['shield','×1'],['clock',22-3*l+'s']],l=>[['dmg',round((.72+.045*l)*100)+'%']],l=>[['dmg','+'+(20+10*l)+'%']],l=>[['clock',secs(debtTime())+'s'],['skull','×'+debtNeed(l)]],
 l=>[['bag',7+3*l]],l=>[['trap',10+4*l],['clock','1.5s']],l=>[['skull','×'+(26-2*l)],['cat','×'+catMax(l)]],l=>[['area',round(2.6+1.4*l)]],
 l=>[['area',round((10+6*l)*1.4)]],l=>[['clock',secs(540-45*l-70*up('sub'))+'s']],l=>[['skull','×'+pullNeed(l)],['dice','×1']]
];
const MAXED=['多砍第二圈','每 5 發貫穿全場','中毒就毒到倒下','吃完狂暴 3 秒','電線圍住全觸電','倒影連出光線','中 5 發就結凍','連倒 10 隻全場炸','擋住就清子彈','每 5 秒重踏清場','消失前吸怪再炸','還清回 1 顆心','第 4 手大爆炸','一次夾一群','5 貓到齊，大貓掃場','每 8 拍超大震波','蓄滿多擋 1 下','換位後隱身 2 秒','5 抽就保底'];
const FUSED={'0-1':'揮斬甩出 8 把刀','0-7':'踢出爆炸球','1-4':'打中放電，再傳 2 隻','1-5':'分身一次射 3 發','1-6':'打中碎成 3 片冰','2-4':'中毒的怪會被雷劈','2-7':'中毒的倒下就炸','3-5':'吃掉的分身會回來','3-7':'吃完衝擊，清子彈','6-8':'每 6 秒放出冰殼','7-9':'每疊一層炸一次','2-10':'跟隊的怪互相傳毒','7-11':'還清就全場爆炸','6-12':'餐袋經過就結凍','7-13':'夾子會連環爆','2-14':'貓抓到就中毒','4-15':'每兩拍放一次電','6-16':'推開時順便結凍','5-17':'倒影也能換位','1-18':'爆擊多抽 1 次'};
const WILD=[['往後也射一發'],['子彈撞牆會彈回來'],['站著不動時',[['rate','+80%']]],['一直走就更痛',[['dmg','+50%']]],['',[['dmg','+50%'],['heart','−2','bad']]],['撿滿就放一圈子彈',[['orb','×12']]],['分身一出現就炸'],['倒下就倒帶 5 秒',[['heart','×1']]],['隨機 2 招各升 1 級',[['dice','×2']]],['剩 1 顆心時',[['dmg','+80%']]],['子彈變大',[['rate','−15%','bad']]],['怪越近越痛',[['dmg','+60%']]],['打 Boss 時',[['dmg','+35%']]]];
const FLOW={
 rush:['分身來得快',()=>[['clock','3s'],['ghost','+2'],['dmg','−10%','bad']]],slow:['分身慢，但很痛',()=>[['dmg','×1.9'],['clock',S.hero==='clock'?'6.5s':'8s','bad']]],
 snake:['分身排隊跟著你',()=>[['dmg','+35%']]],timed:['分身到時間就自爆',()=>[['clock','2.5s'],['area','8s']]],
 boss:['讓分身替你打',()=>[['ghost','+55%'],['you','','no']]],flat:['分身越多你越強',()=>[['you','+65%'],['ghost','','no']]],
 party:['靠近分身射更快',()=>[['rate','+60%']]],guard:['分身原地當砲台',()=>[['rate','+60%'],['boot','','no']]]};
const DROP={gate:['往四周丟罰單',n=>[['clock','5s'],['card','×'+(n?20:12)]]],king:['從前的你一起打',n=>[['ghost',n?'×2':'×1']]],eater:['打怪就回血',n=>[['skull','×'+(n?40:60)],['heart','+1']]],split:['怪倒下噴黏液彈',n=>[['orb','×'+(n?5:3)]]]};
const GROW={blade:[['heart','+1'],['dmg','+15%']],archer:[['boot','+8%'],['dmg','+12%']],plague:[['mag','+50%'],['dmg','+30%']],storm:[['crit','+10%'],['dmg','+20%']],soul:[['heart','+1'],['ghost','▸'],['heart','+1']],clock:[['clock','−0.5s'],['ghost','+1']],night:[['moon','+1s'],['clock','−2s']],rebel:[['ghost','+25%']],coach:[['heart','+1'],['ghost','+1']],guide:[['ghost','+1'],['mag','+30%']],debt:[['clock','+1.5s'],['skull','−2']],rider:[['boot','+10%'],['bag','+25%']],claw:[['orb','+10%'],['trap','+2']],cat:[['cat','+1'],['crit','+5%']],drill:[['ghost','+1'],['area','+20%']],shy:[['boot','↑'],['clock','−30%']],sub:[['clock','−1s'],['ghost','+1']],gacha:[['dice','+1'],['skull','−1']]};
const BORN={blade:['',[['heart','+1']]],archer:['',[['boot','+10%']]],plague:['',[['mag','+50%']]],storm:['',[['crit','+10%']]],soul:['吃分身回血',[['ghost','×2'],['heart','+1']]],clock:['分身來得快',[['clock','4s'],['ghost','+1']]],night:['定時隱身',[['clock','12s'],['moon','2s']]],rebel:['分身倒著走',[]],coach:['分身疊成一隻',[['heart','×6']]],guide:['開場就有分身',[['ghost','+1'],['mag','+30%']]],debt:['受傷先欠著',[]],rider:['',[['boot','+12%']]],claw:['',[['orb','+10%']]],cat:['',[['cat','+1'],['crit','+5%']]],drill:['',[['ghost','+1']]],shy:['沒怪時跑更快',[['boot','↑']]],sub:['分身替你擋一下',[['ghost','+1'],['shield','×1']]],gacha:['',[['dice','+1']]]};
const KEEP={watch:['分身兩倍速',[['ghost','×2']]],thread:['你和分身之間有割線',[]],tomb:['分身消失就爆炸',[['ghost',''],['area','']]],pact:['馬上升級',[['card','+2'],['heart','−2','bad']]],lamp:['分身幫你撿經驗',[['orb','+50%']]]};
const STATCHIP=[[['crit','+8%']],[['crit','+25%'],['dmg','↑']],[['boot','+6%']],[['mag','+25%']],[['heart','+2']],[['clock','−0.7s'],['ghost','+1']]];
const LAW={feast:['經驗加倍',['orb']],night:['看不遠',['moon']],ice:['會一直滑',['ice']],seal:['你不能打',['dmg','no']],shrink:['場地變小',['squeeze']],grudge:['分身會咬你',['bad']]};
// Level pips. Awakening progress uses the same squares and ends in a star.
function pips(n,of,cls=''){const q=document.createElement('span');q.className='pips '+cls;for(let i=0;i<of;i++){const d=document.createElement('i');if(i<n)d.className=i===n-1?'on new':'on';q.append(d)}return q}
// What a card shows, by card code.
function brief(c){
 if(c>=100)return {say:FUSED[FK[c-100]]};
 if(c===80)return {num:GROW[S.hero]};
 if(c>=90&&c<100){const [say,num]=KEEP[Object.keys(RELICS)[c-90]];return {say,num}}
 if(c>80){const k=BK[c-81],n=S.loot[k]||0,[say,f]=DROP[k];return {say:n?'':say,num:f(n),was:n?f(0):null}}
 if(c>=60){const [say,f]=FLOW[SK[c-60]];return {say,num:f()}}
 if(c>=40){const [say,num]=WILD[c-40];return {say,num}}
 if(c>=20)return {num:STATCHIP[c-20],pips:c!==24?[S.stats[c-20]+1,3]:null};
 const lv=S.lv[c];if(lv===4&&!(c===primary()&&S.style&&toAwake()===1))return {say:MAXED[c]};
 return {say:lv?'':SAY[c],num:NUM[c](lv+1),was:lv?NUM[c](lv):null,pips:[lv+1,5]}
}
// Pause sheet: a wall of icons. Tap one to read it.
function iconWall(rows){
 const el=document.createElement('div'),wall=document.createElement('div'),box_=document.createElement('p');el.className='sheetwall';wall.className='wall';box_.className='tell';
 rows.forEach(([ic,name,desc,cls,n],i)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label',name+'，'+desc);b.append(ic);if(n){const t=document.createElement('em');t.textContent=n;b.append(t)}
  b.onclick=()=>{for(const o of wall.children)o.classList.toggle('sel',o===b);const h=document.createElement('b');h.textContent=name;box_.replaceChildren(h,desc)};wall.append(b);if(!i)b.onclick()});
 el.append(wall,box_);return el
}
