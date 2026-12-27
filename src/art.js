// Pixel puppets. Local origin is the ground between the feet. Body, cloth and equipment
// take separate animation poses. Mask palettes also drive shadows in the roster.
const pastMap={k:'#201343',w:'#ffe4ef',b:'#fa9dcd',d:'#b64ca1',o:'#ffe9a4',y:'#fffdeb',r:'#f780bc'};
function hero(c,x,y,s,echo,t,flip=false,run=false,blade=false){
 const royal=echo==='king',id=royal?'blade':skin;
 const pal=typeof echo==='object'?echo:echo==='foe'?foeMap:royal?kingMap:echo?ghostMap:HEROES[id].map;
 const atk=c===g&&!echo&&S?.p?.swing>S.tick,hurt=c===g&&!echo&&S?.inv>67;
 let pose=run?1+floor(t*9)%4:0,bob=run?(pose%2):floor((1+sin(t*3))*.57),wind=floor(t*6)%5;
 const shape=bake(['unit',id,idOf(pal),pose,bob,wind,!!atk,!!hurt,blade,royal].join('_'),44,38,h=>{
  h.translate(22,34);let {k,w,b,d,o,y:Y,r}=pal;
  const R=(x,y,a,l,q)=>box(h,x,y,a,l,q),L=(x,y,X,Z,q,n=1)=>pixelLine(h,x,y,X,Z,q,n),O=(x,y,a,b,q)=>rawOval(h,x,y,a,b,q);
  const disk=(x,y,a,b,q,hl)=>{O(x,y,a+1,b+1,k);O(x,y,a,b,q);if(hl){R(x-a+1,y-1,1,2,hl);R(x-a+2,y-2,2,1,hl)}};
  const stick=(x,y,X,Z,q)=>{L(x-1,y-1,X-1,Z-1,k,3);L(x,y,X,Z,q)};
  const broad=id==='coach'||id==='soul',wide=broad?6:4,lev=pose===2?2:pose===4?-2:0;
  for(let j of [-1,1]){let f=j*(3+lev)-2;R(f,-4,4,4,k);R(f+1,-4,2,3,d);R(f+2,-2,2,1,b)}
  h.translate(hurt?-1:0,-bob);
  if(['blade','archer','storm','night','drill','sub','rebel'].includes(id)){
   for(let u=0;u<(blade?16:9);u++){let j=-6-round(sin(wind*1.257-u*.47)*1.4+u*.18);
   R(-4-u,j,1,3,r);R(-4-u,j,1,1+ +(u<6),o)}
  }
  if(id==='night'||id==='cat'){L(-4,-3,-9,-2,d,2);L(-10,-2,-11,-6,b,2);R(-11,-7,2,2,o)}
  if(royal)for(let side of [-1,1])for(let j=0;j<6;j++){
   R(side*(6+j)-(side<0?1:0),-13-j,2,11-j,d);R(side*(6+j),-13-j,1,4,r)}
  // Cloak, belt and glove.
  for(let v=0;v<6;v++){
   let m=wide+(id==='plague'||id==='guide'?floor(v/2):0);
   R(-m-1,v-9,m*2+3,1,k);R(-m,v-9,2*m+1,1,d);R(-m+1,v-9,m,1,b)
  }
  R(-wide,-4,wide*2+1,1,k);R(0,-5,2,2,Y);R(-wide-2,-7,3,4,k);R(-wide-1,-6,2,2,w);
  if(['debt','sub','guide','clock'].includes(id)){R(-2,-8,5,4,w);R(0,-8,2,4,r);R(0,-7,1,2,o)}
  if(id==='coach'){disk(-7,-6,2,2,b,w);disk(7,-6,2,2,b,w)}
  // Helm, open visor and eyes.
  const peak=['plague','night','blade','soul','archer'].includes(id);
  let radii=broad?[4,6,7,8,8,8,8,8,7,6]:peak?[2,4,5,6,6,7,7,7,6,5]:[3,5,6,7,7,7,7,7,6,5];
  for(let j=0;j<10;j++){
   let m=radii[j],u=peak&&j<4?j-3:0;
   R(u-m,-18+j,2*m+1,1,k);if(j){R(u-m+1,-18+j,2*m-1,1,b);R(u-m+2,-18+j,max(1,2*m-3-floor(j*.54)),1,w)}
  }
  R(-3,-13,10,5,k);R(-2,-14,8,1,k);R(-4,-12,1,3,d);R(-4,-13,2,1,d);
  if(hurt){L(0,-12,1,-11,Y);L(4,-11,5,-12,Y)}
  else{R(0,-12,1,2,Y);R(5,-12,1,2,Y);if(broad)R(1,-11,1,1,Y)}
  if(!['debt','sub'].includes(id)){R(-5,-9,11,2,r);R(-4,-9,9,1,o);R(-3,-9,3,1,Y)}
  if(id==='soul'){
   for(let i of [-1,1]){stick(i*5,-15,i*9,-20,o);R(i*9,-22,1,3,w)}
   R(-4,-10,11,5,k);R(-3,-8,9,2,r);for(let j of [-3,0,3,5])R(j,-10,1,2,w);R(2,-7,3,2,o)
  }
  if(id==='archer'){
   for(let j=0;j<6;j++)R(-11+j,-15-j,18-2*j,1,j===0?k:j===1?d:b);
   L(-3,-18,-10,-23,Y,2);L(-7,-21,-10,-21,o);R(3,-16,2,2,Y);
   for(let j=-6;j<=6;j++){let a=8+round((36-j*j)*.09);R(a-1,-7+j,3,1,k);R(a,-7+j,1,1,o)}
   R(8,-13,1,13,b);R(6,-7,8,1,Y)
  }
  if(id==='plague'){
   for(let j=0;j<11;j++){let m=floor(j*.69);R(-m-4+min(j,4),-25+j,2*m+2,1,k);R(-m-3+min(j,4),-25+j,2*m+1,1,d);R(-m-3+min(j,4),-25+j,2,1,b)}
   R(-11,-16,22,3,k);R(-10,-16,20,2,d);R(-6,-18,13,2,o);R(2,-18,2,2,Y);
   R(1,-12,3,3,w);L(6,-10,9,-9,b,2);disk(8,-4,2,2,o,Y);R(7,-9,3,3,b);R(7,-10,3,1,Y)
  }
  if(id==='storm'){
   for(let j=-3;j<=3;j++){let px=j*2;let a=abs(j)%2;
    L(px,-16,px+j,-22+2*a,r,2);L(px,-17,px+j,-23+2*a,w);R(px,-18,1,2,Y)}
   R(-6,-16,13,2,r);R(-2,-16,3,2,Y);
   L(10,-12,7,-7,Y,2);L(10,-7,7,-3,w,2)
  }
  if(id==='clock'){R(-7,-24,12,9,k);R(-6,-23,10,7,d);R(-5,-23,2,5,b);R(-6,-18,10,2,o);R(-9,-16,18,2,k);R(-8,-16,16,1,d);disk(5,-12,2,2,Y,w);R(5,-12,1,1,k);disk(8,-5,3,3,o,Y);O(8,-5,2,2,w);L(8,-7,8,-5,d);R(8,-5,2,1,d)}
  if(id==='night'){for(let j of [-1,1])for(let i=0;i<6;i++){R(j*6-(j>0?i:0),-21+i,i+2,1,k);R(j*6-(j>0?floor(i/2):0),-20+i,1+floor(i/2),1,i<3?o:d)}L(-2,-10,5,-9,d);stick(6,-4,10,-10,Y)}
  if(id==='rebel'){for(let j=0;j<6;j++){let u=j*2-8;L(u,-16,u-3,-20-j%3*2,r,3);L(u,-17,u-2,-21-j%3*2,o)}
   R(-4,-13,12,3,k);L(-2,-12,1,-12,o);L(4,-12,6,-12,o);R(-1,-12,1,1,w);stick(6,-5,11,-13,o);R(8,-13,4,3,Y)}
  if(id==='coach'){
   R(-7,-16,15,2,o);R(1,-16,4,2,Y);
   for(let j of [-1,1]){L(7*j,-7,9*j,-20,b,2);R(9*j,-21,2,3,w)}
   R(-12,-22,25,3,k);R(-12,-21,25,1,w);for(let z of [-12,-10,9,11]){R(z,-24,2,7,k);R(z,-23,1,5,d);R(z,-23,1,2,b)}
  }
  if(id==='guide'){
   R(-9,-15,17,2,d);R(-8,-15,16,1,Y);R(-5,-18,10,2,o);
   stick(8,-2,8,-24,b);for(let j=0;j<8;j++)R(j+1,-24+round(sin(j*.55+wind)),1,5,j<4?r:o);R(4,-22,2,2,w);R(8,-25,2,2,Y)
  }
  if(id==='debt'){R(-5,-20,7,5,w);for(let j=0;j<3;j++)R(-4,-19+j*2,4,1,b);R(4,-3,9,1,d);R(4,-8,9,5,o);R(4,-7,9,1,k);R(5,-5,3,1,Y);R(-2,-13,4,4,d);R(-1,-12,2,2,w);R(4,-13,4,4,d);R(5,-12,2,2,w)}
  if(id==='rider'){
   R(-12,-14,8,12,k);R(-11,-13,6,10,r);R(-11,-13,6,3,o);R(-10,-9,4,3,w);R(-10,-8,4,1,o);
   R(-6,-17,13,3,b);R(-5,-16,14,2,o);R(0,-18,2,3,w);R(-3,-13,10,1,d);R(-1,-12,3,1,w);R(6,-5,6,1,w);R(10,-7,2,5,k)
  }
  if(id==='claw'){
   stick(-3,-17,-3,-24,d);R(-6,-24,7,3,o);R(-4,-24,3,1,w);
   for(let j of [-1,1]){L(-3+j*3,-22,-3+j*6,-19,Y,2);L(-3+j*6,-19,-3+j*4,-17,b)}
   disk(8,-5,3,3,b,w);R(8,-7,1,3,o);R(7,-6,3,1,o)
  }
  if(id==='cat'){disk(-2,-19,5,3,o,w);for(let j of [-6,2]){R(j,-24,2,4,o);R(j+1,-22,1,1,Y);R(j/2-1,-19,1,1,k)}
   R(-3,-18,3,1,w);R(-8,-16,2,4,o);R(3,-16,2,2,o);R(-7,-13,2,1,w);R(-5,-11,2,1,r);disk(7,-5,2,2,Y,o)}
  if(id==='drill'){R(-7,-17,14,3,r);R(-6,-18,11,2,o);R(1,-15,10,2,d);R(1,-15,9,1,w);R(1,-17,3,2,w);R(3,-10,6,2,Y);disk(4,-9,1,1,b,w);L(9,-10,12,-12,Y);R(10,-8,3,1,Y)}
  if(id==='shy'){for(let j of [-7,-3,2,6])disk(j,-20-(abs(j)<5?2:0),3,2,d,b);
   for(let j of [-9,0,9])R(j,-17+((j+wind+10)%4),1,2,Y);R(-6,-10,13,4,d);R(-4,-9,9,1,b);R(-5,-8,2,3,w);R(5,-8,2,3,w)}
  if(id==='sub'){L(0,-17,3,-23,o,2);L(3,-23,7,-24,Y);L(1,-19,-4,-21,b,2);R(-6,-16,12,2,d);R(-3,-16,2,3,b);R(6,-7,6,5,d);R(7,-6,4,3,o);R(-4,-8,1,5,o);R(-3,-6,2,2,Y)}
  // Silhouettes are built entirely from palette slots, including the locked and echo poses.
  if(id==='idol'){
   for(const j of [-1,1]){
    const a=j*9,u=a+j*(2+bob)-lev;
    disk(a,-18,3,4,r,o);L(a-2,-18,u-2,-11,k,5);L(a-1,-18,u-1,-11,b,3);
    L(u,-10,u+j*2,-8-bob,o,2);R(a-2,-20,4,2,Y);R(a-1,-21,2,4,w)
   }
   R(-5,-20,11,2,o);R(-3,-21,6,1,b);R(-3,-8,7,2,o);R(0,-7,2,2,Y);
   const u=hurt?9:13+lev,v=-16-bob;
   stick(6,-5,u,v+4,Y);R(u-3,v-5,7,10,k);R(u-2,v-4,5,8,w);R(u-1,v-3,3,5,o);
   R(u-1,v-2,1,1,Y);R(u+1,v-2,1,1,Y);R(u,v-1,1,1,w);R(u,v+2,1,1,k);
   if(wind===2){R(u+2,v-7,1,5,Y);R(u,v-5,5,1,Y)}
  }
  if(id==='mover'){
   R(-12,-16,7,14,k);R(-11,-15,5,12,r);R(-10,-15,2,11,o);R(-11,-11,5,2,Y);
   R(-8,-19,17,5,k);R(-7,-18,15,3,o);R(-6,-18,12,1,Y);R(-1,-17,4,1,w);
   L(-7,-17,-12,-21+bob,k,3);L(-7,-16,-11,-20+bob,o,2);
   for(const j of [-1,1]){R(j*4-1,-9,3,6,k);R(j*4,-9,2,5,o);R(j*4,-6,2,1,Y)}
   disk(8,-6+lev,3,3,r,o);R(7,-7+lev,3,2,Y);R(8,-7+lev,1,1,k)
  }
  if(id==='ball'){
   for(let j=-6;j<6;j+=3){L(j-1,-19,j+1,-24+abs(j)%3,k,3);L(j,-19,j+1,-23+abs(j)%3,r,2)}
   R(-8,-19,17,4,k);R(-7,-18,15,2,o);R(-6,-18,12,1,w);
   for(const a of [-1,1])L(-7,-18,-12,-18+a*3+lev,o,2);
   R(-4,-9,9,6,b);R(-3,-9,7,6,d);R(-1,-8,4,1,w);L(2,-7,0,-4,w);
   L(2,-10,7,-7,Y);L(5,-5,7,-7,Y);R(7,-9,6,4,k);R(8,-8,4,2,Y);R(9,-8,1,1,r);
   if(pose===2||atk)for(let j=-1;j<2;j++)L(14,-7+j,16,-7+2*j,Y)
  }
  if(id==='slack'){
   const a=-10+lev,v=-20+bob;
   L(0,-23,a,v,k,5);L(0,-22,a,v,o,3);disk(a,v+2,2,2,w,Y);
   for(let j=0;j<8;j++){R(-8+j,-18-j,16-2*j,1,k);R(-7+j,-18-j,14-2*j,1,j%3?o:b)}
   R(-7,-19,15,3,w);R(-6,-18,13,1,Y);R(-5,-15,13,5,k);R(-4,-14,11,3,r);
   for(const j of [-2,3]){R(j,-13,3,1,w);R(j+1,-12,1,1,b)}
   R(0,-9,2,6,o);R(0,-9,2,1,Y);R(6,-8,7,7,k);R(12,-7,3,4,k);R(13,-6,1,2,b);
   R(7,-7,5,5,w);R(7,-7,5,1,r);R(8,-5,3,1,o);R(9,-6,1,3,o);
   for(let j=0;j<3;j++)R(8+(wind+j)%3,-9-j*2,1,2,b)
  }
  if(id==='gacha'){disk(0,-19,5,5,o,w);for(let j=0;j<4;j++)R(-4+j,-18+j,9-2*j,1,Y);R(-5,-19,11,2,k);R(-2,-19,4,2,w);spark(h,8,-16,2,Y);disk(7,-5,3,3,r,Y);R(4,-5,7,1,k)}
  if(id==='blade'||royal){
   const n=blade?15:10;
   stick(5,-3,n,-n+4,w);L(7,-4,n,-n+3,b);L(7,-5,n,-n+3,w);
   L(5,-6,9,-2,o,2);R(6,-4,2,2,Y)
  }
  if(hurt&&['mover','ball','idol','slack'].includes(id)){
   R(-3,-13,10,4,k);
   for(const j of [-1,1])for(const v of [-1,1])L(1+4*j,-12+v,1+2*j,-12,Y)
  }
  R(5,-6,3,2,b);R(5,-6,2,1,w);
  if(atk){R(7,-6,4,2,o);spark(h,11,-6,2,Y)}
 });
 c.save();c.imageSmoothingEnabled=false;c.translate(round(x),round(y));c.scale(flip?-s:s,s);
 if(lit)c.drawImage(rimmed(shape),-24,-36);else c.drawImage(shape,-22,-34);c.restore()
}
