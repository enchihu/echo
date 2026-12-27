"""Build ECHO: src/game.html + src/copy.json -> index.html, test/test.html (hooks), test/preview.html (artifact)."""
import json,base64,re
s=open('src/game.html',encoding='utf8').read();copy=json.load(open('src/copy.json',encoding='utf8'))
s=re.sub(r'/\*INSERT:([a-z]+)\*/',lambda m:open('src/'+m[1]+'.js',encoding='utf8').read(),s)
s=s.replace('/*SCORE*/',base64.b64encode(open('src/echo.mp3','rb').read()).decode())
assert s.count('/*COPY*/null/*END*/')==1
s=s.replace('/*COPY*/null/*END*/',json.dumps(copy,ensure_ascii=False,separators=(',',':')))
# Public address without https:// or a trailing slash, e.g. name.github.io/echo. Empty = local build.
SITE='enchihu.github.io/echo'
if SITE:
 for old,new in (('content="og.png"','content="https://'+SITE+'/og.png"'),("const SITE='';","const SITE='"+SITE+"';")):
  assert s.count(old)==1;s=s.replace(old,new)
# Coins given once to everyone who opens the public page. 0 = players start from nothing.
GIFT=0
g='let skin=SAVE.hero;';assert s.count(g)==1
gift=lambda code:s.replace(g,'if(!SAVE.gift){SAVE.gift=1;'+code+';persist()}'+g)
open('index.html','w',encoding='utf8').write(gift('SAVE.coins+=%d'%GIFT) if GIFT else s)
hook="window.__e={set OVER_FOE(v){OVER_FOE=v},GENTLE,MATCH,matches,closeRoom,lampRound,set LAMPS(v){LAMPS=v},set LEAD(v){LEAD=v},HEART,GOD,FRESH,SQUADS,TRICKLE,BOSS_HP,FOE_HP,awake,godStart,endGod,workLate,triumph,allBack,squad,climb,inZone,ACT,winOf,walk,award,check,get MEDALS(){return MEDALS},stash,payOpen,card,share,get logo(){return logo},relayShot,updateEchoes,creature,drawSets,emblem,audible,get voices(){return voices},PATHS,KIT,napMax,SLOTS,TOP3,FULL,rank,fuseUp,proc,special,roles,fuseName,fuseSay,trioName,keyOf,pairNote,wakeSay,WORD,EVERY,hero_:()=>S.hero,openList,cellOf,speedAt,powerAt,speedOf,hurt,checkLevel,buildList,shoot,placeEchoes,onResonantSpawn,resonate,get cue(){return cue},syncScore,doorArt,drawBody,hero,portrait,icon,openAudio:unlock,sfx,get audio(){return audio},get song(){return song},get S(){return S},panel,fitEnd,get mode(){return mode},set mode(v){mode=v},get RIVAL(){return RIVAL},set RIVAL(v){RIVAL=v},set inp(v){input=v},get inp(){return input},step,render,select,offer,showCards,start,choose,play,home,enterDoor,setRule,callBoss,enterStage,showDoors,plan,addEcho,draw3,describe,damage,HEROES,HK,FK,FP,SAVE:()=>SAVE,openCrew,openSets,openMedals,coolOf,slotList,PAY,nextHero,NEEDS,needOf,ready,canBuy,BK,placeStart,showBest,SK,TXT,gain,gap,ghostCap,encodeRun,decodeRun,runLink,free(){lockTime=0;pickLock=0},skip(){while(mode==='fx')fxEnd()},fxTick,get fx(){return fx}};"
# Test page: add ?flat to switch the lamp stage off.
off='let LAMPS=true;';assert s.count(off)==1
i=s.rindex('})();');open('test/test.html','w',encoding='utf8').write((s[:i]+hook+s[i:]).replace(off,"let LAMPS=!location.search.includes('flat');").replace("'use strict';","'use strict';if(!location.search.includes('live'))window.requestAnimationFrame=()=>0;",1))
tag='<meta name="claude:search" content="ECHO 殘影地城, a portrait pixel-art roguelite browser game. Drag to move, attacks are automatic, and every five seconds a ghost of your past self returns to replay your route and fight beside you. Twenty-two unlockable characters with their own signature skills, run styles, wild cards, max level skills, skill fusions, doors, bosses, relics, four floors with a final boss, awakened powers and achievements. Survivors-like, bullet heaven, time clone shooter.">'
# Private play-test build: more coins, so every character can be tried.
p=re.sub(r'<meta property="og:image"[^>]*>|<!--APP-->.*?<!--/APP-->','',gift('SAVE.coins=99999999'))
# ... and nobody asks for anything first. The page still shows what players will be asked for.
g2='const GATE=true;';assert p.count(g2)==1;p=p.replace(g2,'const GATE=false;')
open('test/preview.html','w',encoding='utf8').write(p.replace('</title>','</title>\n'+tag,1))
print('built',len(s))
