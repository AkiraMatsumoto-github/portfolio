---
description: 米政府機関などの最新の脆弱性データで、Webサイトを簡易チェックするChrome拡張
links:
  - { name: コード, url: 'https://github.com/AkiraMatsumoto-github/site-vuln-checker' }
image: svc
intro: 試したかったこと
built: 開いているWordPressサイトの部品とバージョンを推定し、公開されている脆弱性の情報と照らして、直したほうがよいものを示すChrome拡張です。
results:
  title: データの規模
  items:
    - { name: 調べられる弱点, value: '8,168', unit: 件, text: 2026年12月。毎日更新 }
    - { name: 組み合わせたデータ, value: '3', unit: 種類, text: 弱点の情報、悪用の実績、悪用の予測 }
pointsTitle: ポイント
points:
  - title: 開いているサイトを、その場で調べる。
    text: 見ているページのまま、危険度を5段階で示します。URLを入力する必要はありません。
  - title: 脆弱性のデータを、毎日更新する。
    text: アメリカの政府機関（NIST、CISA）などが公開するデータを集め、増えた分や変わった分を取り込みます。
  - title: 見ているサイトのURLを、外へ送らない。
    text: 照らし合わせは、パソコンの中で行います。
  - title: 分からないものを「安全」と言わない。
    text: バージョンが分からないときは「不明」と出します。
flow:
  - { name: 収集, text: 脆弱性のデータを毎日集める }
  - { name: 整理, text: 影響するバージョンを読み取る }
  - { name: 推定, text: サイトの部品と版を見分ける }
  - { name: 照合, text: パソコンの中で照らし合わせる }
  - { name: 表示, text: 危険度を5段階で示す }
tech:
  - { name: Chrome拡張（Manifest V3）, use: 部品の推定、照合、表示 }
  - { name: Python、GitHub Actions, use: 脆弱性のデータの収集と、毎日の更新 }
  - { name: NVD、CISA KEV, use: 弱点の情報と、悪用の実績（アメリカの政府機関） }
  - { name: EPSS, use: 悪用の予測（国際団体のFIRST） }
comment: サイバーインシデントが増加する昨今の状況下において、専門家でなくてもボタン1つで脆弱性を簡易チェックできるツールを作りました。米政府機関の脆弱性DBを使うことにより、最新の脅威も検知することが可能となっています。
---

古いまま使われているサイトの脆弱性は、世の中で問題になり続けています。専門家でなくても、ボタン1つで確かめられるツールは作れるのかを試しました。
