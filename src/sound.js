// Original score recorded as one continuous suite. Decode on first gesture only.
const scoreData='/*SCORE*/',sounds={};let bus,noise,song,cue,track,silence=false,musicErr=false;
const canHear=()=>!SAVE.opt.mute&&audio&&audio.state==='running'&&!document.hidden;
function unlock(){
 if(!audible())return;
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   bus=audio.createDynamicsCompressor();bus.threshold.value=-16;bus.ratio.value=5;bus.attack.value=.003;bus.release.value=.13;bus.connect(audio.destination);
   noise=audio.createBuffer(1,round(audio.sampleRate*.45),audio.sampleRate);
   let a=noise.getChannelData(0),r=seed(530);for(let j=0;j<a.length;j++)a[j]=r()*2-1;
   const data=Uint8Array.from(atob(scoreData),c=>c.charCodeAt(0));
   audio.decodeAudioData(data.buffer,b=>{song=b;syncScore()},()=>{musicErr=true})
  }
  if(audio.state!=='running')audio.resume().then(syncScore).catch(()=>{});
  syncScore()
 }catch{}
}
const setMusic=()=>{
 if(SAVE.opt.mute){
   SAVE.opt.mute=false;SAVE.opt.music=true;audioOn=false;
   try{localStorage.setItem('echo.sfx','off')}catch{}
 }else SAVE.opt.music=SAVE.opt.music===false;
 persist();updateSound();unlock();syncScore()
};
function syncScore(){
 if(!song||!audio)return;
 let name=SAVE.opt.mute||SAVE.opt.music===false||document.hidden?'off':mode==='home'?'home':mode==='clear'||mode==='won'||mode==='lost'?'door':S?.stage===4&&!S.over?(S.boss?.hp>0?'duel':'roof'):S?.boss&&S.boss.hp>0?'boss':S?.over?'endless':'fight';
 const now=audio.currentTime,soft=mode==='pause'||mode==='level'||mode==='fx'&&fx?.kind==='level';
 if(cue===name&&soft===silence)return;
 silence=soft;
 if(cue!==name){
   if(track){const old=track;old.a.gain.cancelScheduledValues(now);old.a.gain.setTargetAtTime(.0001,now,.08);old.s.stop(now+.55);track=null}
   cue=name;if(name==='off')return;
   const [begin,end,speed,cut,v]={roof:[60,92,1,9000,.37],duel:[60,92,1.13,11000,.43],home:[0,30,.83,1550,.36],door:[0,10,.88,2200,.39],fight:[10,40,1,7300,.36],boss:[40,60,1.06,9300,.45],endless:[15,40,1.17,7600,.43]}[name];
   const s=audio.createBufferSource(),a=audio.createGain(),filter=audio.createBiquadFilter();
   filter.type='lowpass';filter.frequency.value=cut;s.buffer=song;s.loop=true;s.playbackRate.value=speed;
   s.loopStart=begin+.01;s.loopEnd=min(song.duration-.025,end-.02);s.connect(filter);filter.connect(a);a.connect(bus);a.gain.value=.0001;
   s.start(now,s.loopStart);track={s,a,v}
 }
 if(track)track.a.gain.setTargetAtTime(soft?track.v*.22:track.v,now,.085)
}
document.addEventListener('visibilitychange',()=>{syncScore();if(document.hidden&&audio)audio.suspend().catch(()=>{});else if(audio)unlock()});
window.addEventListener('pointerdown',unlock,{once:true});
let voices=0;
function voice(f,end,d,vol,wave='sine',delay=0){
 if(voices>=32||!audioOn||!canHear())return;
 const at=audio.currentTime+delay,hiss=wave==='noise',s=hiss?audio.createBufferSource():audio.createOscillator(),a=audio.createGain();
 let hz;
 if(hiss){const fil=audio.createBiquadFilter();fil.type='bandpass';fil.Q.value=.85;s.buffer=noise;s.connect(fil);fil.connect(a);hz=fil.frequency}
 else{s.type=wave;s.connect(a);hz=s.frequency}
 hz.setValueAtTime(f,at);hz.exponentialRampToValueAtTime(end,at+d*.8);
 a.gain.setValueAtTime(.0001,at);a.gain.linearRampToValueAtTime(vol,at+.004);a.gain.exponentialRampToValueAtTime(.0001,at+d);
 a.connect(bus);voices++;s.onended=()=>voices--;s.start(at);s.stop(at+d+.01)
}
function sfx(id,k=0){
 if(!audioOn||!canHear())return;const n=audio.currentTime;
 if(n<(sounds[id]||0))return;
 sounds[id]=n+({snap:.18,loadHit:.19,kick:.11,goal:.38,nap:.48,stretch:.32,portal:.24,ignite:.22,drive:.35,land:.27,sweep:.22,photo:.24,streak:.145,dim:.2,hit:.095,crit:.14,kill:.1,orb:.09,helper:.15,shot:.082,explosion:.15,arc:.14,slash:.14,stack:.3,cat:.45}[id]||.065);
 const ping=(f,d=.18,v=.068,t=0)=>{voice(f*1.016,f,d,v,'sine',t);voice(f*2.02,f*2,d*.55,v*.25,'sine',t)};
 const air=(a,b,v=.11,d=.17)=>voice(a,b,d,v,'noise'),hit=(a=160,b=45,v=.14,d=.2)=>voice(a,b,d,v,'triangle');
 switch(id){
 // Mechanical transients sit above the score. Leave the low register for heavy objects.
 case 'snap':air(6200,1700,.14,.046);voice(2300,580,.055,.105,'noise',.052);ping(1568,.11,.033,.074);break;
 case 'loadHit':hit(198,46,.15,.18);air(980,210,.13,.085);voice(427,385,.19,.048,'sine',.012);voice(708,592,.12,.028,'triangle',.04);break;
 case 'kick':air(3000,370,.1,.064);hit(276,72,.16,.115);voice(96,58,.09,.05,'sine',.04);break;
 case 'goal':air(810,3700,.094,.32);voice(1420,1840,.14,.045,'sine');voice(1860,1580,.17,.045,'sine',.095);break;
 case 'nap':voice(560,148,.34,.067,'sine');voice(270,93,.28,.046,'triangle',.065);air(1300,280,.045,.25);break;
 case 'stretch':voice(185,750,.23,.055,'triangle');voice(230,980,.22,.037,'sine',.045);voice(730,3700,.18,.08,'noise',.06);break;
 case 'portal':air(450,4100,.095,.23);voice(280,1370,.21,.054,'sine');voice(1380,350,.21,.044,'sine',.105);break;
 case 'ignite':air(8400,2900,.13,.06);voice(1200,330,.31,.16,'noise',.025);voice(180,84,.16,.076,'triangle',.02);break;
 case 'drive':air(680,2300,.24,.225);voice(135,289,.19,.04,'sawtooth');voice(290,89,.24,.048,'sawtooth',.105);voice(2500,410,.24,.15,'noise',.12);break;
 case 'land':hit(180,34,.24,.32);air(760,120,.23,.28);voice(124,40,.18,.12,'triangle',.077);ping(925,.34,.063,.12);break;
 case 'sweep':voice(220,1020,.32,.041,'sawtooth');voice(430,2150,.28,.042,'triangle');air(560,4500,.18,.31);break;
 case 'photo':voice(1900,1780,.065,.042,'square');voice(3600,350,.14,.21,'noise',.044);voice(430,85,.11,.085,'triangle',.05);voice(2200,620,.09,.13,'noise',.134);break;
 case 'awake':air(380,7600,.13,.36);hit(176,42,.21,.53);ping(1260,.6,.084,.095);ping(2530,.4,.03,.18);break;
 case 'streak':ping(590+min(56,k)*7,.092,.022);break;
 case 'collapse':air(2700,130,.17,.4);hit(172,37,.24,.56);break;
 case 'siren':for(let i=0;i<3;i++)voice(320,640,.29,.053,'triangle',i*.51);break;
 case 'detonate':air(5500,55,.24,.44);hit(115,28,.26,.65);break;
 case 'return':air(160,6400,.19,.43);for(let i=0;i<6;i++)voice(380+i*57,1260,.49,.036,'sine',i*.067);break;
 case 'champion':hit(206,68,.14,.5);[523,659,784,1047].forEach((v,i)=>ping(v,.95,.073,i*.1));break;
 case 'clockout':ping(880,.3,.06);ping(660,.65,.062,.21);air(700,100,.052,.2);break;
 case 'life':hit(345,160,.082,.09);voice(490,1020,.2,.065,'sine',.11);break;
 case 'award':ping(1290,.28,.063);ping(1950,.45,.042,.094);break;
 case 'light':ping(610*2**(k/8),.28,.046);air(890,2200,.046,.1);break;
 case 'dim':voice(630,211,.21,.031);break;
 case 'lit':air(770,3400,.075,.3);ping(1150,.64);ping(2300,.4,.036,.14);break;
 case 'treasure':hit(174,70,.12,.13);for(let j=0;j<4;j++)ping(1380+j*127,.22,.038,j*.04);break;
 case 'gate':hit(97,26,.28,.37);air(1500,110,.16,.32);break;

 case 'echo':air(550,5500,.099,.29);voice(460,934,.26,.045);ping(1174,.43,.066,.055);ping(1174,.45,.032,.205);break;
 case 'orb':ping(1140,.085,.026);break;
 case 'helper':ping(1690,.15,.023);ping(2220,.08,.014,.03);break;
 case 'hit':air(1650,300,.058,.053);hit(255,95,.047,.06);break;
 case 'crit':air(3000,620,.14,.08);ping(1830,.14,.05);hit(380,76,.073,.105);break;
 case 'kill':hit(290,60,.065,.126);air(950,170,.095,.1);break;
 case 'shot':air(3300,780,.062,.065);hit(860,244,.04,.07);break;
 case 'slash':air(470,5800,.18,.13);voice(1400,270,.079,.043,'triangle',.05);break;
 case 'arc':air(7300,360,.17,.134);voice(91,42,.19,.044,'sawtooth');ping(1700,.092,.03,.05);break;
 case 'explosion':air(930,85,.21,.32);hit(175,35,.17,.32);break;
 case 'hurt':air(1710,140,.28,.26);hit(210,36,.28,.33);voice(244,53,.21,.055,'square',.054);break;
 case 'boss':hit(107,31,.24,.86);air(2500,75,.17,.43);voice(46,87,.76,.07,'sawtooth');voice(49,90,.74,.055,'sawtooth',.08);break;
 case 'warn':voice(222,588,.28,.065,'triangle');air(350,1580,.083,.24);break;
 case 'level':air(380,4400,.12,.42);[440,880,1760].forEach((f,i)=>ping(f,.38,.088,.09*i));break;
 case 'big':hit(260,54,.13,.3);air(1900,7800,.12,.26);ping(1200,.42,.082);ping(2400,.53,.035,.095);break;
 case 'door':air(1230,68,.2,.36);hit(140,46,.4,.45);ping(385,.38,.056,.11);break;
 case 'clear':air(840,5100,.14,.27);hit(180,62,.13,.35);[586,1172,2344].forEach((f,i)=>ping(f,.85,.088,.08*i));break;
 case 'down':voice(440,38,.75,.122,'triangle');voice(451,45,.91,.087,'triangle');air(2440,122,.127,.41);break;
 case 'cat':voice(640,1030,.094,.065,'triangle');voice(1040,439,.26,.066,'triangle',.063);break;
 case 'eat':voice(740,130,.18,.11,'triangle');voice(240,640,.17,.085,'sine',.064);air(830,100,.13,.23);break;
 case 'shield':air(4600,1020,.155,.17);ping(907,.26);ping(1813,.3,.06,.03);break;
 case 'tick':hit(540,370,.065,.06);air(3000,1700,.05,.05);break;
 case 'bag':ping(540*(1+k*.19),.13,.047);break;
 case 'stack':hit(144,50,.13,.15);ping(270+k*40,.26,.063);break;
 case 'flip':voice(1310,148,.31,.077,'triangle');air(5700,420,.12,.25);break;
 case 'catapult':hit(86,50,.15,.2);air(2700,410,.12,.19);break;
 case 'crack':air(2600,780,.16,.102);voice(550,70,.092,.1,'triangle');break;
 case 'coin':ping(1420,.19,.07);ping(2110,.26,.05,.06);break;
 case 'warp':voice(235,1120,.15,.09);voice(1140,406,.18,.066,'sine',.08);break;
 case 'card':air(880,2740,.088,.094);ping(860,.14,.07);break;
 }
}
function chirp(f,end,len,vol=.035,type='triangle'){
 if(!audioOn||!canHear())return;
 let id=({580:'echo',900:'orb',1180:'helper',280:'kill',750:'shot',860:'slash',760:'arc',195:'hurt',84:'boss',690:'level',340:'clear',270:'down',320:'eat',560:end===170?'shield':'card',520:end===120?'crack':'big',420:end===1680?'big':end===120?'catapult':'card',150:end===520?'flip':end===420?'door':'catapult',164:'catapult',180:'catapult',190:'catapult',720:'card',260:'door',355:'warp',700:'coin',620:end===1500?'coin':'card'})[f];
 if(id)return sfx(id);
 voice(f,end,len,min(.08,vol*1.45),type==='square'?'triangle':type);voice(f*2,end*2,len*.63,vol*.26,'sine',.015)
}
