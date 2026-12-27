// ----- Save file. Every field is checked on the way in: a damaged or half written save must never stop the game from opening.
const FRESH=()=>({coins:0,own:['blade','archer'],hero:'blade',floor:0,floors:{},wins:{},medals:{},heat:0,tally:{},champ:'',runs:0,day:'',opt:{num:true,vib:true}});
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},count=v=>Number.isFinite(+v)&&+v>0?min(floor(+v),1e9):0;
function readSave(){
 let q=null;try{const raw=localStorage.getItem('echo.save');if(raw)try{q=JSON.parse(raw)}catch{localStorage.setItem('echo.save.bad',raw)}}catch{}
 const f=FRESH(),s={...f,...obj(q)};
 for(const k of ['coins','floor','runs','heat'])s[k]=count(s[k]);
 for(const k of ['floors','wins','medals','tally'])s[k]=obj(s[k]);
 s.opt={...f.opt,...obj(s.opt)};
 s.own=[...new Set([...f.own,...(Array.isArray(s.own)?s.own:[])])].filter(k=>HEROES[k]);
 if(!s.own.includes(s.hero))s.hero='blade';
 if(!HEROES[s.champ])s.champ='';
 return s
}
let SAVE=readSave();
function persist(){try{localStorage.setItem('echo.save',JSON.stringify(SAVE))}catch{}}
// Another tab wrote the save: take it over, so this tab cannot undo what was bought there.
window.addEventListener('storage',e=>{if(e.key==='echo.save'){SAVE=readSave();if(mode==='home'){skin=SAVE.hero;showBest()}}});
