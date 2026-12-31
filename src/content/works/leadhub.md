---
description: 業種ごとの数字で絞り込める、無料の営業リスト。全国の約27万事業所を掲載
links:
  - { name: LeadHub, url: 'https://leadhub-intrix.net/' }
image: leadhub
intro: どんなサービスか
results:
  title: データの規模
  items:
    - { name: 全国の事業所, value: '27.6', unit: 万, text: 2026年12月 }
    - { name: データソース, value: '20', unit: 種類, text: 政府の公開データなど }
pointsTitle: サービスのポイント
points:
  - title: 業界ごとの政府データを、1つにまとめる。
    text: 国土交通省、環境省、厚生労働省、税関などが別々に公開しているデータを、同じ形にそろえて集めています。
  - title: 業種ならではの項目で選べる。
    text: 運送会社なら保有車両数、港湾運送会社なら営業している港のように、業種ごとに見られる項目が変わります。
  - title: 同じ会社を見つけて結ぶ。
    text: 社名や住所の書き方の違いをそろえ、法人番号などを手がかりに結びます。同じ会社か判断できないものは、結びません。
  - title: 本社ではなく、事業所の単位で探せる。
    text: 実際に営業へ行く場所から選べます。
flow:
  - { name: 抽出, text: 'Excel、CSV、PDFなどからデータを取り出す' }
  - { name: 変換, text: 社名、住所、業種の書き方をそろえる }
  - { name: 名寄せ, text: 同じ会社のデータを結ぶ }
  - { name: 格納, text: 1つのデータベースにまとめる }
  - { name: 検索, text: 業種と地域で絞り込む }
tech:
  - { name: Python, use: 形式の違うデータの抽出、変換、格納（ETL） }
  - { name: PostgreSQL、PostGIS、pg_trgm, use: データの保存、位置の検索、似た文字の検索 }
  - { name: FastAPI, use: 条件に合う一覧と件数を画面に渡す }
  - { name: Next.js, use: 業種と地域ごとのページ }
---

全国の会社を、業種と地域で探せる無料のデータベースです。記事で業界を伝えるShiftシリーズに対して、こちらはデータで伝えます。
