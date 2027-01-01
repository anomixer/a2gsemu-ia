# <img src="favicon.ico" alt="Apple" height="24" style="vertical-align: middle; margin-right: 8px;"> Apple IIgs 線上模擬器 v2.5 三核心版 (Triple-Kernel) ⚡

🎮 **在瀏覽器中體驗經典的 Apple IIgs 遊戲與軟體！**

[![GitHub](https://img.shields.io/badge/GitHub-anomixer/a2gsemu--ia-green?logo=github)](https://github.com/anomixer/a2gsemu-ia)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-brightgreen?logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**🌍 Language / 語言**: [English](README_EN.md) | **繁體中文**

<p align="center">
  <a href="https://www.kansasfest.org/2026/01/apple-iigs-theme/" target="_blank">
    <img src="logo/iigs-40th.png" alt="Apple IIgs 40th Anniversary" width="400">
  </a>
</p>

## ✨ 特色功能

- ⚡ **三核心切換架構 Triple-Kernel (GS² + MAME + Apple2GTS)** - 預設採用輕巧極速的 **GS² (GSSquared)** 核心；右上角提供一鍵切換的 GS² / MAME / Apple2GTS 三個品牌圖標（選中為彩色發光，未選中為灰色），可自由切換為經典完整相容的 **MAME** 核心（支援 TAB 選單、F7 存檔讀檔與 ZipGS 16MHz 加速），或直接呼叫 **Apple2GTS** 核心（`apple2gts.com` 的 TypeScript 原生 65816 模擬器，支援 1.02MHz / 2.8MHz / 7.1MHz / 14.3MHz / Ludicrous 即時速度切換、ROM 01/03、Slot 5/7 磁碟與多片換片清單）。核心設定自動以 localStorage 與 URL 參數持久化！
- 🧩 **完整 ADB SRQ 支援與依遊戲指定核心 (`requiredCore`)** - GS²/GSSquared 核心已補上 Apple ADB `ENABLE/DISABLE SRQ ON DEVICE` 命令，解決《捍衛者 Defender (2026)》鍵盤接管失敗、啟動後閃退回 GS/OS 桌面的問題；Defender 條目設定 `requiredCore: "gs2"`，以 14.3MHz GS² 核心執行，優先於 localStorage 與 URL 的 mame/gts 設定。
- 🎯 **220款精選遊戲** - 包含經典 RPG、動作、益智（新增 *Out of This World*、*The Immortal*、*Kaboom!*、*Bouncing Bluster II*、*Space Harrier FTA*、*保皇騎士 Defender of the Crown*、*Test Drive II*、*Déjà Vu*、*Cryllan Mission 2088*、*Spirit of Excalibur*），以及近年最新移植與自製作品《俠盜蘋果 (2026)》、《終極動員令 GS (2026)》、《方塊小鎮 (2026)》、《魔界村 GS (2026)》、《田徑大賽 GS (2026)》、《田徑大賽2 GS (2026)》、《閃回 Flashback (2026)》、《雙截龍2 (2026)》、《戰棋 (2026)》、《猴島小英雄 (2026 Remix)》、《創世紀6 (2026 Remix)》、《XT/GS (2026 PC XT 模擬器)》、《瘋狂大樓 / 扎克·麥克萊肯 (2026)》、《幻想空間2 GS (2026)》、《GS/OS95 (Win95 桌面系統)》、《捍衛者 Defender (2026)》、《電梯重製版 Elevator Redux (2026)》、《阿茲特克 gS (2026)》、《色彩盛宴 By Deluxe (2026)》、《鋼鐵前線 Iron Front (2026)》、《飛彈指揮官 GS (2026)》、《小精靈 GS (2026)》等
- 🖼️ **本機遊戲截圖** - 220 款遊戲截圖全部下載並託管於本地 `screenshots/`，點選遊戲立即顯示、不再因外部圖床改址或 404 破圖；可用 `node tools/download-screenshots.js` 批次下載缺少的遠端截圖並改寫 `games.js` 路徑
- 🔊 **完整音效支援** - 透過代理後端（Cloudflare Pages / 本地 server.js）完整輸出聲音
- 📱 **響應式設計 & 雙側滑動抽屜** - 支援桌面和行動裝置；全新設計的左右側邊欄抽屜佈局，支援滑鼠拖曳調整寬度、桌面小螢幕（寬度 < 1200px）自動收合優化
- 🔍 **畫面比例切換** - 右上方控制列新增「切到原生模式1x / 切到縮放適應」一鍵切換，支援設定記憶持久化與完美的 RWD 比例縮放
- 🎮 **滑鼠鎖定功能** - 點擊遊戲畫面鎖定滑鼠，按 ESC/F1 恢復滑鼠游標
- 🔍 **智能搜尋與排序** - 支援中英文遊戲名稱、描述、年份搜尋，並新增完整的 i18n 排序功能 (A→Z, 年份新舊)，排序偏好自動透過 localStorage 記憶
- 🌍 **單鍵語言切換** - 右上角單一按鈕，一鍵切換中英文介面；語言設定透過 localStorage 持久保存，直接訪問網站也能記住上次選擇
- 📦 **多格式支援** - 支援 .woz、.2mg、.po、.dsk 等磁片格式
- 🌐 **多重資料源** - 支援 Archive.org、自訂 URL、ZIP 檔案
- ⚡ **快速載入** - 24小時檔案快取，提升載入速度
- 📄 **多種運行版本** - 三核心 (Triple-Kernel) 加速版、MAME 完整版與零後端簡易版

---

## 🚀 快速開始

### 核心選擇與運行版本

本專案現已全面整合 **三核心 (Triple-Kernel) 架構**，讓使用者兼得極致速度、經典功能與 TypeScript 新核心：

#### ⚡ 三核心版 (`main` 分支 / GS² 預設 + MAME + Apple2GTS 可切換 / 極推薦)
- 🚀 **預設 GS² 核心**：
  - 核心檔案僅 ~5MB wasm + ~3MB data，啟動快如閃電，資源佔用極低。
  - **14.3MHz / Ludicrous 自動超頻加速**：針對 *XT/GS* 自動啟用 GS² `Ludicrous`（自校準 N×14.3MHz，超越 14MHz / MAME 16MHz），並針對 GS/OS95、Grand Theft Apple、Pole Position、Ghosts'n Goblins GS、Galaga GS、Wolfenstein 3D、DOOM IIgs、SilkyGS、猴島小英雄 Remix、創世紀6 Remix、Alter Ego、Space Ace 系列、Dragon's Lair 系列等高需求作品，開機自動啟用 14.3MHz 高速運行。
  - **S7 硬碟極速載入**：超過 90% 遊戲最佳化為 Slot 7 SmartPort 硬碟開機，讀寫流暢。
  - **`.gs2pack` 多片待命與即時換片**：針對 *Test Drive II*（5 片）、*Cryllan Mission 2088*（4 片）、*Spirit of Excalibur*（3 片）、*保皇騎士 (Defender of the Crown)*（2 片）與 *The Immortal*（2 片）等多磁片換片遊戲，瀏覽器即時封裝 `.gs2pack` (ustar) 套件並將所有待命磁片置入 `disks/`；遊戲要求換片時按 **F4**（或點標題旁堆疊磁片圖示）再點兩下磁碟機（如 `S5 D1`）即可開啟待命清單換片（GS² `v1.1.2111` 核心已修復 S5 3.5" 軟碟動態換片偵測）。
  - **直接支援 WOZ / 2MG / PO**：原生磁碟映像掛載。
- 🕹️ **可切換 MAME 核心**：
  - 右上角點擊 GS² / MAME / Apple2GTS 圖標，或帶入 `?core=mame` 即可切換。
  - **CFFA2 Slot 7 硬碟控制器與 8MB 記憶體**：升級 MAME 為 8MB RAM，並整合 CFFA2 虛擬硬碟控制器，支援 💽 S7/S5 自由切換與高速開機。
  - **存檔功能**：支援 F7 讀檔 / Shift + F7 存檔。
  - **MAME 選單**：按 TAB 鍵隨時調整鍵盤對應與機器設定。
  - **ZipGS 16MHz 加速與速度切換**：高需求遊戲自動預設 ZipGS 16MHz，並提供即時速度選單按鈕（1MHz / 2.8MHz / 8MHz / 16MHz）。
  - **純淨按需載入**：MAME 所需的 loader 與 BrowserFS 僅在切換至 MAME 時動態載入，完全不拖慢 GS² 預設體驗。
  - **Defender 使用已修補的 GS² 核心**：Defender 的鍵盤接管需要 ADB `ENABLE/DISABLE SRQ ON DEVICE` 命令；GSSquared 原本未實作，造成啟動後直接退回 GS/OS 桌面。現已補上並重建 GS² WASM，遊戲條目以 `requiredCore: "gs2"` 固定使用 14.3MHz GS² 核心。
- 🌐 **可切換 Apple2GTS 核心**：
  - 右上角點擊 Apple2GTS 圖標，或帶入 `?core=gts`（別名 `?core=apple2gts`）即可切換。
  - 以跨來源 iframe 直接呼叫 `https://apple2gts.com/`：自動傳入 `machine=iigs&boot=1`、磁碟槽位（`s7d1` / `s7d2` / `s5d1` / `s5d2`）、速度、ROM 與顯示參數。
  - **速度與 ROM 自動對應**：高速遊戲自動使用 14.3MHz（*XT/GS* 使用 Ludicrous），一般遊戲使用 2.8MHz；需要 ROM 01 的遊戲（如 *Test Drive II*）自動帶入 `rom=rom01`。
  - **即時速度選單**：頂部控制列提供與 MAME 相同的位置的下拉按鈕，可切換 `1.02MHz / 2.8MHz / 7.1MHz / 14.3MHz / Ludicrous`；選擇會依遊戲記住於 `localStorage`（`gts.speed.<gameId>`），並即時重新載入 Apple2GTS iframe。
  - **磁碟槽位與換片**：一般遊戲以精簡 `appmode=embed` 只顯示畫面；多片換片遊戲保留 Apple2GTS 磁碟介面，可切換待命磁片。GS² 的 `s7d3` 三片配置會自動改掛 S7D1 + S5D1 + S5D2 三台磁碟機。
  - **連線需求**：本頁為 COOP/COEP（GS² pthreads）跨來源隔離環境，內嵌 iframe 使用 `credentialless` 屬性（Chromium 為佳）；本機 `http://localhost` 開發時，磁碟會透過已部署的 HTTPS 代理載入，避免 mixed-content 阻擋。

#### 🔊 舊版獨立 MAME 分支 (`mame0239` 分支)
保留單一 MAME 核心的歷史分支。

#### 🔇 簡易版 (`OneHtmlFile` 分支)
純靜態部署（如 GitHub Pages），以 iframe 嵌入 Internet Archive 模擬器：
- 🔇 **靜音模式** - 需點進 IA 網站才有音效
- 📱 **純前端** - 無需後端服務
- 🌐 **直接嵌入** - 點擊遊戲直接載入 IA 模擬器
- ⚠️ **功能限制** - 不支援 ZIP 檔案、縮放適應與自訂音效

### 方法一：完整功能模式 (推薦)
線上體驗: https://a2gsemu-ia.pages.dev

```bash
# 1. 下載專案
git clone https://github.com/anomixer/a2gsemu-ia.git
cd a2gsemu-ia

# 2. 安裝依賴
npm install

# 3. 啟動伺服器
npm start

# 4. 開啟瀏覽器
# 訪問 http://localhost:3000
```

### 方法二：簡易模式
線上體驗: https://anomixer.github.io/a2gsemu-ia

**簡易版特色：**
- **零後端依賴**：純靜態 HTML/JS 架構，直接使用 iframe 載入 Internet Archive 模擬器。
- **UI 完美同步**：具備與完整版完全一致的「雙側滑動抽屜」與「RWD 手機版自動收合」設計。
- **注意事項**：因受限於跨網域 iframe 嵌入，此版本不支援畫面比例縮放適應與自訂音效功能。
 
```bash
# 1. 下載專案 (切換到簡易版分支)
git clone -b OneHtmlFile https://github.com/anomixer/a2gsemu-ia.git
cd a2gsemu-ia

# 2. 使用任何 HTTP 服務器
npx http-server
# 或
python -m http.server 8000

# 3. 開啟瀏覽器並造訪 http://localhost:8080 (或其他提示的埠號)
```

---

## 🎮 使用方法

### 基本操作
1. **選擇遊戲** - 從左側列表點擊任何遊戲
2. **查看資訊** - 中間會顯示遊戲截圖與詳細資訊
3. **開始遊戲** - 點擊截圖開始載入模擬器
4. **語言切換** - 使用右上角單一按鈕一鍵切換中英文介面
5. **享受遊戲** - 使用鍵盤控制，支援全螢幕模式

### 鍵盤控制
- **方向鍵** `↑ ↓ ← →` - 移動/選擇
- **空白鍵** `Space` - 動作/跳躍/射擊
- **Enter** - 開始遊戲/確認
- **Esc** - 暫停/取消/解除滑鼠鎖定
- **數字鍵** `1-9` - 數字輸入
- **字母鍵** `A-Z` - 字母輸入

### 進階功能
- **滑鼠鎖定** - 點擊遊戲畫面鎖定滑鼠，按 `ESC/F1` 恢復滑鼠游標
- **雙側抽屜拉伸與縮放** - 左右抽屜支援滑鼠拖曳調整寬度，行動裝置下（寬度 <= 768px）自動收合隱藏，點擊拉出時箭頭與邊框精準錨定
- **畫面比例持久化** - 按下畫面比例切換後設定會自動儲存到瀏覽器，下次加載時自動恢復
- **磁碟 slot 設定持久化** - 點擊遊戲標題旁的磁碟圖示切換 slot 5／slot 7 後會記住設定；遊戲執行中切換會自動重新啟動並套用新掛載位置
- **全螢幕模式** - 點擊 `⛶ 全螢幕` 按鈕
- **MAME 設定（僅 `mame0239` 分支）** - 按 `Tab` 開啟 MAME 選單調整設定
- **MAME 存檔/讀檔（僅 `mame0239` 分支）** - `Shift+F7` 存檔，`F7` 讀檔；`main` 的 GS² 建置目前不提供存檔／讀檔，`F7` 用於 CRT shader 切換
- **語言持久化** - 語言設定會自動保存，重新載入頁面或點擊遊戲截圖後語言不會改變
- **URL 分享** - 可以分享帶有語言參數的 URL，接收者會看到相同的語言介面

---

## 📚 遊戲收藏

### 🌟 特別推薦（作者原創移植）
- 💎 **[Freegemas (2026)](https://github.com/anomixer/freegemas)** - **由本專案作者 anomixer 親自移植至 Apple IIgs！** 以 65816 原生組合語言專為 GS/OS 環境打造的開源寶石方塊三消名作，完整運用 320×200 Super Hi-Res 逐行 16 色調色盤、Ensoniq 5503 DOC 雙緩衝 BGM 與 PCM 原生音效、流暢的滑鼠拖曳消除、計時賽與無盡模式，歡迎大家多多捧場體驗！
- 👤 **[Alter Ego (2026)](https://github.com/anomixer/alter-ego)** - **由本專案作者 anomixer 親自移植至 Apple IIgs！** 經典益智動作解謎名作的 65816 原生 silky-gs 移植版，玩家同時操控主角與其鏡像幻影（Alter Ego）協同闖關。支援 14.3 MHz 加速以 60fps 超流暢渲染 Super Hi-Res 畫面，並具備完整 FamiTone 音樂音效，歡迎多多體驗！

### 🎯 遊戲類型
- **RPG** - The Bard's Tale、Dragon Wars 等
- **動作** - California Games、Marble Madness 等
- **益智** - Alter Ego、Freegemas、Tetris、Columns、Block Out 等
- **冒險** - Beyond Zork 系列、Space Quest 系列等
- **模擬** - Pirates!、Balance of Power 等

### 📊 統計資訊
- **總計**: 220款遊戲與軟體
- **年代**: 1986-2026年
- **語言**: 單鍵切換的完整中英文雙語介面
- **描述**: 每款遊戲都有詳細的400字介紹
- **截圖**: 220款遊戲截圖全部託管於本地 `screenshots/`
- **代理支援**: 44個完整 URL 已轉換為 `/proxy/url/` 格式，提升載入穩定性

---

## 🛠️ 技術架構

### 前端技術
- **HTML5 Canvas** - 遊戲渲染
- **Emularity** - 模擬器核心
- **MAME** - Apple IIgs 模擬引擎
- **響應式 CSS** - 適配各種螢幕尺寸
- **國際化系統** - 具備語言持久化的完整雙語支援
  - 單鍵語言切換 (🇺🇸 En ↔ 🇹🇼 中文)
  - 首次載入時自動檢測瀏覽器語言
  - URL 參數儲存語言設定，支援分享和書籤
  - 完整 UI 翻譯，包含使用提示、控制說明、MAME 設定
  - 遊戲資訊雙語顯示，語言切換後立即更新

### 後端技術 (可選)
- **Node.js + Express** - 伺服器框架
- **代理服務** - 解決 CORS 問題，提供完整音效
- **檔案快取** - 24小時快取機制
- **ZIP 支援** - 直接從 ZIP 檔案提取遊戲
- **預下載** - 自動預下載核心檔案加速載入

### 版本與部署架構
本專案提供三個獨立運行版本，功能互為取捨：

#### 🔊💽 GS² 加速版 (`main` 分支)
- **核心載入**: GS² WebAssembly 核心與資源自帶於 `gs2/`
- **磁碟存取**: 依遊戲相容性選擇 slot 7 加速或 slot 5 軟碟模式

#### 🔊 完整版 (`mame0239` 分支)
- **部署位置**: Cloudflare Pages (a2gsemu-ia.pages.dev) 或本地 `server.js`
- **音效支援**: 完整音效，聲音正常
- **檔案支援**: 支援所有格式，包括 ZIP 檔案
- **快取機制**: 24小時檔案快取
- **核心載入**: MAME 核心與 BIOS 透過 `/proxy/mame/`、`/proxy/bios/` 代理載入（不自帶於 repo）

#### 🔇 簡易版 (`OneHtmlFile` 分支)
- **部署位置**: GitHub Pages (anomixer.github.io/a2gsemu-ia)
- **音效支援**: 靜音模式，需點進 IA 網站才有音效
- **檔案支援**: 基本格式，不支援 ZIP 檔案
- **載入方式**: 以 iframe 直接嵌入 Archive.org 模擬器

### 資料來源
- **Internet Archive** - 主要遊戲檔案來源
- **自訂 URL** - 支援任何 HTTP/HTTPS 來源
- **ZIP 檔案** - 支援壓縮檔案格式
- **Full URL ID** - 支援完整 URL 作為遊戲 ID

---

## 📁 專案結構

```
a2gsemu-ia/
├── 📄 核心檔案
│   ├── index.html              # 主應用程式 (完整功能)
│   ├── server.js               # Node.js 後端伺服器 (代理服務)
│   ├── games.js               # 遊戲資料庫 (220 款遊戲)
│   └── package.json           # 專案配置與依賴
│
├── 🎮 GS² 核心 (`main` 分支)
│   ├── gs2/GSSquared.js       # Emscripten 執行環境與 GS² 啟動器
│   ├── gs2/GSSquared.wasm     # GS² WebAssembly 核心
│   ├── gs2/GSSquared.data     # BIOS、ROM 與預載資源
│   ├── gs2/resources/         # GS² 虛擬檔案系統資源
│   └── gs2/gssquared-mark.png # GSSquared 品牌圖示
│
├── 🎮 MAME 載入器（`mame0239` 分支）
│   ├── browserfs.min.js       # 瀏覽器檔案系統（MAME/Emularity）
│   └── loader.js              # Emularity 載入器（MAME/Emularity）
│   (MAME 核心與 BIOS 透過 /proxy/ 代理自 Internet Archive 載入，不自帶於 repo)
│
├── 💾 硬碟映像與本機縮圖
│   ├── roms/GSOS601.zip       # 壓縮後的 ProDOS 硬碟映像（載入時解壓）
│   ├── roms/SystemDisk.2mg    # ProDOS / GS/OS 系統開機磁碟
│   ├── roms/SystemDisk.po     # 1 MB GS/OS SystemDisk.po（Colors By Deluxe 等雙磁碟遊戲用）
│   └── screenshots/           # 本機託管全部 220 款遊戲截圖（tools/download-screenshots.js 批次更新）
│
├── 🛠️ 開發工具
│   ├── tools/download-screenshots.js  # 下載遠端截圖到 screenshots/ 並改寫 games.js
│   └── tools/woz2po.py / debug_*.py / dump_info.py / woz2raw.py  # WOZ 磁碟工具
│
├── ☁️ Cloudflare Pages (根目錄)
│   ├── functions/proxy/[[path]].js  # Pages Functions 代理服務
│   ├── _redirects             # 路由規則
│   └── wrangler.toml          # Cloudflare Pages 配置
│
├── 🎨 資源檔案
│   ├── favicon.ico            # 網站圖示
│   └── logo/                  # 標誌資源
│       ├── iigs-40th.png      # 40 週年標誌
│       ├── emularity_color_small.png
│       └── apple2ts.png       # Apple2TS 跑步小人核心圖示
│
├── 📚 文檔
│   ├── README.md              # 專案說明文檔 (中文版)
│   ├── README_EN.md           # 專案說明文檔 (英文版)
│   ├── AGENTS.md              # 開發文檔
│   └── LICENSE                # MIT 授權條款
│
├── ⚙️ CI/CD
│   ├── .github/workflows/cf-deploy.yml  # GitHub Actions 自動部署 (push main)
│   ├── .gitignore             # Git 忽略清單
│   └── package-lock.json      # 依賴鎖定檔案
│
├── 📦 Cloudflare 輔助腳本
│   └── cf-deploy/             # Worker 版本與部署/測試腳本
│       ├── worker.js          # 獨立 Worker 版本
│       ├── wrangler-worker.toml # Worker 配置
│       ├── cloudflare_deploy.md # 部署指南
│       ├── deploy-windows.bat / deploy.sh  # 手動部署腳本
│       ├── test-deployment.js / test-zip-files.js  # 測試腳本
│       └── update-games-for-cloudflare.js  # 遊戲資料轉換工具
│
└── 📦 依賴套件
    └── node_modules/          # Node.js 依賴 (npm install 後產生)
        ├── express/           # Web 框架
        ├── cors/              # CORS 處理
        ├── compression/       # 檔案壓縮
        ├── adm-zip/           # ZIP 檔案處理
        ├── jszip/             # ZIP 檔案處理 (前端)
        └── node-fetch/        # HTTP 請求
```

### 檔案說明

#### 🎯 主要檔案
- **`index.html`** - 主應用程式，搭配代理後端提供完整功能
- **`server.js`** - Node.js 後端伺服器，提供 `/proxy/*` 代理服務和完整功能
- **`games.js`** - 遊戲資料庫，包含 220 款遊戲的完整資訊
- **簡易版 (無後端)** - 位於獨立的 `OneHtmlFile` 分支，純靜態部署

#### 🔧 技術檔案
- **`browserfs.min.js`** - 瀏覽器檔案系統模擬
- **`loader.js`** - Emularity 模擬器載入器
- **MAME 核心與 BIOS** - 不自帶於 repo，執行時透過 `/proxy/mame/`、`/proxy/bios/` 代理載入

#### 🛠️ 開發工具
- **`tools/download-screenshots.js`** - 讀取 `games.js`，把遠端截圖（完整 URL、`/proxy/url/...`、Archive.org 裸檔名）下載到 `screenshots/`，並將成功的欄位改寫為 `/screenshots/<檔名>`；支援 `--dry-run` 預覽與 `--force` 強制重新下載，會自動處理檔名衝突、重試與防盜鏈 Referer

#### 📋 配置檔案
- **`package.json`** - 專案配置，依賴管理，腳本定義
- **`.gitignore`** - Git 版本控制忽略清單
- **`wrangler.toml`** - Cloudflare Pages 配置（根目錄）

---

## 🌐 部署指南

### 本地部署 (推薦)
```bash
# 1. 下載專案
git clone https://github.com/anomixer/a2gsemu-ia.git
cd a2gsemu-ia

# 2. 安裝依賴
npm install

# 3. 啟動伺服器
npm start

# 4. 開啟瀏覽器
# 訪問 http://localhost:3000
```

### Cloudflare Pages 部署
本專案已完整支援 Cloudflare Pages 部署，享受全球 CDN 加速。

Pages 配置（`wrangler.toml`、`_redirects`、`functions/`）位於**倉庫根目錄**，因此從根目錄部署：

```bash
# 手動部署 (在倉庫根目錄執行)
npm run deploy-pages
# 或
wrangler pages deploy . --project-name=a2gsemu-ia
```

**自動部署**: 推送到 `main` 分支會自動觸發 GitHub Actions（`.github/workflows/cf-deploy.yml`），無需手動操作。

**Cloudflare Pages 特色**:
- ✅ **全球 CDN** - 全球 300+ 資料中心加速
- ✅ **自動擴展** - 無需維護，自動處理流量
- ✅ **完整功能** - 支援所有 ZIP 檔案和代理功能
- ✅ **HTTPS** - 預設啟用安全連線
- ✅ **零成本** - 免費託管靜態網站

詳細部署說明請參考 `cf-deploy/cloudflare_deploy.md`

### Vercel 部署
```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### 傳統伺服器
```bash
# 使用 PM2 管理程序
npm install -g pm2
pm2 start server.js --name "a2gsemu-ia"
pm2 startup
pm2 save
```

---

## 🤝 貢獻指南

歡迎貢獻新遊戲、修復錯誤或改進功能！

### 添加新遊戲
1. 編輯 `games.js` 添加遊戲資料
2. 確保遊戲檔案可正常存取
3. 添加適當的截圖和描述
4. 測試遊戲是否正常運行

### 報告問題
- 使用 [GitHub Issues](https://github.com/anomixer/a2gsemu-ia/issues)
- 提供詳細的錯誤資訊和重現步驟
- 包含瀏覽器版本和作業系統資訊

### 提交 Pull Request
1. Fork 專案
2. 創建功能分支
3. 提交變更
4. 創建 Pull Request

---

## 📄 授權條款

本專案採用 [MIT License](LICENSE) 授權。

### 第三方資源
- **遊戲檔案** - 來自 Internet Archive，遵循各自的授權條款
- **Emularity** - Internet Archive 開源模擬器框架
- **MAME** - 多重街機模擬器，GPL 授權

---

## 🙏 致謝

- **Internet Archive** - 提供珍貴的遊戲保存服務
- **MAME 團隊** - 優秀的模擬器引擎
- **Emularity 專案** - 讓瀏覽器模擬成為可能
- **Apple** - 創造了經典的 Apple IIgs 電腦
- **遊戲開發者們** - 創作了這些永恆的經典

---

## 📞 聯絡資訊

- **GitHub**: [anomixer/a2gsemu-ia](https://github.com/anomixer/a2gsemu-ia)
- **Issues**: [回報問題](https://github.com/anomixer/a2gsemu-ia/issues)
- **Discussions**: [討論區](https://github.com/anomixer/a2gsemu-ia/discussions)

---

<div align="center">

**🎮 享受經典 Apple IIgs 遊戲的樂趣！ 🎮**

Made with ❤️ by [anomixer](https://github.com/anomixer)

</div>
