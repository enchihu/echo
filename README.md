# ECHO · 殘影地城

每 5 秒，過去的你會回來並肩作戰。直式、單指操作的像素肉鴿，免費，無廣告。

- 遊戲本體：`src/game.html`，文字：`src/copy.json`
- 修改後執行 `python3 build.py`，會重新產生 `index.html`（請勿直接修改 `index.html`）
- 美術、Boss、音樂、流派路線：`src/art.js`、`src/boss.js`、`src/emblems.js`、`src/sound.js`、`src/echo.mp3`、`src/route.js`，建置時會合併成單一網頁
- 開場贈送金幣：`build.py` 的 `GIFT`，設成 0 就是從零開始
- 測試：用本機伺服器開 `test/check.html`；`test/baseline-v0.8.json` 是各角色的基準分數，`test/bosses.js` 量四隻 Boss 的難度
