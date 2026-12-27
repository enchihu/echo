# ECHO · 殘影地城

每 5 秒，過去的你會回來並肩作戰。直式、單指操作的像素肉鴿，免費，無廣告。

**玩法：** 每打倒 80 隻怪就覺醒：無敵幾秒，放出專屬大招。每招 3 級就練滿，練滿兩招會合體，練滿三招變三合一。有些招是「絕配」，一起練滿傷害會多一倍。四層樓，打贏頂樓的 Boss 就通關，Boss 會標出紅色範圍，要躲開。一局約 4～5 分鐘。通關後可以選擇玩「無盡模式」，再撐 3 分鐘。共 22 個角色、7 種 Boss、11 種樓層。

- 遊戲本體：`src/game.html`，文字：`src/copy.json`
- 修改後執行 `python3 build.py`，會重新產生 `index.html`（請勿直接修改 `index.html`）
- 建置時會合併成單一網頁的檔案：
  - 美術與聲音：`art.js`、`boss.js`、`emblems.js`、`sound.js`、`echo.mp3`
  - 玩法：`route.js`（抽卡、分身怪招）、`kinds.js`（每個角色的 7 種招、滿級合體、三合一、四個數值）、`packs.js`（怪群）、`god.js`（覺醒，隻數和秒數在 `GOD`）、`danger.js`（紅色範圍和頂樓 Boss 的招式）、`finale.js`（頂樓、通關、無盡模式）、`hearts.js`（愛心）、`lamps.js`（大地圖的燈）、`places.js`（五種有機關的樓層，和每種樓層的地板）、`moves.js`（靠走位打怪的四個角色：網紅、搬家工、體育股長、薪水小偷）
  - 其他：`medals.js`（成就）、`needs.js`（角色的解鎖條件，在 `NEEDS`）、`teach.js`（移動教學）、`save.js`（存檔）
- 開場金幣是 0，一開始有劍客和弓手，其他角色先達成條件，再用金幣買（條件在 `src/needs.js`，價錢在 `src/game.html` 的 `HEROES`）。要送金幣就改 `build.py` 的 `GIFT`
- 點燈的大地圖會在第 2 或第 3 層出現：`src/lamps.js` 的 `LAMPS`，改成 `false` 就變回一般關卡

## 測試

需要 Node.js，不用開瀏覽器：

- `sh test/all.sh`：同時跑完全部檢查，約 20 秒，只印出沒過的（`V=1` 全部印出來）
  - `test/checks.js`：Boss 不重複、同一局結果相同、通關紀錄、連結、無盡模式
  - `test/places.js`：樓層機關、Boss 的紅色範圍躲不躲得掉、四個走位角色、解鎖條件
  - `test/routes.js`：抽卡規則和每個角色的招
- `node test/groups.js`：五種玩家的通關率
- `node test/builds.js`：有搭配、亂湊、亂選三種玩法的通關率。敵人血量在 `src/game.html` 的 `FOE_HP`、`BOSS_HP`，新手前兩局用 `GENTLE`，絕配加成在 `src/kinds.js` 的 `MATCH`
- `test/baseline-v1.9.json`：各角色的基準分數（只能跟同一版比）
- 也可以用本機伺服器開 `test/check.html`
- `test/fit.js`：在瀏覽器開 `test/test.html` 後執行 `fitCards()` 檢查升級卡片放不放得下，`fitResult()` 檢查結算畫面是不是一頁看完
