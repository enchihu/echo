// ----- One thumb, two joysticks. 自由 appears wherever the thumb lands and its base trails along; 固定 always sits in one spot.
// The thumb is tracked for the whole page, so one that lands during a flash or a fading card still counts once the run goes on.
const STICK={x:96,y:262},REACH=12;
let fixedStick=false,finger=null;try{fixedStick=localStorage.getItem('echo.ctrl')==='fixed'}catch{}
function pointer(e){const r=$('arena').getBoundingClientRect();return {x:(e.clientX-r.left)*192/r.width,y:(e.clientY-r.top)*352/r.height}}
function takeStick(){if(!input&&finger&&(mode==='run'||fx&&fx.kind==='clear'))input={id:finger.id,x:finger.x,y:finger.y,...(fixedStick?{ox:STICK.x,oy:STICK.y}:{ox:finger.x,oy:finger.y})}}
window.addEventListener('pointerdown',e=>{
 // A second finger or a palm never takes over from the thumb that is already steering.
 if(e.button!==0||finger||mode==='home'||mode==='pause'||!busy&&e.target.closest('button,input,.sheet,#paper'))return;
 finger={id:e.pointerId,...pointer(e)};try{$('root').setPointerCapture(e.pointerId)}catch{}takeStick();if(input)e.preventDefault()
});
window.addEventListener('pointermove',e=>{
 if(!finger||finger.id!==e.pointerId)return;
 const p=pointer(e);finger.x=p.x;finger.y=p.y;if(!input||input.id!==e.pointerId)return;
 input.x=p.x;input.y=p.y;if(fixedStick)return;
 const dx=p.x-input.ox,dy=p.y-input.oy,m=hypot(dx,dy);if(m>15){input.ox=p.x-dx/m*15;input.oy=p.y-dy/m*15}
});
const liftThumb=e=>{if(finger&&finger.id===e.pointerId){finger=null;input=null;return true}};
window.addEventListener('pointerup',liftThumb);
// The phone took the touch away (home swipe, call, notification): stop the clock instead of leaving the hero standing there.
window.addEventListener('pointercancel',e=>{if(liftThumb(e))pause()});
// Keep Safari's back swipe away from the left and right edge while playing.
$('play').addEventListener('touchstart',e=>{const x=e.touches[0].clientX;if((x<24||x>innerWidth-24)&&!e.target.closest('button'))e.preventDefault()},{passive:false});
function drawStick(){
 const on=input&&mode==='run',x=on?input.ox:STICK.x,y=on?input.oy:STICK.y;if(!on&&!fixedStick)return;
 const dx=on?input.x-x:0,dy=on?input.y-y:0,m=hypot(dx,dy),k=m>14?14/m:1;
 g.globalAlpha=on?.45:.22;ring(g,x,y,14,'#c2f5ff');if(fixedStick)ring(g,x,y,15,'#0b1130');oval(g,x+dx*k,y+dy*k,5,5,'#cdfff7');g.globalAlpha=1
}
