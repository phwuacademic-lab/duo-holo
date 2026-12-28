# 真南人課堂（小班雲端版・Google）1.2.1 下載

截圖就能出題的課堂互動工具。學生用手機掃 QR Code 作答，不用裝 App。

改作自李俊儀老師的 [SOIL Class](https://github.com/chunyifish/SOIL-Class)。學校教學與非商業使用免費，不可販售；轉分享時請保留李俊儀老師的署名、專案來源和 `LICENSE.txt` 全文。補習班、企業等營利機構使用，需先取得李俊儀老師的書面授權。

想先看看怎麼用：[老師端解說](https://phwuacademic-lab.github.io/duo-holo/class/demo.html?guide=teacher)、[學生端解說](https://phwuacademic-lab.github.io/duo-holo/class/demo.html?guide=student)、[自己試玩](https://phwuacademic-lab.github.io/duo-holo/class/demo.html)

## 下載哪一個

| 電腦 | 檔案 |
| --- | --- |
| Windows（64 位元） | `ZhenNanRen-Class-Google-Windows-1.2.1.zip` |
| Mac（macOS 11 以上） | `ZhenNanRen-Class-Google-Mac-1.2.1.tar.xz` |

Mac 版是給 Intel 晶片做的。M 系列晶片的 Mac 需要 Rosetta，第一次開啟時系統若詢問，請按「安裝」。

## Windows 安裝

1. 在 zip 上按右鍵，選「解壓縮全部」。不要直接在 zip 裡執行。
2. 雙擊 `Zhennanren-Class-Google-1.2.1.exe`。不用安裝，第一次開啟會比較慢。
3. 如果出現「Windows 已保護您的電腦」，按「其他資訊」，再按「仍要執行」。

出現這個警告，是因為程式沒有購買微軟認可的簽章。請確認檔案是從這一頁下載的，再繼續。學校電腦如果沒有「仍要執行」，請找資訊組協助。

## Mac 安裝

> **這個 Mac 版還沒有在真的 Mac 上試過**，包括解壓縮、開啟和截圖。請先在上課前試一次；遇到問題，請把錯誤訊息告訴提供下載的老師。

1. 雙擊下載的 `.tar.xz` 檔解開，把「真南人課堂Google雲端版」拖進「應用程式」。解不開的話，看下面的替代作法。
2. 雙擊開啟。如果系統說無法驗證開發者，先關掉那個視窗。
3. 打開「系統設定 → 隱私權與安全性」，往下捲，在這個程式旁邊按「強制打開」，輸入 Mac 密碼。
4. 第一次截圖出題前，到「系統設定 → 隱私權與安全性 → 螢幕錄製」打開這個程式的開關，再重新開啟程式。沒有開的話，只會截到桌布。

### 雙擊解不開時

打開「終端機」（在「應用程式 → 工具程式」裡），貼上這一行，按 Enter：

```
cd ~/Downloads && tar -xf ZhenNanRen-Class-Google-Mac-1.2.1.tar.xz
```

完成後，程式會出現在「下載項目」資料夾，再從步驟 1 的「拖進應用程式」接著做。如果檔案不在「下載項目」，請先把它移過去。

### 為什麼會出現警告

出現這個警告，是因為程式沒有經過 Apple 公證。請確認檔案是從這一頁下載的，再繼續。

## 第一次要先設定

每位老師都要用自己的 Google 帳號，準備自己的 Firebase（免費）。打開程式的「雲端設定」，照畫面上的六步做：

1. 建立 Firebase 專案
2. 建立 Realtime Database，選「鎖定模式」
3. 開啟「匿名」登入
4. 貼上 `firebaseConfig`
5. 把程式產生的安全規則**整份取代**原本的規則，再按「發布」
6. 按「測試連線」，看到「連線正常，可以開始上課了」就完成

**教師設定碼和安全規則裡有你的教師金鑰，不要傳給別人，也不要截圖公開。**

### AI 認題目（可以不設）

在「截圖後讓 AI 認題目」填自己的 Gemini 金鑰，程式會自動認出題目和選項。沒設定也能上課：截圖後點一種題型，題目就會送到學生手機。

使用 AI 時，截圖和學生的簡答會送到 Google。請避開學生姓名和成績。

## 使用時留意

- 請學生寫座號，不要寫全名。
- 按「下課」或關閉程式，會刪除整堂課的名單、題目、截圖和作答。
- Firebase 免費方案同時最多 100 個連線，老師的電腦也算一個。

## 檔案驗證（SHA-256）

```
7a4b0134372ee19791543f6fdd51f05a7581448d3d27d285ba13945edb295cf1  ZhenNanRen-Class-Google-Windows-1.2.1.zip
6012bb845284415479d8598a84897ff921ebc7b97b44a26f2755cbc8d9135334  ZhenNanRen-Class-Google-Mac-1.2.1.tar.xz
```
