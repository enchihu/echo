"""Build ECHO: src/game.html + src/copy.json -> index.html, test/test.html (hooks), test/preview.html (artifact)."""
import json
s=open('src/game.html',encoding='utf8').read();copy=json.load(open('src/copy.json',encoding='utf8'))
assert s.count('/*COPY*/null/*END*/')==1
s=s.replace('/*COPY*/null/*END*/',json.dumps(copy,ensure_ascii=False,separators=(',',':')))
# Public address without https:// or a trailing slash, e.g. name.github.io/echo. Empty = local build.
SITE='enchihu.github.io/echo'
if SITE:
 for old,new in (('content="og.png"','content="https://'+SITE+'/og.png"'),("const SITE='';","const SITE='"+SITE+"';")):
  assert s.count(old)==1;s=s.replace(old,new)
open('index.html','w',encoding='utf8').write(s)
hook="window.__e={get S(){return S},get mode(){return mode},set inp(v){input=v},get inp(){return input},step,render,select,offer,start,choose,play,home,enterDoor,setRule,callBoss,enterStage,showDoors,plan,addEcho,draw3,describe,damage,HEROES,HK,FK,FP,SAVE:()=>SAVE,openCrew,openSets,showBest,SK,TXT,gain,gap,ghostCap,encodeRun,decodeRun,runLink,free(){lockTime=0;pickLock=0},skip(){while(mode==='fx')fxEnd()},fxTick,get fx(){return fx}};"
i=s.rindex('})();');open('test/test.html','w',encoding='utf8').write((s[:i]+hook+s[i:]).replace("'use strict';","'use strict';if(!location.search.includes('live'))window.requestAnimationFrame=()=>0;",1))
tag='<meta name="claude:search" content="ECHO 殘影地城, a portrait pixel-art roguelite browser game. Drag to move, attacks are automatic, and every five seconds a ghost of your past self returns to replay your route and fight beside you. Eighteen unlockable characters with their own signature skills, run styles, wild cards, max level skills, skill fusions, doors, bosses, relics and endless floors. Survivors-like, bullet heaven, time clone shooter.">'
# Private play-test build only: one gift of coins so every character can be tried. index.html never gets this.
g='let skin=SAVE.hero;';assert s.count(g)==1
import re
p=re.sub(r'<meta property="og:image"[^>]*>','',s).replace(g,"if(!SAVE.gift){SAVE.gift=1;SAVE.coins=99999999;persist()}"+g)
open('test/preview.html','w',encoding='utf8').write(p.replace('</title>','</title>\n'+tag,1))
print('built',len(s))
