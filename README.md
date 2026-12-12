# TTNomads 官方形象網站

靜態官網，對應網域 **ttnomads.tw**。

- 中文首頁：`index.html`
- 英文首頁：`en.html`
- 臺東數位遊牧地圖：`map.html`／`map.en.html`

## 內容來源

- 社群動態：[ttnomads.circle.so/feed](https://ttnomads.circle.so/feed)
- 地圖：[Circle 地圖頁](https://ttnomads.circle.so/c/resources/ttnomads-map) 與公開 Google My Maps `mid=1jiU-gH4iF7e913fadDFio1Cg6OPjoEw`
- 品牌語氣：Instagram [@tt.nomads](https://www.instagram.com/tt.nomads/)（Taitung Digital Nomads／Work from nature／Connect with locals）
- 色票取自社群代表照片的太平洋藍，不是另做一套觀光廣告風

地圖清單資料在 `data/map.json`，由公開 KML 匯出。標記數 155、不重複據點 92、四個圖層，與 2026-12-04 匯出結果一致。

## 本機

```bash
python3 -m http.server 4173
```

開 <http://127.0.0.1:4173/>。

## 部署

尚未綁定正式網域。`ttnomads.tw` 目前無法連線。本 repo 可接到 GitHub Pages 或既有主機，**上線前需 KK 核准**。

## 照片授權

- `photos/terrace-pacific.jpg`、`coast-palm.jpg`、`coffee-market.png`、`tdn-fukuoka.png`：TTNomads Circle 公開素材
- `photos/sanxiantai.jpg`：Bernard Gagnon，CC BY-SA 3.0，Wikimedia Commons
- `photos/dulan.jpg`、`photos/luye.jpg`：Wikimedia Commons，CC BY-SA 3.0
