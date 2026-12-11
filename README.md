# ⚙️ 工作經驗筆記站

> **About**：筆記 紀錄實務應用經驗 —— C#／.NET、Visual Studio、工具環境、運動控制與工程知識的 HTML 筆記，首頁分類卡片＋即時搜尋，以 GitHub Pages 發布。

網址：https://jzx0930.github.io/Visual-Studio-Windows-Forms-App-.NET-Framework-C-/

> 註：repo 名稱沿用早期的 WinForms 練習專案，現在內容是筆記站，裡面沒有 C# 程式碼。

## 分類
| 分類 | 內容 |
|---|---|
| 🧠 C# / .NET 觀念 | Delegate、Enum、建構／解構、同步／非同步、BackgroundWorker、Queue、DLL、Windows API、XML 註解、INI 等 |
| 🛠️ Visual Studio 操作 | 建立 DLL、跨專案表單、partial class、方案改名、雜項技巧 |
| 🧰 工具 / 環境 | 修改 SOP、CRC16、Sublime Text、NuGet、Python／pip 安裝 |
| ⚡ 雷射 / 運動控制 | 雷射加工與觸發、運動控制器建機與調機、韌體轉換、示波器、RS232/485 |
| 📘 工程知識 | 工程詞彙（PID、超越量、安定時間…）、工程英文、工作筆記 |
| 🦎 寵物養護 | 守宮養護筆記 |

## 網站功能
- 首頁：分類晶片快速跳轉、搜尋框即時過濾卡片。
- 筆記頁：章節點標題展開／收合、程式碼一鍵複製、圖片點擊放大、回頂按鈕。

## 檔案
| 位置 | 說明 |
|---|---|
| `index.html` | 首頁（分類卡片牆＋搜尋） |
| `index.css`、`index.js` | 所有頁面共用的樣式與腳本 |
| `*_note.html` 等 | 各篇筆記，每篇一個 HTML |
| `Engineering_Glossary/` | 工程詞彙子頁 |
| `image/` | 筆記用圖，依主題分子資料夾 |
| `old file/` | 舊版 css/js，已無頁面使用 |

## 新增一篇筆記
1. 複製一篇結構相近的筆記改名為 `<主題>_note.html`，保留引用 `index.css`、`index.js` 與「🏠 返回主頁」。
2. 在 `index.html` 對應分類加一張卡片，`data-search` 放中英關鍵字。
3. 手動更新首頁上寫死的數字：分類晶片數、分類篇數、Hero 統計。
4. 推上 `main`，GitHub Pages 自動發布。
