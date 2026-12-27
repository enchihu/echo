// ----- Buttons and status use signs everybody knows (play, gear, share). Anything the player has to choose between is explained in words.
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
 dodge:['..ww...bb','..ww...bb','.wwww.bb.','wwwwwwbb.','..ww..bb.','..ww...bb','.wwww..bb','.w..w.b.b','ww..wwb.b'],
 squeeze:['o...o...o','.o..o..o.','..o.o.o..','.........','ooo.w.ooo','.........','..o.o.o..','.o..o..o.','o...o...o'],
 again:['..www..w.','.w...w.w.','w.....ww.','w....www.','w........','w......w.','.w....w..','..wwww...','.........'],
 home:['....w....','...www...','..wwwww..','.wwwwwww.','wwwwwwwww','.www.www.','.ww...ww.','.ww...ww.','.ww...ww.'],
 save:['...www...','...www...','...www...','.wwwwwww.','..wwwww..','...www...','w...w...w','w.......w','wwwwwwwww'],
 person:['...www...','..wwwww..','..wwwww..','..wwwww..','...www...','.........','.wwwwwww.','wwwwwwwww','wwwwwwwww'],
 share:['......www','......www','....wwwww','www.ww...','wwww.....','www.ww...','....wwwww','......www','......www'],
 check:['.........','........w','.......ww','......ww.','w....ww..','ww..ww...','.wwww....','..ww.....','.........'],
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

// What each skill does, in one plain sentence, and the numbers that grow: [label, value, unit].
const SAY=[()=>'自動揮劍，砍身邊一整圈的怪',()=>'自動射擊變得更快',()=>'走過的路會留下毒霧，怪踩到就受傷',h=>'碰到分身就吃掉它，攻擊越來越強，每吃 '+(h==='soul'?2:4)+' 隻回 1 顆心',()=>'閃電從你身上連過每隻分身，碰到的怪都會被電',()=>'對面多一組對稱的分身，一起幫你打',()=>'子彈打中會讓怪變慢，變慢的怪更痛',()=>'被打倒的怪會爆炸，炸傷旁邊的怪',()=>'自動幫你擋下一次攻擊',()=>'分身疊成一隻大的，疊越多層越強',()=>'怪會改去追分身，追分身的怪更痛',()=>'受傷先不扣血，時間內打倒夠多怪就免還',()=>'餐袋在分身之間飛來飛去，撞到怪就痛，越傳越痛',()=>'沿路放下夾子，夾住怪 1.5 秒',()=>'打倒夠多怪就來一隻貓，幫你抓怪',()=>'每秒跟分身一起踏出震波，重疊的地方更痛',()=>'附近沒怪就蓄力，怪一靠近就把牠們推開',()=>'快被打到時，自動和分身交換位置',()=>'打倒夠多怪就抽 1 次獎，10 抽有保底'];
const NUM=[
 l=>[['傷害',3+2*l]],l=>[['射速','+'+rate(l)+'%']],l=>[['停留',1+l,' 秒'],['每秒傷害',round(4.4+2*l)]],l=>[['攻擊','+'+boost(l)+'%']],
 l=>[['每隔',interval(l).toFixed(1),' 秒'],['傷害',5+2*l]],l=>[['火力',25+15*l+'%']],l=>[['變慢',28+6*l+'%'],['多受傷害',10+6*l+'%']],l=>[['爆炸傷害',round((3+l*3)*bang())]],
 l=>[['每隔',22-3*l,' 秒恢復']],l=>[['每層火力',round((.72+.045*l)*100)+'%']],l=>[['多受傷害',20+10*l+'%']],l=>[['期限',secs(debtTime()),' 秒'],['要打倒',debtNeed(l),' 隻']],
 l=>[['傷害',7+3*l]],l=>[['傷害',10+4*l]],l=>[['每打倒',26-2*l,' 隻'],['最多',catMax(l),' 隻貓']],l=>[['傷害',round(2.6+1.4*l)]],
 l=>[['最高傷害',round((10+6*l)*1.4)]],l=>[['每隔',secs(540-45*l-70*up('sub')),' 秒 1 次']],l=>[['每打倒',pullNeed(l),' 隻']]
];
// Which of the numbers goes on the card; the first one unless listed here.
const ONE={2:1,4:1,11:1,14:1};
// The numbers row under a skill: old value first when it is an upgrade.
function nums(now,before){
 const q=document.createElement('span');q.className='nums';
 now.forEach(([label,v,unit=''],i)=>{const e=document.createElement('i'),b=document.createElement('b'),o=before&&before[i][1];b.textContent=(before&&o!==v?o+' ▸ ':'')+v;e.append(label+' ',b,unit);q.append(e)});return q
}
const LAW={feast:['orb'],night:['moon'],ice:['ice'],seal:['dmg','no'],shrink:['squeeze'],grudge:['bad']},lawSign=k=>sign(LAW[k][0],!!LAW[k][1]);
// What the game is, for anyone who opens it for the first time. Shown in the settings sheet.
const HOWTO=[['boot','拖曳就能走，攻擊是自動的'],['ghost','每 5 秒，過去的你會回來，重走你剛剛的路，幫你一起打'],['orb','撿綠色經驗升級，三選一變強'],['card','第一次升級先選流派，之後拿金框的卡：3 格變強，6 格覺醒'],['skull','每層撐到最後會出現 Boss，打贏就上樓'],['crown','打贏第 4 層就通關']];
function howTo(){const el=document.createElement('div');el.className='howto';for(const [k,t] of HOWTO){const q=document.createElement('div'),b=document.createElement('span');b.textContent=t;q.append(sign(k),b);el.append(q)}return el}
// Pause sheet: a wall of icons. Tap one to read it.
function iconWall(rows){
 const el=document.createElement('div'),wall=document.createElement('div'),box_=document.createElement('p');el.className='sheetwall';wall.className='wall';box_.className='tell';
 rows.forEach(([ic,name,desc,cls,n],i)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label',name+'，'+desc);b.append(ic);if(n){const t=document.createElement('em');t.textContent=n;b.append(t)}
  b.onclick=()=>{for(const o of wall.children)o.classList.toggle('sel',o===b);const h=document.createElement('b');h.textContent=name;box_.replaceChildren(h,desc)};wall.append(b);if(!i)b.onclick()});
 el.append(wall,box_);return el
}
