# 香港山峰辨認 · Hong Kong Peak Identifier

**▶ 開啟 App / Open the app: https://dixonary-muse.github.io/hk-peak-identifier/**

用手機相機影住座山，根據你嘅 GPS 位置同指南針方向，即刻知佢叫咩名。收錄 245 座香港山峰，唔使安裝，手機瀏覽器直接開就用得；亦可以安裝做 PWA，離線都開到山峰目錄。

Point your phone camera at a mountain and learn its name, from your GPS position and compass heading. Covers 245 Hong Kong peaks. No installation needed — just open it in your phone browser; it can also be installed as a PWA with the peak catalogue cached for offline use.

## 功能 · Features

- **即時辨認**：相機畫面疊加山名、高度、距離標籤，畫面中央最接近嗰座有判斷卡（好可能／可能係呢座）
- **一鍵校準**：中央十字對正一座肯定嘅山頂，撳一下自動計返指南針偏差；亦可手動 −1°／＋1°
- **搜尋山峰導向**：中英文搜尋，箭嘴話你知向左／向右轉幾多度先對正
- **凍結畫面**、**鏡頭變焦**（部機支援先有，唔支援會講明）、**只顯示名山／最低高度篩選**
- **預計山脊線**：載入地形高度數據，畫出應該見到嘅山脊輪廓，同真山脊對齊就知認啱
- **太陽位置**：太陽而家方位／仰角，連日出日落時間同方位（裝置內計算）
- **天文台能見度**：香港天文台開放數據，標明數據時間；能見度低會提醒遠山可能睇唔到
- **全景掃描**：轉一圈收集中央對正過嘅山，出清單複製／分享
- **語音讀名**：中央對正邊座就讀出山名（廣東話／英文）
- **影低畫面**連標籤儲存／分享；手動模式（預設觀景點）同揀相片（讀 EXIF 位置）做後備
- **中英文介面**、**字體大小**小／中／大、**使用說明**；設定記喺呢部裝置，語言同字體選擇同其他 Dixonary GitHub 小工具共用
- **PWA**：可安裝到主畫面，山峰目錄離線可用（能見度同地形數據需要網絡，唔會顯示過期數據）

- **Live identification**: peak name, height and distance labels over the camera view, with a confidence card for the peak closest to the centre
- **One-tap calibration**: centre the crosshair on a summit you are sure of and tap once to fix compass offset; manual −1°/+1° too
- **Peak search with guidance**: search in Chinese or English; an arrow tells you how far to turn left or right
- **Freeze frame**, **camera zoom** (when the device supports it, and it says so when it does not), **famous-peaks-only / minimum-height filters**
- **Expected skyline**: terrain elevation data draws the ridge outline you should see, to align with the real ridge
- **Sun position**: current sun azimuth/elevation plus sunrise/sunset times and azimuths, computed on-device
- **Observatory visibility**: Hong Kong Observatory open data with its data time; warns when distant peaks may not be visible
- **Panorama scan**: turn 360° to collect centred peaks into a list you can copy or share
- **Voice readout**: speaks the centred peak's name (Cantonese / English)
- **Capture the view** with labels to save/share; manual viewpoint mode and photo (EXIF) mode as fallbacks
- **Chinese/English UI**, **font size** small/medium/large, **Help guide**; settings remembered on this device, with language and font-size choices shared with the other Dixonary GitHub mini apps
- **PWA**: installable to the home screen, peak catalogue works offline (visibility and terrain need a connection and are never shown stale)

## 備註 · Notes

- 呢個 app **唔係影像辨認**：佢係用你嘅位置、指南針方向同 245 座山嘅山頂座標做幾何計算，標籤同山脊線都係估計，大廈、樹木遮擋同指南針誤差會影響準確度
- 相機畫面、定位同方向只喺你部裝置處理，唔會上載；山脊線同能見度只下載公開數據，唔會傳送你嘅位置
- 232 座山有英文名；13 座查唔到可靠英文名，英文模式顯示中文名

- This is **not image recognition**: labels and the skyline are geometric estimates from your position, compass heading and 245 summit coordinates; buildings, trees and compass error affect accuracy
- Camera view, location and heading are processed only on your device and never uploaded; skyline and visibility only download public data, your position is never sent
- 232 peaks have English names; 13 have no verifiable English name and show Chinese in English mode

## 技術 · Tech

檔案結構：`index.html` + `assets/style.css` + `assets/app.js` + `manifest.webmanifest` + `sw.js`，瀏覽器會平行載入，經 GitHub Pages 發布，純瀏覽器運行。山峰名稱同高度來自維基百科《香港山峰》列表，山頂座標同英文名經 OpenStreetMap 核對；地形數據來自 AWS terrarium 瓦片；能見度來自香港天文台開放數據。

File structure: `index.html` + `assets/style.css` + `assets/app.js` + `manifest.webmanifest` + `sw.js`, loaded in parallel by the browser. Hosted on GitHub Pages, running entirely in the browser. Peak names and heights from the Wikipedia list of Hong Kong peaks, summit coordinates and English names checked against OpenStreetMap; terrain from AWS terrarium tiles; visibility from Hong Kong Observatory open data.

> Published `assets/app.js` and `assets/style.css` are minified for faster loading; the `source` branch holds the readable code. 發布版 JS/CSS 已 minify，載入更快；`source` branch 有可讀源碼。
