// ----- Monsters come in squads from one side, so where you walk matters more than how hard they hit.
// [second, shape, how many] for floors 1 to 3. A ring on the ground shows each one a second early.
const SQUADS=[
 [[7,'row',6],[13,'bats',4],[19,'pincer',8],[25,'guard',5],[31,'row',7],[37,'pincer',10]],
 [[5,'row',7],[10,'ring',9],[16,'bats',6],[22,'pincer',10],[28,'guard',7],[33,'row',8],[38,'ring',11]],
 [[4,'flood',12],[9,'ring',12],[14,'pincer',12],[19,'guard',8],[24,'bats',9],[29,'row',9],[34,'flood',18],[39,'ring',14]]];
const TRICKLE=[112,96,84];
// The part of the room on screen, inside the walls.
const viewBox=()=>({l:max(S.b.l,S.cam.x+left),r:min(S.b.r,S.cam.x+right),t:max(S.b.t,S.cam.y+topY),b:min(S.b.b,S.cam.y+bottom)});
function squad(kind,n){
 const p=S.p,R=S.squadR,v=viewBox(),W=v.r-v.l,cx=(v.l+v.r)/2,cy=(v.t+v.b)/2,down=p.y>cy,id={left:0},
 put=(type,x,y,vx=0,vy=0,march=0)=>{id.left++;S.summons.push({type,x:clamp(x,v.l+3,v.r-3),y:clamp(y,v.t+5,v.b-4),delay:60,pack:id,vx,vy,march})};
 // First two runs: smaller squads, same shapes.
 if(S.soft)n=max(3,round(n*.65));
 if(kind==='row'){const slots=n+2,hole=1+floor(R()*(slots-3)),y=down?v.t+6:v.b-6;for(let i=0;i<slots;i++)if(i!==hole&&i!==hole+1)put('slime',v.l+(i+.5)*W/slots,y,0,down?.4:-.4,230)}
 if(kind==='pincer'){const h=n>>1;for(let i=0;i<h;i++){const y=clamp(p.y,v.t+h*9+6,v.b-h*9-6)+(i-(h-1)/2)*18;put('slime',v.l+4,y,.42,0,115);put('slime',v.r-4,y,-.42,0,115)}}
 if(kind==='ring'){const o=Math.atan2(cy-p.y,cx-p.x),open=TAU/4;for(let i=0;i<n;i++){const a=o+open/2+(TAU-open)*(i+.5)/n;put('slime',p.x+cos(a)*76,p.y+sin(a)*76,-cos(a)*.34,-sin(a)*.34,100)}}
 if(kind==='bats'){const d=p.x>cx?1:-1,x=d>0?v.l+4:v.r-4;for(let i=0;i<n;i++){const r=ceil(i/2)*(i%2?1:-1);put('bat',x-d*abs(r)*2,clamp(p.y,v.t+44,v.b-44)+r*13,d*1.35,0,118)}}
 if(kind==='guard'){const x=p.x>cx?v.l+30:v.r-30,y=down?v.t+30:v.b-30;put('brute',x,y);for(let i=1;i<n;i++){const a=TAU*i/(n-1);put(S.stage>1&&i%3===0?'bat':'slime',x+cos(a)*17,y+sin(a)*17)}}
 if(kind==='flood')for(let i=0;i<n;i++){const row=floor(i/9);put('slime',v.l+9+(i%9)*18,down?v.t+6+row*11:v.b-6-row*11)}
}
function squadStep(t){
 for(const [sec,kind,n] of SQUADS[S.stage-1])if(t===sec*60)squad(kind,n);
 if(t>=S.next){wave();S.next=t+TRICKLE[S.stage-1]}
}
// One clump out of one side: the rooftop flood, overtime, and the helpers during a boss fight.
function horde(n,quick,pack){
 const v=viewBox(),a=rng(),b=rng(),w=v.r-v.l,h=v.b-v.t;let x=a<.25?v.l+12:a<.5?v.r-12:v.l+14+b*(w-28),y=a>=.75?v.t+14:a>=.5?v.b-14:v.t+16+b*(h-32);
 if(hypot(x-S.p.x,y-S.p.y)<74){x=v.l+v.r-x;y=v.t+v.b-y}
 for(let i=0;i<n&&S.enemies.length+S.summons.length<CROWD;i++){const k=rng(),X=x+(rng()-.5)*50,Y=y+(rng()-.5)*50;S.summons.push({type:k<.06?'brute':k<.34?'bat':'slime',x:clamp(X,v.l+3,v.r-3),y:clamp(Y,v.t+5,v.b-4),delay:quick?26:40,pack})}
}
