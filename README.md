# Sora · Downloads / ダウンロード / 版本下载

**[2.7.2 · SoraSoft.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.2/SoraSoft.exe)**　｜　[SHA-256](https://github.com/Shu-Yuuya/SoraNeko/blob/downloads/SHA256SUMS)　｜　[ソース / 最新源码](https://github.com/Shu-Yuuya/SoraNeko)

Windows では EXE を保存し、Edge または Chrome が使える PC で起動します。ファイルはコード署名されていません。各版のソースはメインページの一覧から取得できます。

Windows 用户可直接下载 EXE，在有 Edge 或 Chrome 的电脑上打开。文件未做代码签名。各版源码见仓库首页的版本记录。可用 PowerShell 的 `Get-FileHash .\SoraSoft.exe -Algorithm SHA256` 核对文件。

| 版 | Windows | 変更点 | 更新内容 |
|---|---|---|---|
| 2.7.2 | [SoraSoft.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.2/SoraSoft.exe) | 頭をなでた時と食後の鳴き声の冒頭ノイズを低減 | 降低摸头和饭后猫叫的起始杂音，调整口型同步 |
| 2.7.1 | [SoraKuro.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.1/SoraKuro.exe) | 黒ねこちゃんに改名。食事音を 15% 下げた版 | 更名小黑猫，咂嘴音量降低 15% |
| 2.7 | [SoraLantern.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7/SoraLantern.exe) | ブリティッシュショートヘアを提灯ねこに交代 | 灯笼猫替换蓝猫，重绘猫爪 |
| 2.6 | [SoraPurr.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.6/SoraPurr.exe) | 吹き出しを表示専用に変更。食後の鳴き声を追加 | 只读气泡与饭后猫叫 |
| 2.5 | [SoraCozy.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.5/SoraCozy.exe) | 吹き出しとステレオの食事音 | 互动气泡与立体声进食音效 |
| 2.4 | [SoraBites.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.4/SoraBites.exe) | マウスでスプーンを移動。食事音を実録に変更 | 手动投喂与真实进食声 |
| 2.3 | [SoraSnack.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.3/SoraSnack.exe) | スプーンでのおやつとピアノ曲 | 勺子投喂与钢琴配乐 |
| 2.2 | [SoraFlip.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.2/SoraFlip.exe) | バク宙の踏み切りと着地を調整 | 后空翻蓄力与落地缓冲 |
| 2.1 | [SoraFine.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.1/SoraFine.exe) | 3 種の猫と日中切り替え | 三种猫与中日双语 |

## 試作版 / 早期原型

- [SoraPrototypes.tar.xz](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/prototypes/SoraPrototypes.tar.xz) · 13 HTML files. Extract first with `tar -xf SoraPrototypes.tar.xz`, then open the individual pages.
- [Sora.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/prototypes/Sora.exe) · [SoraCat.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/prototypes/SoraCat.exe) · Early Windows / WebView2 builds. The second executable contains SoraBilingual.html. These two prototypes are kept for reference.

| Stage | Files |
|---|---|
| Model and rig | Sora, SoraRig |
| Touch and play | SoraTouch, SoraPlay |
| Sound and lip sync | SoraVoice, SoraReal, SoraSync, SoraMeow |
| Early Windows pages | SoraWebView, SoraBilingual |
| Gestures, repeated sounds and coats | SoraTrick, SoraFlow, SoraBreeds |

[HTML SHA-256](https://github.com/Shu-Yuuya/SoraNeko/blob/downloads/HTML-SHA256SUMS) · The HTML rebuilt from each 2.x snapshot matches the page embedded in the corresponding archived Windows executable. Recompiling the wrapper can produce a different EXE checksum.
