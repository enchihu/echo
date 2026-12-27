// Runs the real game code without a browser: node test/node.js "<async js using __e, runBot, sim, bossTest>"
// Drawing, sound and DOM calls go to a stand-in that does nothing. LAMPS starts on; set __e.LAMPS=false for the public stage 2.
const fs=require('fs'),path=require('path'),dir=__dirname,store=new Map();
const stub=()=>{const own=new Map(),f=function(){};const p=new Proxy(f,{
 get(_,k){if(k===Symbol.toPrimitive)return h=>h==='string'?'':0;if(k===Symbol.iterator)return function*(){};if(own.has(k))return own.get(k);
  if(k==='length')return 0;if(k==='then')return undefined;if(k==='forEach')return ()=>{};if(k==='width')return 192;if(k==='height')return 352;if(k==='textContent'||k==='className'||k==='value')return '';if(k==='hidden')return false;
  if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:192,height:352,right:192,bottom:352});if(k==='querySelectorAll')return ()=>[];if(k==='getImageData')return (x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)});
  if(k==='closest')return ()=>null;const v=stub();own.set(k,v);return v},
 set(_,k,v){own.set(k,v);return true},has:()=>true,apply:()=>stub(),construct:()=>stub()});return p};
const ids={},el=id=>ids[id]??=stub(),win=globalThis;
const define=(k,v)=>Object.defineProperty(win,k,{value:v,writable:true,configurable:true});
define('window',win);define('document',new Proxy({},{get:(_,k)=>k==='getElementById'?el:k==='createElement'?()=>stub():k==='querySelectorAll'?()=>[]:k==='hidden'?false:k==='visibilityState'?'visible':(ids['$'+String(k)]??=stub())}));
// The first two runs of a new player are gentler; measurements must not include that. GUIDE=1 keeps it.
if(!process.env.GUIDE){store.set('echo.guide','2');store.set('echo.stick','1')}
define('localStorage',{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k),clear:()=>store.clear()});
define('location',{hash:process.env.HASH||'',search:process.env.FLAT?'?flat':'',href:'http://localhost/',origin:'http://localhost',protocol:'http:'});
define('history',{replaceState:(a,b,u)=>{const i=String(u).indexOf('#');location.hash=i<0?'':String(u).slice(i)}});
define('navigator',{});define('matchMedia',()=>({matches:false,addEventListener(){}}));define('addEventListener',()=>{});define('requestAnimationFrame',()=>0);define('innerWidth',375);define('innerHeight',812);define('devicePixelRatio',1);define('Image',function(){return stub()});define('getComputedStyle',()=>stub());define('ResizeObserver',function(){return stub()});
define('require',require);const real=setTimeout;define('setTimeout',(f,ms,...a)=>real(f,Math.min(ms||0,0),...a));
const s=fs.readFileSync(path.join(dir,'test.html'),'utf8'),a=s.lastIndexOf('<script');
(0,eval)(s.slice(s.indexOf('>',a)+1,s.lastIndexOf('</script>')));
for(const f of ['bot.js','sim.js','bosses.js','routes.js','checks.js','places.js'])(0,eval)(fs.readFileSync(path.join(dir,f),'utf8'));
const code=process.argv[2];if(code)(async()=>{const r=await (0,eval)('(async()=>{'+code+'\n})()');if(r===undefined)process.exit(0);process.stdout.write((typeof r==='string'?r:JSON.stringify(r,null,1))+'\n',()=>process.exit(0))})().catch(e=>{console.error(e);process.exit(1)});
