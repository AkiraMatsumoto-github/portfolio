---
description: ブラウザの中のAIが出題する、一人でできる水平思考クイズ
links:
  - { name: コード, url: 'https://github.com/AkiraMatsumoto-github/lateralquiz' }
image: lateralquiz
intro: 試したかったこと
built: AIのメイドに質問を重ねて真相を当てる、一人でできる水平思考クイズです。難易度3段階で10問あります。
results:
  title: 試して分かったこと
  items:
    - { name: AIのパラメータ数, value: '40', unit: 億, text: ブラウザの中だけで、出題者役として動いた }
    - { name: 初回のダウンロード, value: '約2.4', unit: GB, text: 遊ぶ前に、AIのモデルを読み込む必要がある }
  note: 質問への答えや、正解の判定を間違えることがあります。
pointsTitle: ポイント
points:
  - title: AIが答えるときに、通信しない。
    text: 読み込んだAIがブラウザの中で動きます。APIキーも、遊ぶたびの料金も要りません。
  - title: 意味で正解を決める。
    text: 言い回しが違っても、真相の核心を突いていれば正解にします。
  - title: 考えている間も、画面が止まらない。
    text: 重い計算を裏に分け、返事はできた分から表示します。
flow:
  - { name: 質問, text: 気になることを聞く }
  - { name: 指示, text: 問題と真相を添えてAIに渡す }
  - { name: 推論, text: ブラウザの中のAIが考える }
  - { name: 返事, text: はい、いいえ、正解で答える }
tech:
  - { name: WebGPU、WebLLM, use: ブラウザの中でAIを動かす }
  - { name: Qwen3.5-4B, use: 質問への回答と、正解の判定 }
  - { name: Web Worker, use: 画面を止めないための処理の分離 }
  - { name: React、TypeScript, use: 画面 }
comment: LLMのAPIサーバーと通信せずとも、WebGPUだけでAIがどこまで動くのかを試すために作成しました。結果、軽量モデルではまだまだ正確な判定が行えず、モデルの進化を待って再挑戦予定です。
---

サーバーのAIを使わず、ブラウザの中だけで動かすAIは、どこまで使えるのか。答えが「はい」「いいえ」に絞られ、文脈の理解も要る「ウミガメのスープ」の出題者役で試しました。
