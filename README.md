# Sora 2.6 ｜ 3D 猫ふれあいアプリ

「おやつ」を選択し、マウスや指でスプーンを口元へ運んでください。離すと次の一口を待ちます。3口でおかわり。終了は「スプーンをしまう」または Esc です。

点击投喂，移动鼠标或触屏拖动勺子。送到嘴边稍停，移开就暂停。每三口自动补充，点击收起勺子或按 Esc 退出。

左侧气泡仅显示提示。每吃完一勺，最后一口咀嚼声结束后会轻叫一声。左の吹き出しは表示専用です。スプーン一杯を食べ終わると一度鳴きます。

[Cat Eating Wet Food, Close Perspective](https://freesound.org/people/HECKFRICKER/sounds/753525/) · HECKFRICKER, CC0. Nine clips from the HQ MP3 preview, 44.1 kHz stereo, filtered with fades and stereo-linked gain control. See modeling/feeding.py. Music unchanged.

WebGL と Web Audio API を使った、オフラインで動作する日中二言語の試作アプリです。
ブラウザー上の処理は JavaScript、Windows 用の起動プログラムは C#、モデル生成は Python で実装しています。制作には生成 AI（ChatGPT / Codex）を使用しました。

## ビルド方法

ZIP を解凍し、build.py があるフォルダーで以下を実行してください。Python 3.12 で動作確認済みです。モデルと音声は同梱しているので、通常のビルドには Python の標準ライブラリだけで足ります。

1. 「python build.py」を実行します。Windows で python が見つからない場合は「py build.py」をお試しください。
2. 「dist/SoraPurr.html」を WebGL が使える Edge または Chrome で開きます。src/index.html はビルド用のテンプレートです。
3. Windows 用 EXE も作る場合は「python build.py --exe」を実行します。.NET Framework 4.x の csc.exe を使います。出力先は dist/SoraPurr.exe です。

左上で猫種、右上で言語を選択できます。ドラッグで視点を回転、ホイールで拡大・縮小します。音声は最初の操作後に有効になります。右上の設定から骨格を表示できます。

## コードの読み方

- src/index.html と src/style.css　画面構成とレイアウト
- src/game.js　ゲーム本体。音楽は mixMusic、投喂（おやつ）は drawSnack と updateMeal、咀嚼音と口元のタイミングは updateMeal で調整できます。

バク宙の動作は src/game.js の flipState、placeFlight、flipJoint、supportLeg で調整できます。GLB 自体のアニメーションには含まれません。ビルド後に node tests/motion.cjs を実行すると全猫種の座標を検証できます。

- assets/models　猫 3 種と手 2 種の GLB。骨格や頂点レイアウトをコードから参照するため、任意の GLB への置き換えには調整が必要です。
- assets/audio　モノラル 24 kHz、16 bit PCM の WAV。build.py が音声データ部分を取り出して埋め込みます。
- windows/Sora.cs　HTML を展開し、Edge、Chrome、既定の関連付けの順に起動を試みます。ブラウザー本体は同梱していません。展開先は %LOCALAPPDATA% の SoraCat/Purr-2.6 です。言語などの設定はブラウザーの localStorage に保存されます。

## モデルの再生成（任意）

Python 3.12 の仮想環境で以下を実行します。

    python -m pip install -r modeling/requirements.txt
    python modeling/generate.py

01 で形状を作成し、02 で骨格とウェイトを設定、03 で表情とアニメーションを追加します。04 は猫種別の形状、配色、メッシュ細分化、05 は手のモデリングです。出力先は dist/models です。同梱モデルとバイト単位で比較し、結果を表示します。変更したモデルを使用する場合は assets/models の該当ファイルを更新して再ビルドしてください。

## 検証

ビルド後、Node.js があれば「node tests/smoke.cjs」で猫種の切り替え、翻訳、連続再生、バク宙などを模擬環境で確認できます。実機の映像や音質を評価するテストは含みません。
配布版 HTML の SHA-256 は 4fd2bacc0e503464645f91efbd9d968533fb0296e7b18ca65a11add79b561921 です。EXE はビルド環境等によりバイナリが異なる場合があります。

## 音声素材とクレジット

配布版で使用した加工済みの音声を収録しています。元の録音ファイルと加工前の作業履歴は含みません。

- [Felis silvestris catus meows](https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus_meows.ogg) ／ Tobias Puderer
- [Meow](https://commons.wikimedia.org/wiki/File:Meow.ogg) ／ Dan Crosby（Dcrosby）
- 上記の鳴き声には切り出し、フィルター処理、リサンプリング、音量調整を施しています。加工した鳴き声は [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) です。
- [Purring cat](https://commons.wikimedia.org/wiki/File:Purring_cat.oga) ／ Mysid、パブリックドメイン。フィルター処理とクロスフェードを行っています。

音声素材のクレジットはアプリ内にも記載しています。この資料ではソースコード全体の再配布ライセンスを指定していません。
