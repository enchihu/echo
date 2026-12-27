// ----- Buttons and status use signs everybody knows (play, gear, share). Anything the player has to choose between is explained in words.
const GL={k:'#0a0f26',w:'#fff6de',b:'#7fd4ff',d:'#3f7fc0',y:'#ffd45a',o:'#ff8a4c',r:'#ff5a72',p:'#d79bff',g:'#7dffb0',m:'#8a9ac4'};
const GLYPH={
 faces:["y...y...y","yy.yyy.yy","yyyyyyyyy",".ooooooo.",".rwwrwwr.",".rwkrwkr.",".rrrrrrr.","..wrrrw..","...www..."],
 gas:["...mmm...","...mkm...","..yyyyy..",".ywooooo.",".ywooooo.",".rrwwwrr.",".ywooooo.",".ooooooo.","..mmmmm.."],
 dmg:['......kkk','.....kwwk','....kwbwk','...kwbwk.','kkkwbwk..','kyywwk...','.koyk....','koykyk...','kkk.kk...'],
 loop:[".........",".www.www.","wbbbwbbbw","wb.bwb.bw","wb..w..bw","wb.bwb.bw",".bbb.bbb.","..d...d..","........."],
 lock:["...www...","..wb.bw..","..wb.bw..",".yyyyyyy.",".ywyyyyo.",".yykkkyo.",".yyykyyo.",".yyykyyo.",".ooooooo."],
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
 dodge:['..ww...bb','..ww...bb','.wwww.bb.','wwwwwwbb.','..ww..bb.','..ww...bb','.wwww..bb','.w..w.b.b','ww..wwb.b'],
 squeeze:['o...o...o','.o..o..o.','..o.o.o..','.........','ooo.w.ooo','.........','..o.o.o..','.o..o..o.','o...o...o'],
 again:['..www..w.','.w...w.w.','w.....ww.','w....www.','w........','w......w.','.w....w..','..wwww...','.........'],
 home:['....w....','...www...','..wwwww..','.wwwwwww.','wwwwwwwww','.www.www.','.ww...ww.','.ww...ww.','.ww...ww.'],
 save:['...www...','...www...','...www...','.wwwwwww.','..wwwww..','...www...','w...w...w','w.......w','wwwwwwwww'],
 person:['...www...','..wwwww..','..wwwww..','..wwwww..','...www...','.........','.wwwwwww.','wwwwwwwww','wwwwwwwww'],
 share:['......www','......www','....wwwww','www.ww...','wwww.....','www.ww...','....wwwww','......www','......www'],
 check:['.........','........w','.......ww','......ww.','w....ww..','ww..ww...','.wwww....','..ww.....','.........'],
 duel:['w.......w','ww.....ww','.ww...ww.','..ww.ww..','...www...','..ww.ww..','y.w...w.y','.y.....y.','y.y...y.y'],
 star:['....y....','....y....','...ywy...','yyywwwyyy','.yywwwyy.','..ywwwy..','..yywyy..','.yy...yy.','.y.....y.'],
 belt:["..rrrrr..",".orwrwro.","..wwwww..",".bbbbbbb.","..ddddd..",".........",".mmmmmmm.","mwkmwkmwm",".ddddddd."],
 pillar:[".wwwwwww.","wbbbbbbbw",".yyyyyyy.","..wbmbd..","..wbmbd..","..wbmbd..","..wbmbd..",".yyyyyyy.","wbbbbbbbw"],
 doors:["pppp.pppp","p..p.p..p","p..p.p..p","p.w...w.p",".wwwwwww.","p.w...w.p","p..p.p..p","p..p.p..p","pppp.pppp"],
 car:[".........","..rrrr...",".rwbwbr..",".rwbwbbr.","rrrrrrrry","orrrrrroy","mkkmmmkkm",".mw...wm.","........."],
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

// What each skill does, in one plain sentence, and the numbers that grow: [label, value, unit].
const SAY=[()=>'揮劍掃一圈，砍中身邊所有怪',()=>'提高射速',()=>'沿路留下毒霧，怪踩進去就掉血',h=>'碰到分身就吃掉，提升攻擊。每吃 '+(h==='soul'?2:4)+' 隻回 1 顆心',()=>'閃電串起你和分身，電傷沿途的怪',()=>'分身在另一側多一個倒影，也會攻擊',()=>'命中讓怪減速，減速期間多受傷害',()=>'怪倒下時爆炸，波及附近的怪',()=>'自動擋下 1 次攻擊',()=>'分身疊成一隻大的，疊越多層越強',()=>'怪改追分身，追趕時多受傷害',()=>'挨打先記帳，限時內殺夠怪就免扣血',()=>'分身互傳餐袋撞怪，越傳傷害越高',()=>'沿路放下夾子，夾住怪 1.5 秒',()=>'打倒一定數量的怪，就多一隻貓幫忙',()=>'每秒和分身踩出震波，重疊處傷害更高',()=>'附近沒怪就蓄力，怪一靠近就把牠們推開',()=>'快被打到時，自動和分身交換位置',()=>'累積擊殺就能抽獎，10 抽保底'];
const NUM=[
 l=>[['傷害',3+2*l]],l=>[['射速','+'+rate(l)+'%']],l=>[['停留',1+l,' 秒'],['每秒傷害',round(4.4+2*l)]],l=>[['攻擊','+'+boost(l)+'%']],
 l=>[['每隔',interval(l).toFixed(1),' 秒'],['傷害',5+2*l]],l=>[['火力',25+15*l+'%']],l=>[['變慢',28+6*l+'%'],['多受傷害',10+6*l+'%']],l=>[['爆炸傷害',round((3+l*3)*bang())]],
 l=>[['每隔',22-3*l,' 秒恢復']],l=>[['每層火力',round((.72+.045*l)*100)+'%']],l=>[['多受傷害',20+10*l+'%']],l=>[['期限',secs(debtTime()),' 秒'],['要打倒',debtNeed(l),' 隻']],
 l=>[['傷害',7+3*l]],l=>[['傷害',10+4*l]],l=>[['每打倒',26-2*l,' 隻'],['最多',catMax(l),' 隻貓']],l=>[['傷害',round(2.6+1.4*l)]],
 l=>[['最高傷害',round((10+6*l)*1.4)]],l=>[['每隔',secs(540-45*l-70*up('sub')),' 秒 1 次']],l=>[['每打倒',pullNeed(l),' 隻']]
];
SAY[25]=()=>'繞回粉線封圈，圈住的怪會受傷、定身';SAY[26]=()=>'拖著冰箱急轉彎，甩出去撞怪';SAY[27]=()=>'朝怪跑去碰球，球會沿著跑的方向踢出去';SAY[28]=()=>'放手讓怪和子彈變慢，再走一步震開怪';
NUM[25]=l=>[['傷害',14+6*l+6*(S?S.stage:1)],['線留',(230+20*l)/60|0,' 秒']];NUM[26]=l=>[['傷害',round(4+2.4*l+2.2*(S?S.stage:1))]];NUM[27]=l=>[['傷害',8+4*l+3*(S?S.stage:1)],['球',1+(l>2),' 顆']];NUM[28]=l=>[['震開傷害',10+6*l+5*(S?S.stage:1)],['分身射速','+'+round(100*(.5+.1*l))+'%']];
// Which of the numbers goes on the card; the first one unless listed here.
const ONE={2:1,4:1,11:1,14:1};
// The numbers row under a skill: old value first when it is an upgrade.
function nums(now,before){
 const q=document.createElement('span');q.className='nums';
 now.forEach(([label,v,unit=''],i)=>{const e=document.createElement('i'),b=document.createElement('b'),o=before&&before[i][1];b.textContent=(before&&o!==v?o+' ▸ ':'')+v;e.append(label+' ',b,unit);q.append(e)});return q
}
const LAW={feast:['orb'],night:['moon'],ice:['ice'],seal:['dmg','no'],shrink:['squeeze'],grudge:['bad'],sushi:['belt'],lobby:['pillar'],door:['doors'],gas:['gas'],park:['car']},lawSign=k=>sign(LAW[k][0],!!LAW[k][1]);
// What the game is, for anyone who opens it for the first time. Shown in the settings sheet.
const HOWTO=[['boot','按住拖曳移動，角色會自動攻擊'],['ghost','分身會重走你的路，沿路打怪'],['orb','撿綠色光點升級，三張卡挑一張'],['star','首回打倒 40 隻覺醒，之後每 80 隻一次。無敵 4 秒並放大招'],['card','每招 3 級練滿。滿 2 招合體，滿 3 招三合一。絕配的招一起練滿，傷害多一倍'],['skull','躲開紅色範圍，打倒 Boss 上樓'],['crown','打贏 4 樓的 Boss 就通關']];
function howTo(){const el=document.createElement('div');el.className='howto';for(const [k,t] of HOWTO){const q=document.createElement('div'),b=document.createElement('span');b.textContent=t;q.append(sign(k),b);el.append(q)}return el}
// Pause sheet: a wall of icons. Tap one to read it.
function iconWall(rows){
 const el=document.createElement('div'),wall=document.createElement('div'),box_=document.createElement('p');el.className='sheetwall';wall.className='wall';box_.className='tell';
 rows.forEach(([ic,name,desc,cls,n],i)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label',name+'，'+desc);b.append(ic);if(n){const t=document.createElement('em');t.textContent=n;b.append(t)}
  b.onclick=()=>{for(const o of wall.children)o.classList.toggle('sel',o===b);const h=document.createElement('b');h.textContent=name;box_.replaceChildren(h,desc)};wall.append(b);if(!i)b.onclick()});
 el.append(wall,box_);return el
}
