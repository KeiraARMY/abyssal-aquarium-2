# ABYSSAL ARCHIVE｜深淵觀測站

一個以深海生物為主題的四頁式 RWD 知識網站。魚類主視覺採用使用者提供的三張參考插畫，並整合為網站素材；搭配 SVG 聲納脈衝動畫與 CSS 動態效果。

## 網站頁面
- `index.html`：入口首頁、物種索引、互動深度掃描器
- `anglerfish.html`：鮟鱇魚知識介紹
- `viperfish.html`：毒蛇魚知識介紹
- `barreleye.html`：管眼魚知識介紹

## 技術內容
- RWD：CSS Grid / Flexbox / media queries
- SVG：首頁與三個物種頁均有聲納脈衝／掃描線動畫；搭配 CSS 動態效果
- JavaScript：手機導覽選單、閱讀進度條、滾動淡入、深度互動控制器、物種觀察模式
- 共用樣式：`style.css`
- 共用互動：`script.js`
- 無需安裝套件或建置工具，使用純 HTML / CSS / JavaScript

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可。建議使用 VS Code 的 Live Server 預覽。

## 部署到 GitHub Pages
1. 在 GitHub 建立一個新的公開 repository。
2. 將本資料夾中的所有檔案與 `assets` 資料夾完整上傳到 repository 根目錄。
3. 進入 repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 中選擇 **Deploy from a branch**。
5. Branch 選 `main`，資料夾選 `/(root)`，按下 Save。
6. 等待 GitHub Pages 完成部署後，網址通常會是 `https://你的帳號.github.io/你的repository名稱/`。

請確認四個 HTML 頁面、`style.css`、`script.js` 與 `assets` 資料夾都在同一層目錄結構中，不要只上傳首頁。

## 內容參考資料
- MBARI — Deep-sea anglerfish: https://www.mbari.org/animal/deep-sea-anglerfish/
- Smithsonian Ocean — Anglerfish Lure Prey Throughout the Ocean: https://ocean.si.edu/ocean-life/fish/anglerfish-lure-prey-throughout-ocean
- Australian Museum — Sloane's Viperfish: https://australian.museum/learn/animals/fishes/sloanes-viperfish-chauliodus-sloani/
- Woods Hole Oceanographic Institution — Sloane's Viperfish: https://www.whoi.edu/ocean-learning-hub/ocean-facts/sloanes-viperfish/
- MBARI — Barreleye Fish: https://www.mbari.org/animal/barreleye-fish/
- Monterey Bay Aquarium — Barreleye: https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/barreleye
