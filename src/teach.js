// ----- First two runs: the world waits until the thumb has really walked for half a second.
// Nothing here touches the simulation, so a challenge still plays the same for a first-time player.
let held=null;
function holdStart(){held=guideLeft>0||!stickSeen?{at:performance.now(),walked:0,taps:0,down:false,x:96,y:174}:null;S.hold=!!held}
// Players who knew the old follow-the-finger control see the joystick hint once more.
let stickSeen=false;try{stickSeen=localStorage.getItem('echo.stick')==='1'}catch{}
function teachSay(t){const q=$("teach");q.hidden=!t;if(t&&q.textContent!==t)q.textContent=t}
function holdTick(now,dt){
 const h=held,p=S.p;if(!input)takeStick();
 if(input&&!h.down){h.down=true;h.taps++}if(!input)h.down=false;
 const far=input?hypot(input.x-input.ox,input.y-input.oy):0,go=far>4||keys.size>0;
 // The hero may walk around, but no clock runs and nothing comes.
 for(h.acc=(h.acc||0)+dt;h.acc>=1/60;h.acc-=1/60){steer(p,0);if(go&&p.moving)h.walked++}
 teachSay(h.taps>1&&!go?'按著不要放，拖一下':fixedStick?'推這顆走走看':'按住畫面，拖拖看');
 const el=$('shout'),nag=!h.taps&&now-h.at>4500;el.hidden=!nag;if(nag){el.textContent='我不會自己走啦';el.className='';el.style.left=p.x/192*100+'%';el.style.top=(p.y-19)/352*100+'%'}
 render();if(!input)teach(now);
 if(h.walked>=30){
 held=null;S.hold=false;teachSay("");el.hidden=true;stickSeen=true;try{localStorage.setItem('echo.stick','1')}catch{}
 // The simulation starts from its usual spot in time; only the hero stands somewhere else.
 message('會走了！打怪它會自己來',1.7);chirp(700,1500,.14,.03,'triangle')}
}
function teach(now){
 const u=now/1000%3.2,a=u<.5?0:min(1,(u-.5)/.35),turn=floor(now/3200)%4*PI/2,x=STICK.x,y=STICK.y,X=x+cos(turn)*14*a,Y=y+sin(turn)*14*a;
 // A thumb that presses, then pushes one way; four arrows show it works in every direction.
 g.globalAlpha=.85;ring(g,x,y,20,'#c2f5ff');ring(g,x,y,21,'#0b1130');
 for(let i=0;i<4;i++){const t=i*PI/2,hot=a>0&&abs(((t-turn)%TAU+TAU)%TAU)<.1,q=29+(hot?round(3*sin(now/90)):0);g.save();g.translate(round(x+cos(t)*q),round(y+sin(t)*q));g.rotate(t);for(let j=0;j<5;j++)box(g,j-2,j-4,1,9-2*j,hot?'#ffe27a':'#7fb8c8');g.restore()}
 glow(g,X,Y,14,'#ffffff55');oval(g,X,Y,7,7,'#0b1130');oval(g,X,Y,6,6,u<.5&&u>.12?'#ffffff':'#cdfff7');g.globalAlpha=1
}
