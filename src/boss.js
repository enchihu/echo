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
 }else if(id==='bot'){
  // Two counter-rotating brush hubs, sprung bumper and a scanning lidar.
  const asleep=phase==='rest',metal=flash?W:'#becce9',dark='#434469';
  for(const side of [-1,1]){
   const x=side*12,y=5+(asleep?2:0);
   for(let i=0;i<4;i++){
    const a=(i+(asleep?0:step/4))*PI/2,u=x+side*cos(a)*5,v=y+sin(a)*4;
    l(x-1,y-1,u-1,v-1,K,3);l(x,y,u,v,i%2?metal:H)
   }
   o(x,y,2,2,K);r(x,y,2,1,G)
  }
  q.translate(0,asleep?2:bob);
  o(0,2,14,10,K);o(0,2,13,9,dark);o(0,1,13,8,R);o(0,-1,13,9,K);o(0,-2,12,8,metal);o(-1,-3,10,6,W);
  o(0,-7,5,4,K);o(0,-8,4,3,R);r(-3,-9,7,2,D);r(asleep?0:step*2-3,-9,2,2,asleep?B:G);
  o(0,1,10,5,K);r(-8,-2,17,6,K);
  for(const j of [-1,1]){
   if(asleep)l(j*3,2,j*7,2,I);
   else{l(j*3,1,j*7,-1,warn?H:G,2);r(j*4,1,2,2,warn?W:H)}
   r(j*10-1,5,3,2,H)
  }
  for(let i=-2;i<=2;i++)r(i*2,7,1,2,!asleep&&(i+step)%3===0?W:K);
 }else if(id==='lift'){
  const open=phase==='rest'?6:warn?[1,3,5,3][step]:0,brass=flash?W:'#ec9744';
  for(const j of [-6,0,6]){r(j-1,-25,3,10,K);r(j,-25,1,10,B)}
  r(-13,-15,27,30,K);r(-11,-17,23,34,K);r(-12,-14,25,28,brass);
  r(-10,-16,21,6,D);r(-9,-15,19,4,K);
  for(let j=0;j<4;j++){r(-7+4*j,-14,3,2,phase==='rest'?B:j<=step?H:D)}
  r(-10,-9,21,23,K);r(-8,-8,17,20,open?R:B);
  for(let i=-6;i<=6;i+=3){r(i,-8,2,3,W);r(i,9,2,3,W)}
  for(const j of [-1,1]){
   let a=j<0?-9:1+open,w=9-open;
   r(a,-9,w,22,'#9c5370');r(a,-9,w-1,20,brass);r(a,-9,1,19,W);
   r(a,5,w,1,G);r(a,9,w,1,G);
   for(let m=0;m<4;m++)r(j*11,m*5-7,1,2,m===step?W:D);
   const f=j*6-3;r(f,-5,7,6,K);r(f+1,-4,5,phase==='rest'?1:3,warn?H:W);r(f+3,-4,2,2,K);
   if(warn)l(j*9,-7,j*4,-5,K,2)
  }
  r(-11,13,23,2,G);for(let j=-10;j<=8;j+=5)l(j,14,j+2,12,D)
 }else if(id==='eye'){
  const tired=phase==='rest',u=tired?0:[-2,0,2,0][step],v=tired?3:0;
  r(-7,-24,15,4,K);r(-6,-23,13,2,'#8097bf');r(-3,-21,7,12,K);r(-2,-20,3,10,'#7782a4');
  for(let j=-19;j<-10;j+=3)r(-2,j,5,1,D);
  q.translate(0,v);o(0,-2,15,12,K);o(0,-3,14,10,flash?W:'#8b93ba');o(-1,-5,12,8,'#e7e9f9');
  for(let j=-1;j<=1;j+=2){r(j*13-1,-4,3,10,K);r(j*13,-3,2,6,R)}
  o(u,1,11,11,K);o(u,1,10,10,flash?W:'#46527b');o(u,1,9,9,D);
  for(let i=0;i<8;i++){const a=TAU*i/8+step*.15;r(u-1+8*cos(a),8*sin(a),2,2,warn?H:'#8598ce')}
  o(u,1,7,7,K);o(u,1,6,tired?1:6,warn?R:'#5353be');o(u,1,4,tired?0:4,warn?H:'#719bff');
  if(!tired){o(u,1,warn?2:3,3,warn?W:K);r(u-4,-3,3,2,W);r(u+3,4,2,1,I)}
  r(8,-10,4,3,K);r(9,-10,2,2,warn||step%2?H:B)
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

// Rooftop skyline and tiled ridge. Render the static layers once.
function skyline(t){
 const sky=bake('midnight-v1',174,268,c=>{
  const b=(x,y,w,h,col)=>box(c,x,y,w,h,col);
  b(0,0,174,268,grad(c,0,100,[[0,'#111337'],[.58,'#504382'],[1,'#182048']]));
  for(let i=0;i<55;i++)b((i*53)%174,i*i%64,1,1,'#aacaff');
  rawOval(c,133,27,19,19,'#ffb487');rawOval(c,133,26,18,18,'#ffebbe');
  for(let j=0;j<3;j++)b(105+j*7,24+j*7,31,2,'#ffc194');
  for(let i=0;i<19;i++){
   const x=i*10-4,y=41+i*i%21;b(x,y,9,50,'#131738');b(x+1,y-3,6,4,'#20204c');
   if(i%3===1)b(x+5,y-13,1,14,'#0e1637');
   for(let h=0;h<6;h++)if((h+i)%3)b(x+2+(i+h)%2*4,y+3+h*5,2,2,i%2?'#ab6793':'#6783bb')
  }
  for(let i=0;i<27;i++){
   const y=66+i*8;b(0,y,174,8,i%2?'#16244a':'#142042');b(0,y,174,1,'#30426a');
   for(let j=0;j<15;j++){const x=j*13+i%2*6;b(x,y+1,2,7,'#0b1736');b(x+2,y+1,1,7,'#253760')}
  }
  for(const x of [4,32,141,169]){b(x-2,57,5,18,'#100f2a');b(x-3,57,7,2,'#9976ad');b(x-1,60,3,5,'#ffc373')}
  b(0,66,174,4,'#13152e');b(0,66,174,1,'#ca80ac');
  for(let r of [39,42,56])ring(c,87,135,r,'#3e4573');
  for(let j=0;j<8;j++)spark(c,87+49*cos(j*PI/4),135+49*sin(j*PI/4),3,'#8274a2')
 });g.drawImage(sky,9,34);
 for(let j=0;j<15;j++){let x=11+(j*51+t*17)%168,y=39+(j*23+t*12)%250;box(g,x,y,3,1,'#fca6c581')}
}
function coronation(u){
 const v=clamp(u*3,0,1),y=176-round(14*v);
 g.save();g.globalAlpha=.82*v;box(g,9,34,174,268,'#08102a');g.globalAlpha=v;
 for(let i=0;i<52;i++){
  const a=i*2.4,h=(u*156+i*19)%127;box(g,96+cos(a)*h,y+sin(a)*h*.85,2,3,['#f58ac2','#ffe08f','#74ffef','#fffbe4'][i%4])
 }
 for(let d of [-1,1]){
  for(let j=0;j<13;j++){let a=j*.16-1.37,x=96+cos(a)*d*56,Y=y+sin(a)*56;pixelLine(g,x,Y,x+d*(6+j%2*4),Y-7,'#eca24a',3);pixelLine(g,x,Y,x+d*6,Y-7,'#ffed9f')}
  hero(g,96+d*29,y+18,1,true,u*4,d>0,true)
 }
 oval(g,96,y+21,27,4,'#886030');oval(g,96,y+20,25,3,'#fff7b4');
 hero(g,96,y+18,2,false,u*3,false,false);rawStamp(g,crown,crownMap,83,y-49+round(3*sin(u*8)),3);
 spark(g,95,y-55,4,'#fff9b4');g.restore()
}
