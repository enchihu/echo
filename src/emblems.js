// Draw at native resolution, then double the ink to match other inventory sprites.
function emblem(i,col){
 const c=cache(24,24);c.scale(2,2);
 const w='#fffae2',g='#ffce58',p=col,b='#3d4d87',a='#578cff',s='#f47c54',d='#101733',t='#42d7bd';
 const R=(x,y,u,v,h)=>box(c,x,y,u,v,h),L=(x,y,X,Y,h,n)=>pixelLine(c,x,y,X,Y,h,n),O=(x,y,u,v,h)=>rawOval(c,x,y,u,v,h);
 const cross=(x,y,v)=>spark(c,x,y,2,v),coin=(x,y)=>{O(x,y,2,2,g);R(x,y-1,1,3,w)};
 const ghost=(x,y,q)=>{R(x-2,y,5,4,q);R(x-1,y-1,3,1,q);R(x-2,y+4,1,1,q);R(x+2,y+4,1,1,q);R(x-1,y+1,1,2,d);R(x+1,y+1,1,2,d)};
 const gift=()=>{R(2,6,8,5,s);R(1,4,10,2,p);R(5,4,2,7,g);for(let j of [3,8]){O(j,2,1,1,g);R(j,2,1,1,d)}};
 const heart=()=>{for(let j=0;j<5;j++)R(1+j,5+j,10-j*2,1,p);for(let x of [3,8])O(x,4,2,2,p);R(2,3,2,1,w)};
 const paw=()=>{for(let j of [1,4,7,10])O(j,j===1||j===10?4:2,1,1,p);O(6,7,3,2,p);O(3,9,1,1,p);O(8,9,1,1,p);R(5,6,2,1,w)};
 switch(i){
 case 9:for(let j of [2,9]){R(j-1,1,2,9,p);R(j,2,1,2,w);R(j+1,3,1,5,s);R(j-2,3,1,5,s)}R(3,5,5,2,b);R(3,5,5,1,w);break;
 case 10:R(2,1,1,10,g);R(3,2,6,5,p);R(8,3,3,3,t);R(6,3,1,3,w);R(5,4,3,1,w);O(2,1,1,1,w);break;
 case 11:R(1,2,10,7,p);R(1,3,10,2,d);R(2,6,3,2,g);coin(8,8);break;
 case 12:R(3,2,5,4,w);R(4,3,3,2,d);R(1,4,9,6,t);R(1,4,9,2,p);L(5,6,7,7,w);L(7,7,5,8,w);R(3,7,3,1,w);R(9,9,3,1,p);break;
 case 13:R(5,0,2,3,b);O(6,3,2,1,g);for(let x of [-1,1]){L(5+x,3,5+4*x,6,p,2);L(5+4*x,6,5+2*x,9,w)}coin(5,9);break;
 case 14:paw();break;
 case 15:O(4,7,3,3,p);O(4,7,1,1,b);R(5,4,6,2,w);R(5,5,5,2,p);R(3,1,1,2,g);L(6,2,7,1,g);R(0,3,2,1,g);break;
 case 16:O(6,6,5,5,p);O(6,6,4,4,b);ghost(6,5,w);R(3,3,3,1,w);break;
 case 17:for(let j of [0,1]){c.save();if(j){c.translate(12,12);c.rotate(PI)}R(1,3,9,2,j?t:p);L(7,1,10,4,w);L(7,6,10,3,w);c.restore()}break;
 case 18:O(5,6,5,5,s);for(let j=0;j<4;j++)R(1+j,7+j,9-2*j,1,g);R(1,5,10,2,d);R(4,5,3,2,w);R(3,3,2,1,w);cross(9,2,w);break;
 case 25:for(let j=0;j<24;j++){const u=j*TAU/24;R(5+round(5*cos(u)),6+round(4*sin(u)),2,1,j<18?p:w)}R(3,4,6,3,'#ff63b7');R(4,3,1,1,w);R(7,3,1,1,w);R(4,7,4,1,p);R(5,8,2,1,p);cross(9,2,g);break;
 case 26:R(3,0,8,11,b);R(3,0,7,10,w);R(4,1,6,3,p);R(3,4,7,1,b);R(4,5,6,5,p);R(8,2,1,2,d);R(8,5,1,3,d);R(4,10,1,2,d);R(9,10,1,2,d);L(0,9,4,6,g,2);break;
 case 27:L(0,3,6,6,g,2);L(0,6,5,8,s,2);L(1,10,4,9,g);O(7,6,4,5,d);O(7,6,4,4,w);O(7,6,1,1,d);for(let j=0;j<5;j++)R(7+round(3.5*sin(j*1.257)),6+round(3.5*cos(j*1.257)),2,2,d);break;
 case 28:O(5,8,4,3,p);R(1,7,7,2,w);R(2,7,2,1,d);L(8,8,11,6,a,2);L(8,8,11,10,a);R(4,0,5,1,g);L(8,0,4,4,g);R(4,4,5,1,g);break;
 case 60:for(let j of [0,4]){L(2+j,2,5+j,5,j?w:t,2);L(2+j,9,5+j,6,j?w:t,2)}break;
 case 61:for(let j=0;j<5;j++){R(2+j,2+j,8-2*j,1,t);R(2+j,9-j,8-2*j,1,p)}R(1,1,10,1,g);R(1,10,10,1,g);R(5,4,2,4,w);break;
 case 62:for(let [x,y] of [[1,8],[4,8],[4,5],[4,2],[7,2]])R(x,y,2,2,p);ghost(9,6,w);break;
 case 63:O(5,7,4,4,b);O(5,6,3,3,p);R(4,5,2,2,w);L(6,3,8,1,s);cross(9,2,g);break;
 case 64:ghost(3,6,t);ghost(9,6,p);for(let x of [2,5,8])L(x,1,x+1,4,g,2);R(2,4,8,1,w);break;
 case 65:O(5,8,5,2,b);R(2,6,7,3,p);R(4,7,3,1,d);R(8,1,3,1,w);R(9,2,1,1,w);R(8,3,3,1,w);break;
 case 66:ghost(3,3,t);ghost(9,3,t);ghost(6,6,w);break;
 case 67:R(4,4,5,5,p);R(3,8,7,2,b);R(2,10,9,1,p);O(6,4,3,2,g);R(6,3,6,2,w);R(6,4,6,1,s);break;
 case 40:for(let j=0;j<3;j++){R(1+j,5-j,1,1+j*2,p);R(10-j,5-j,1,1+j*2,p)}R(4,5,4,1,w);break;
 case 41:L(1,8,4,3,w,2);L(4,3,8,8,p,2);R(0,10,12,1,b);O(9,8,2,2,p);break;
 case 42:R(4,1,4,6,p);R(4,6,6,3,w);R(3,8,8,2,p);R(2,11,9,1,g);break;
 case 43:for(let j=0;j<3;j++)L(1+j,8-j*3,7+j,8-j*3,p);L(6,10,10,3,w,2);break;
 case 44:heart();L(6,2,4,5,d);L(4,5,6,6,d);L(6,6,4,9,d);break;
 case 45:gift();break;
 case 46:R(1,2,10,9,w);R(1,2,10,3,s);for(let j of [3,8])R(j,1,1,3,g);L(3,7,5,9,t);L(5,9,9,5,t);break;
 case 47:O(6,6,5,5,p);O(6,6,3,3,d);R(0,1,2,5,w);R(0,5,5,1,w);R(6,3,1,4,g);R(6,6,3,1,g);break;
 case 48:R(1,2,10,9,p);R(2,3,8,7,b);R(4,4,4,1,w);R(7,5,1,2,w);R(5,6,2,1,w);R(5,8,1,1,w);break;
 case 49:heart();for(let x of [1,4,8])L(x,5,x+2,0,g);R(5,5,2,3,w);break;
 case 50:for(let j=0;j<6;j++)R(4+j,5-floor(j*.6),1,2+floor(j*.6)*2,p);R(1,4,4,4,w);R(3,8,2,3,g);R(9,1,1,10,w);break;
 case 51:ghost(3,5,p);ghost(8,4,w);O(5,2,1,1,s);break;
 case 52:coin(3,8);coin(8,7);coin(5,4);cross(9,2,w);break;
 case 81:R(2,1,8,10,w);R(3,2,6,2,s);R(3,5,5,1,b);R(3,7,4,1,b);O(8,9,2,2,s);break;
 case 82:ghost(4,3,'#aa66ee');ghost(8,6,p);cross(8,2,g);break;
 case 83:for(let x of [1,9])R(x,3,2,6,p);R(2,2,8,8,g);R(4,3,1,6,s);R(6,4,3,3,w);break;
 case 84:O(6,7,5,3,p);O(4,6,1,1,d);O(8,6,1,1,d);R(4,2,5,2,g);R(6,1,1,1,w);break;
 case 85:R(1,4,10,7,b);R(2,5,8,5,t);R(3,5,6,4,d);R(1,3,10,2,w);R(4,2,4,1,p);for(let i=0;i<3;i++)R(3+2*i,8-i%2,2,i%2+1,g);cross(2,2,g);break;
 case 86:R(1,0,10,12,b);R(2,1,8,10,p);R(5,1,2,10,d);for(let j=0;j<7;j++)R(5-floor(j/2),2+j,2+2*floor(j/2),1,g);R(5,4,2,2,d);R(5,7,2,1,d);break;
 case 87:for(const x of [0,9])for(const y of [1,10]){R(x,y,3,1,w);R(x?11:0,y===1?1:8,1,3,w)}O(6,6,4,4,b);O(6,6,3,3,t);O(6,6,2,2,d);R(5,4,2,2,w);R(9,2,2,2,s);break;
 }
 c.canvas.setAttribute('aria-label',isSkill(i)?TXT.skill[i]:i<60?TXT.mod[i-40][0]:i<80?TXT.style[SK[i-60]][0]:TXT.loot[BK[i-81]][0]);
 return c.canvas
}
// Two things in one diamond; k is the key of the fusion.
function duoIcon(k){
 const [i,j]=k.split('-').map(Number),c=cache(32,32),a=itemCol(i),b=itemCol(j);c.imageSmoothingEnabled=false;
 for(let x=0;x<15;x++){const h=15-abs(x);for(let u of [-1,1]){
 box(c,15+x*u,15-h,1,2,u===-1?a:b);box(c,15+x*u,15+h,1,2,u===1?a:b)}}
 c.drawImage(itemArt(i),0,2,20,20);c.drawImage(itemArt(j),13,12,19,19);
 spark(c,16,16,3,'#fffec5');
 const q=document.createElement('span');q.className='duo';q.append(c.canvas);return q
}
