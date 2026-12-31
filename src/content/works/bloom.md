---
description: 好きなAIキャラクターをつくって、話して深める日記アプリ
links:
  - { name: BLOOM, url: 'https://www.bloom-diary.com/' }
image: bloom
intro: つくったきっかけ
built: AIに人格を持たせられる日記アプリです。自分でつくったキャラクターが、過去の日記も参照してコメントしてくれます。Web版に加えて、Androidアプリも作りました。
pointsTitle: ポイント
points:
  - title: 好きなキャラクターをつくれる。
    text: 名前、役割、口調、AIへの指示、画像を自分で決められます。はじめから用意したキャラクターも選べます。
  - title: 過去の日記も参照して、コメントする。
    text: 今日の内容に近い過去の日記を意味で探し、つながりや変化に触れて返します。
  - title: 書く時間を知らせる。
    text: Androidアプリでは、自分で決めた時刻に毎日通知が届きます。
  - title: 日記の画面を、Webとアプリで共通にする。
    text: ログインと通知はアプリ専用に作り、日記の画面はWeb版と同じものを使います。直した内容が両方に届きます。
flow:
  - { name: 日記, text: 今日のことを書く }
  - { name: 数値化, text: 日記の意味を数値にする }
  - { name: 検索, text: 意味の近い過去の日記を探す }
  - { name: コメント, text: キャラクターの口調で返す }
  - { name: 会話, text: 続けて話して深める }
tech:
  - { name: Gemini API, use: コメントの作成と、日記の意味の数値化 }
  - { name: Supabase（PostgreSQL、pgvector）, use: ログイン、日記の保存、意味の近い日記の検索 }
  - { name: Next.js, use: Web版の画面とAPI }
  - { name: React Native（Expo）, use: Androidアプリのログイン、通知、画面の表示 }
---

AIエージェントを活用したサービスを作りたい、と考えたのが始まりです。題材は、自分がなかなか続けられなかった日記にしました。書きっぱなしではなく、AIと話す形なら続けられると考えました。
