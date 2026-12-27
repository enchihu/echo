// ----- Bottom row: what the hero owns, and what is still recharging. Only waits of about three seconds or more are shown.
// A dark cover shrinks from the top while a skill recharges, the number is the seconds left, a frame means it is working right now.
// Reads the run, never changes it. S.lit only remembers when an icon became ready, for the flash.
const waiting=(left,full)=>left>0?{u:clamp(left/full,0,1),n:ceil(left/60)}:{u:0};
const cycle=(full,at)=>waiting((at-S.tick%full+full)%full,full);
function coolOf(i){
 const l=S.lv[i],t=S.tick;
 if(i===8)return S.shield?{u:0,on:true}:waiting(S.shieldTime,60*(22-3*l));
 if(i===17)return waiting(S.subAt-t,subWait());
 if(i===16)return {u:1-S.gas/180};
 if(i===18)return {u:1-S.pull/pullNeed(l),n:max(1,pullNeed(l)-S.pull),kills:true};
 if(i===7&&l>4)return waiting(S.boomAt-t,480);
 if(i===9&&l>4)return cycle(300,150);
 if(i===14&&l>4&&S.cats.length>=5)return cycle(480,240);
 return null
}
let hideArt=null;
function hideIcon(){
 if(hideArt)return hideArt;const c=cache(24,24);box(c,1,1,22,22,'#3a4f9c');box(c,3,3,18,18,'#26356f');rawStamp(c,GLYPH.moon,{w:'#fff1b0'},3,3,2);box(c,16,5,2,2,'#bfe3ff');box(c,18,14,2,2,'#bfe3ff');return hideArt=c.canvas
}
function slotList(){
 const list=[],t=S.tick;
 if(S.hero==='night'){const full=720-120*S.pas;list.push({key:'hide',cool:S.hide>0?{u:0,on:true}:waiting(full-t%full,full),art:[hideIcon()]})}
 S.lv.forEach((n,i)=>{if(n)list.push({key:i,n,cool:coolOf(i),art:[icons[i].canvas]})});
 for(const k of S.fuse){const [a,b]=k.split('-');list.push({key:k,cool:k==='6-8'?cycle(360,180):null,art:[icons[a].canvas,icons[b].canvas]})}
 return list
}
function slotRow(){
 const list=slotList(),step=min(17,floor(115/max(1,list.length))),z=min(14,step-1),lit=S.lit||={},aim=aimKind();let x=34;
 for(const q of list){
 const y=331,c=q.cool;
 if(typeof q.key==='number'){
 if(q.key===primary()||isKind(q.key,aim)&&setOf(aim)>1)box(g,x-1,329,z+2,1,q.key===primary()?'#ffd45a':KIND[aim].col);
 if(q.n>4)box(g,x-1,330,z+2,16,'#8a5a18')
 }
 if(q.art[1]){g.drawImage(q.art[0],x,y-1,z-4,z-4);g.drawImage(q.art[1],x+4,y+3,z-4,z-4)}else g.drawImage(q.art[0],x,y+(14-z)/2,z,z);
 if(c){
 if(c.u>0){
 const h=ceil(14*c.u);box(g,x,y,z,h,'#060a1ea6');if(h<14)box(g,x,y+h-1,z,1,c.kills?'#ffd45a':'#9fd8ff');lit[q.key]=0;
 if(c.n){const v=String(c.n),w=v.length*6-1,X=x+round((z-w)/2),Y=y+4;for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1]])num(g,v,X+a,Y+b,'#060a1e');num(g,v,X,Y,c.kills?'#ffd45a':'#ffffff')}
 }else{
 if(!lit[q.key])lit[q.key]=S.tick||1;const age=S.tick-lit[q.key],hot=age>=0&&age<24&&S.tick>30;
 if(hot&&!calm.matches){g.globalAlpha=.75*(1-age/24);box(g,x,y,z,14,'#ffffff');g.globalAlpha=1}
 if(c.on||hot)for(const [a,b,w,h] of [[-1,-1,z+2,1],[-1,14,z+2,1],[-1,0,1,14],[z,0,1,14]])box(g,x+a,y+b,w,h,c.on?'#9fd8ff':'#ffffff')
 }
 }
 if(q.art[1])box(g,x,348,z+1,1,['#ff6d84','#ffd45a','#7dffb0','#6cd9ff','#c98bff'][floor(S.tick/8)%5]);
 else if(q.n>4)box(g,x,347,z,2,S.tick%60<30?'#ffd45a':'#fff3b0');
 else if(q.n)for(let j=0;j<q.n;j++)box(g,x+round(j*z/4.7),347,z>12?2:1,2,skills[q.key][1]);
 x+=step
 }
}
