// One rig per boss, used in doors and during combat.
function creature(c,id,x,y,t=0,phase='idle',s=1,flash=false,flip=false){
 const step=floor(t*7)%4,frame=bake(['chief',id,phase,flash,step].join(':'),44,46,q=>{
 q.translate(22,25);
 const K='#180f2a',R=flash?'#ffa293':'#c92e52',W='#fff2cf',G='#ffca54',H=flash?'#fff2df':'#ff6363',B='#65315d',D='#351632',I='#ffacc0',M='#81ffe3';
 const r=(x,y,w,h,a)=>box(q,x,y,w,h,a),l=(x,y,X,Y,a,w=1)=>pixelLine(q,x,y,X,Y,a,w),o=(x,y,w,h,a)=>rawOval(q,x,y,w,h,a);
 const warn=phase==='warn',bob=step===1?-1:step===3?1:0;
 if(id==='king'){
  // Purple revenant with a split, ragged cloak and floating shards.
  for(let side of [-1,1])for(let i=0;i<6;i++){
   let j=side*(8+i);r(j,-6-i+bob,2,8-i,'#5e29ad');r(j,-7-i+bob,1,4,'#fa88ff')
  }
  for(let i=-8;i<9;i++)r(i,2,1,5+((i+9)*5+step)%6,i%3?'#6c28a3':'#9d45d1');
  hero(q,0,8+bob,1,'king',t,false,true);
  rawStamp(q,crown,crownMap,-4,-16+bob);
  for(let j=0;j<3;j++)spark(q,9+step-j*9,-1-j*4,1,'#ff75db');
  if(warn)spark(q,10,-1,3,'#ffa459');
  if(flash)r(-1,-5,7,2,W);
 }else if(id==='gate'){
  // A heavy gate knight with a brass keyhole and a watchman's lantern.
  for(let a of [-1,1]){
   const h=a===1?bob:-bob;r(5*a-3,5+h,7,7,K);r(5*a-2,7+h,5,4,B);r(5*a-2,9+h,5,1,G);
   l(a*8-1,-4,a*11-1,7,K,4);l(a*8,-4,a*11,5,R,2)
  }
  o(0,2,10,8,K);o(0,2,9,7,B);o(0,1,7,6,R);
  for(let a of [-1,1]){
   let z=a*9,v=warn?-5:0;
   o(z,v,5,5,K);o(z,v,4,4,R);r(z-3,v-3,7,2,G);r(z-2,v-3,3,1,W);
   r(z-3,v+1,7,1,D);r(z-1,v+2,3,2,G);
   l(a*5-1,-6,a*10-1,-11,K,3);l(a*6,-5,a*10,-11,G,2);r(a*10,-13,1,5,W)
  }
  q.translate(0,bob);o(0,-6,8,7,K);o(0,-6,7,6,R);r(-6,-8,13,6,K);
  for(let a of [-1,1]){l(a*6,-8,a,-6,G,2);r(a*3-1,-6,3,2,warn?W:H)}
  r(-1,-14,3,10,G);r(0,-13,1,7,W);r(-5,-3,11,3,K);
  for(let j=-4;j<5;j+=2)r(j,-3,1,3,B);
  o(0,4,4,4,G);o(0,3,1,1,K);r(-1,4,3,3,K);
  if(warn){spark(q,0,4,3,W);r(-7,-6,15,1,H)}
 }else if(id==='eater'){
  const chew=phase==='chew',gap=chew?1+(step%2)*2:warn?7:5;
  for(let a of [-1,1]){
   l(8*a,-2,13*a,6,K,3);l(8*a,-2,13*a,6,'#ef7f59',2);o(12*a,7,2,2,B);
   l(a*11,-5,a*14,-10,'#fbc988',2);r(a*14,-11,2,2,W)
  }
  o(0,0,12,11,K);o(0,1,11,10,chew?'#ffd071':'#ae3763');
  o(0,-8,9,4,I);for(let j of [-6,0,6])o(j,-11,4,3,W);
  for(let j of [-6,5]){o(j,-6,3,3,K);r(j-1,-7,3,2,chew?M:G);if(chew)spark(q,j,-6,2,W)}
  o(0,3,10,gap+1,K);o(0,4,7,gap,D);
  o(1,4+floor(gap/2),5,1,H);
  for(let a=-8;a<=8;a+=4){r(a-1,3-gap,3,2,W);r(a,4-gap,1,2,W);r(a,2+gap,2,2,W)}
  if(chew){for(let i=0;i<5;i++)spark(q,-12+i*6,-12-((step+i)%3),1,M);r(-2,0,5,6,R);r(0,1,1,4,W);r(-1,2,3,1,W)}
  else{r(-6,1+gap,2,5,M);r(-6,7+gap,2,1,M)}
 }else{
  const u=phase==='air'?3:warn?-4:0,w=15-round(u*.7),h=11+u;
  for(let j=0;j<=2*h;j++){
   const a=round(w*Math.sqrt(max(0,1-((j-h)/h)**2))*(.88+.16*j/h));
   const z=j-h;
   r(-a-1,z,a*2+3,1,K);r(-a,z,2*a+1,1,z<0?H:z<h*.6?R:'#882858');
   if(j>2&&j<h)r(-a+1,z,2,1,I)
  }
  for(let a of [-1,1]){o(a*(w-4),h-2,4,3,R);r(a*(w-4),h-3,2,1,I);
   l(a*9-1,-4,a*4-1,-2,D,3);r(a*6-1,-1,3,3,K);r(a*6,-1,1,2,W)}
  r(-3,3,7,2,K);r(-2,3,2,2,W);r(1,3,2,2,W);
  o(-6,-h+4,3,1,W);o(5,-h+4,1,1,I);
  for(let j=-7;j<=7;j++){let z=-h-3+round(2*sin(j*.3));r(j,z,1,3,G);if(j%3===0)r(j,z-3,1,4,W)}
  if(warn)spark(q,0,-h,2,W)
 }
 });
 c.save();c.translate(round(x),round(y));c.scale(flip?-s:s,s);c.imageSmoothingEnabled=false;c.drawImage(frame,-22,-25);c.restore()
}
function terrain(){
 const id=S.rule||['','keep','crypt','abyss','roof'][S.stage];
 const tint=({keep:'#406187',crypt:'#905baa',abyss:'#ac5c57',roof:'#d0b25e',feast:'#cf9543',ice:'#73bbd7',shrink:'#d67949',seal:'#be8cff',grudge:'#e75876',night:'#7792ba'})[id]||'#7397b4';
 const layer=bake('tile-'+id,174,268,c=>{
 const R=seed(282+id.length);
 for(let j=0;j<4;j++){c.save();c.translate(j%2?173:0,j>1?267:0);c.scale(j%2?-1:1,j>1?-1:1);
 for(let d of [2,6]){pixelLine(c,d,31,d,d+10,tint);pixelLine(c,d,d+10,d+10,d,tint);pixelLine(c,d+10,d,32,d,tint)}
 for(let i=0;i<4;i++)spark(c,5+6*i,5+6*i,3-i,tint);
 if(id==='crypt'||id==='grudge'||id==='abyss'){
  for(let i=0;i<5;i++){rawOval(c,12+i*6,41-i*6,3,4,tint);rawOval(c,12+i*6,41-i*6,1,2,'#211637')}
 }
 c.restore()}
 for(let i=0;i<65;i++){
  let x=round(R()*170),y=round(R()*263);
  if(id==='ice'){pixelLine(c,x,y,x+9,y-9,tint);pixelLine(c,x,y+2,x+5,y-3,tint)}
  if(id==='feast'&&(abs(x-87)>64||abs(y-134)>112)){rawOval(c,x,y,3,1,'#ffb846');box(c,x-1,y,3,1,'#ffe6ab')}
  if(id==='abyss'||id==='grudge'){pixelLine(c,x,y,x+3,y-6,tint);pixelLine(c,x+3,y-6,x+8,y-8,tint)}
 }
 if(id==='seal'){for(let s of [-1,1])for(let j=0;j<14;j++)rawOval(c,87+(j-7)*s*6,134+(j-7)*6,3,2,tint)}
 for(let i=0;i<12;i++){const a=i*PI/6;let x=87+cos(a)*48,y=132+sin(a)*48;spark(c,x,y,i%3?1:3,tint)}
 });
 g.globalAlpha=.4;g.drawImage(layer,9,34);g.globalAlpha=1;
 if(S.stage>2||id==='feast')for(let i=0;i<12;i++)box(g,13+i*14,283-(S.tick*.23+39*i)%230,1,1,tint)
}
