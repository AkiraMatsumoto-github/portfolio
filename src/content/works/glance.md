---
description: 流入、SEO、SNSなどの複数の指標を、複数のサイト分まとめて見られる分析ツール
links:
  - { name: デモ, url: 'https://glance.crosia.jp/demo' }
  - { name: コード, url: 'https://github.com/AkiraMatsumoto-github/glance' }
image: glance
intro: つくったきっかけ
built: GA4、Search Console、Bing、Cloudflare、SNSの数字を、自分のデータベースに集める分析ツールです。流入、SEO、SNSなどの指標を、複数のサイト分まとめて1つの画面で見られます。
pointsTitle: ポイント
points:
  - title: 複数のサイトを、まとめて比べる。
    text: サイトごとの数字と合計を、同じ画面に並べます。サービスやサイトを切り替えて見て回る必要がありません。
  - title: 消えていく数字を残す。
    text: Search Consoleは16ヶ月、Bingの日ごとの数字は約98日より前を見られません。自分のデータベースに貯めて、その先も見られるようにします。
  - title: 待たせない。
    text: 貯めてある数字を先に見せ、足りない分だけを裏で取り込みます。
  - title: 預かる鍵を守る。
    text: 各サービスの鍵は暗号化して保存し、暗号化に使う鍵は別の場所に置きます。
flow:
  - { name: 接続, text: 5種類のサービスとつなぐ }
  - { name: 取り込み, text: まだない分だけを集める }
  - { name: 保存, text: 自分のデータベースに貯める }
  - { name: 集計, text: サイトと期間をそろえて計算する }
  - { name: 表示, text: 1つの画面で比べる }
tech:
  - { name: FastAPI、SQLAlchemy, use: 各サービスからの取り込みと集計 }
  - { name: PostgreSQL, use: 集めた数字の保存 }
  - { name: Next.js、React、Recharts, use: 画面とグラフ }
comment: これまではサイトの数値変化があった際にSearch Console、Cloudflare、GA4など色々なサイトを見ており、分析に時間がかかっていましたが、自分でこのサービスを使うことによってかなり効率化が進んでいます。SEO対策においては数値の変化などを捉える必要があるため、AIを使った数値分析を実行しやすい土台とする予定です。
---

複数のメディアを運営しているので、全部を横断して分析できる場所が欲しくて作りました。それまでは、GA4、Search Console、Bingの画面を、サイトの数だけ順に開いていました。
