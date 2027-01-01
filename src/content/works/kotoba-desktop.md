---
description: ローカルAIで、音声入力をより正確にするWindows用アプリ
links:
  - { name: ダウンロード, url: 'https://github.com/AkiraMatsumoto-github/kotoba-desktop/releases/latest' }
  - { name: コード, url: 'https://github.com/AkiraMatsumoto-github/kotoba-desktop' }
image: kotoba
intro: つくったきっかけ
built: ショートカットキーを押して話すと、開いているアプリの入力欄に文字が入る、音声入力アプリです。Windows 11と、NVIDIAのGPU（メモリ4GB以上）で動きます。
results:
  title: 測った結果
  items:
    - { name: 文字誤り率, value: '1.8', unit: '%', text: 225本の音声での自前の評価 }
    - { name: 10秒の声の認識, value: '約0.2', unit: 秒, text: RTX 5060 Tiで測定 }
  table:
    caption: モデルごとの文字誤り率
    head: [モデル, 225本の認識時間, 文字誤り率]
    rows:
      - [kotoba-whisper v2.0, 41秒で認識, 3.6%]
      - [Whisper large-v3-turbo（採用）, 45秒で認識, 1.8%]
      - [Whisper large-v3, 95秒で認識, 1.5%]
pointsTitle: ポイント
points:
  - title: 声を外に出さない。
    text: 認識は、手元のパソコンの中のAIが行います。初回にモデル（約1.6GB）を読み込めば、あとはネットワークなしで使えます。
  - title: モデルは、測って選ぶ。
    text: 声や雑音などの条件を変えた音声で比べ、速さと正確さの釣り合いがよいものを採用しました。
  - title: 文字を崩さず渡す。
    text: 1文字ずつ打つと、順番が入れ替わることがあります。まとめて1回で貼り付ける方式にし、照合できた140回で崩れは0件でした。
  - title: よく間違える言葉を直せる。
    text: 正しい書き方を登録しておくと、次から自動で直ります。
tech:
  - { name: Whisper large-v3-turbo、faster-whisper, use: 日本語の音声認識 }
  - { name: CUDA, use: 手元のGPUでの高速な処理 }
  - { name: Python、Qt, use: 常駐アプリと画面 }
  - { name: Windows API, use: ショートカットキーと貼り付け }
comment: Windows標準の音声入力の精度が低かったため、自分で作りました。YouTube動画などを使って各モデルの文字認識率をテストし、当時最もコスパが良いモデルを選択しています。音声をテキスト化した後の入力も様々試し、WSL環境でも崩れることなく貼り付けが可能となっています。
---

パソコンに付いている音声入力では、思ったとおりの文字になりませんでした。声はクラウドへ送られ、考えながら少し黙ると止まってしまいます。
