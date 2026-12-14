# Sora · 小空陪伴

**[Windows 版をダウンロード · 下载 SoraSoft.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.2/SoraSoft.exe)**　｜　[全バージョン / 历史版本](https://github.com/Shu-Yuuya/SoraNeko/tree/downloads)　｜　[SHA-256](https://github.com/Shu-Yuuya/SoraNeko/blob/downloads/SHA256SUMS)

小空と少し遊んでいきませんか？　マウスで頭をなでたり、スプーンでサーモンをあげたりできる、日中二言語の小さな 3D アプリです。バク宙もできます。

一款可以离线运行的 3D 猫咪陪伴小游戏。选一只伯曼猫、小黑猫或橘白美短，摸摸头、玩逗猫棒，或者看看它的后空翻。项目采用 vibe coding 方式制作，也是一次 GPT-6.3 的开发能力测试。

![黒ねこちゃん · 小黑猫的三视角模型预览](docs/black-cat.png)

## 遊び方 / 怎么玩

| 日本語 | 中文 |
|---|---|
| Windows では上の EXE を保存して起動します。Edge または Chrome を推奨します。 | Windows 下载上方 EXE 后直接运行，建议安装 Edge 或 Chrome。 |
| 頭・あご・前足をタッチ。背景をドラッグして回転、ホイールで拡大・縮小できます。 | 点头、下巴或前爪进行互动。拖动空白区域旋转视角，用滚轮缩放。 |
| おやつはスプーンを口元で少し止めます。離すと次の一口を待ち、3 口食べると鳴きます。 | 把勺子移到嘴边稍停，移开就暂停。每吃完三口会轻叫一声。按 Esc 收起勺子。 |
| 猫じゃらしは前足の近くで動かしてみてください。 | 把绒球移动到前爪附近，看看它能抓到几次。 |
| 音は最初の操作後に流れます。音楽の音量は設定から調整できます。 | 首次互动后播放声音。音乐有独立开关，音量在设置里调整。 |

EXE は未署名です。配布ファイルは [チェックサム一覧](https://github.com/Shu-Yuuya/SoraNeko/blob/downloads/SHA256SUMS) と照合できます。Windows 启动器会在本机解压内嵌页面并调用浏览器，未做代码签名。可在 PowerShell 执行 `Get-FileHash .\SoraSoft.exe -Algorithm SHA256` 核对下载文件。

## ソースから実行 / 从源码运行

Python 3.12 で確認しています。モデルと音声は同梱済みです。普通のビルドには Python の標準ライブラリだけを使います。

```sh
python build.py
```

用支持 WebGL 的浏览器打开 `dist/SoraSoft.html`。双击源码目录里的 `src/index.html` 无法加载内嵌资源。生成 Windows 版需要 .NET Framework 4.x 的 C# 编译器。

```powershell
python build.py --exe
node tests/smoke.cjs
node tests/motion.cjs
```

Node.js はテスト時に使います。模擬環境での表情・音声・操作のテストと、3 種類のバク宙の軌道チェックを行います。実機の映像や音質は別途ご確認ください。

| ファイル / 文件 | 内容 |
|---|---|
| [src/game.js](src/game.js) | WebGL、骨骼动画、表情、投喂、音频同步与互动逻辑 |
| [src/index.html](src/index.html) · [src/style.css](src/style.css) | 页面模板和样式 |
| [assets/models](assets/models) · [assets/audio](assets/audio) | 内置 GLB 模型和音效。小黑猫保留内部文件名 Lantern.glb |
| [modeling](modeling) | Python 模型和音频生成脚本 |
| [windows/Sora.cs](windows/Sora.cs) | Windows 启动器 |

モデルの再生成は任意です。`python -m pip install -r modeling/requirements.txt` のあと、`python modeling/generate.py` を実行すると、`dist/models` に出力されます。小黑猫的头部、眼睛、披风与流苏由 [06_lantern.py](modeling/06_lantern.py) 生成。

![小黑猫的表情与视线变化](docs/expressions.png)

## バージョン / 版本记录

| 版 | Windows | ソース / 源码 | 変更点 | 更新内容 |
|---|---|---|---|---|
| 2.7.2 | [SoraSoft.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.2/SoraSoft.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/1ee4f253091c1fbe4df563977d1a06edc036311d) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/1ee4f253091c1fbe4df563977d1a06edc036311d.zip) | 頭をなでた時と食後の鳴き声の冒頭ノイズを低減 | 降低摸头和饭后猫叫的起始杂音，调整口型同步 |
| 2.7.1 | [SoraKuro.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7.1/SoraKuro.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/824e2e9ed1817fcbd546ab723913e08696af6c7a) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/824e2e9ed1817fcbd546ab723913e08696af6c7a.zip) | 黒ねこちゃんに改名。食事音を 15% 下げた版 | 更名小黑猫，咂嘴音量降低 15% |
| 2.7 | [SoraLantern.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.7/SoraLantern.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/ef6d4f1f7c55000c5620f268f90ce8a910156d19) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/ef6d4f1f7c55000c5620f268f90ce8a910156d19.zip) | ブリティッシュショートヘアを提灯ねこに交代 | 灯笼猫替换蓝猫，重绘猫爪 |
| 2.6 | [SoraPurr.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.6/SoraPurr.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/0518e909b4bbf5d93cc450500913911e97fde0ed) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/0518e909b4bbf5d93cc450500913911e97fde0ed.zip) | 吹き出しを表示専用に変更。食後の鳴き声を追加 | 只读气泡与饭后猫叫 |
| 2.5 | [SoraCozy.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.5/SoraCozy.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/19292bd027b307ad4bc6e5f8b0bbf0bf2979c3f8) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/19292bd027b307ad4bc6e5f8b0bbf0bf2979c3f8.zip) | 吹き出しとステレオの食事音 | 互动气泡与立体声进食音效 |
| 2.4 | [SoraBites.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.4/SoraBites.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/fa7b867e608da4541430abc8fad9c10f118b6d03) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/fa7b867e608da4541430abc8fad9c10f118b6d03.zip) | マウスでスプーンを移動。食事音を実録に変更 | 手动投喂与真实进食声 |
| 2.3 | [SoraSnack.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.3/SoraSnack.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/6677bf2d410c3c6e65d18d5a2218d2d2ee92c6bb) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/6677bf2d410c3c6e65d18d5a2218d2d2ee92c6bb.zip) | スプーンでのおやつとピアノ曲 | 勺子投喂与钢琴配乐 |
| 2.2 | [SoraFlip.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.2/SoraFlip.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/bc436dddf84e5b152c8f8d13f01f2d3acf8bd543) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/bc436dddf84e5b152c8f8d13f01f2d3acf8bd543.zip) | バク宙の踏み切りと着地を調整 | 后空翻蓄力与落地缓冲 |
| 2.1 | [SoraFine.exe](https://github.com/Shu-Yuuya/SoraNeko/raw/refs/heads/downloads/windows/2.1/SoraFine.exe) | [code](https://github.com/Shu-Yuuya/SoraNeko/tree/2e368e7b962ac6d246aba2a16298ee18dd100813) · [ZIP](https://github.com/Shu-Yuuya/SoraNeko/archive/2e368e7b962ac6d246aba2a16298ee18dd100813.zip) | 3 種の猫と日中切り替え | 三种猫与中日双语 |

[初期試作版 / 早期原型](https://github.com/Shu-Yuuya/SoraNeko/tree/downloads/prototypes) · [HTML SHA-256](https://github.com/Shu-Yuuya/SoraNeko/blob/downloads/HTML-SHA256SUMS)

## Credits / 素材说明

- [Felis silvestris catus meows](https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus_meows.ogg) — Tobias Puderer. [Meow](https://commons.wikimedia.org/wiki/File:Meow.ogg) — Dan Crosby (Dcrosby). 鳴き声は切り出し、フィルター処理、リサンプリング、音量調整を行い、改変版を [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) で配布しています。
- [Purring cat](https://commons.wikimedia.org/wiki/File:Purring_cat.oga) — Mysid, public domain. Filtered and crossfaded.
- [Cat Eating Wet Food, Close Perspective](https://freesound.org/people/HECKFRICKER/sounds/753525/) — HECKFRICKER, CC0. Nine edited stereo excerpts from the HQ preview. Sora 2.4 used [Cat eating noisily](https://commons.wikimedia.org/wiki/File:Cat_eating_noisily.ogg) by admin_phpbb, public domain.
- *Window Seat* — このアプリ用に制作したピアノ曲。参照 [modeling/audio.py](modeling/audio.py)。
- 小黑猫的造型参考了提供的插画，原图权利归原作者。模型由代码生成。此处列出的音频许可仅适用于相应素材。
- 制作には ChatGPT / Codex を使用しました。GPT-6.3 を試しながら、vibe coding で少しずつ育てたプロジェクトです。
