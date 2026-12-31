---
description: 物流、建設、次世代技術、金融の4分野で、業界の動きを伝える専門メディア
links:
  - { name: LogiShift, url: 'https://logishift.net/' }
  - { name: ConShift, url: 'https://conshift.net/' }
  - { name: TechShift, url: 'https://techshift.jp/' }
  - { name: FinShift, url: 'https://finshift.net/' }
intro: どんなサービスか
results:
  title: 月間PV
  items:
    - { name: LogiShift, age: 開設から12ヶ月, value: '4.2', unit: 万PV, text: 2026年12月 }
    - { name: ConShift, age: 開設から4ヶ月, value: '3.3', unit: 万PV, text: 2026年12月 }
pointsTitle: サービスのポイント
points:
  - title: ニュースだけで終わらない。
    text: LogiShiftでは、公的な統計を使った記事、省庁の新しい文書の解説、用語辞典、ツール紹介まで、1つのサイトで調べられます。掲載した記事をもとに、会社やツールごとの最新動向もAIでまとめています。
  - title: 収集から入稿まで自動で動く。
    text: ニュースを集め、重要度を採点し、選んだものだけを調べて記事にします。
  - title: AIを複数回動かして、品質を担保する。
    text: 「根拠があるか」「意味が変わっていないか」を、AIに分けて確かめさせ、誤りを直します。確認を通らない記事は、下書きで止めます。この確認のロジックは、実際に出た誤りをもとに磨き込みを続けています。
  - title: 1つの仕組みを4つの業界で使う。
    text: 共通の土台に、業界ごとの分類や観点をのせています。
flow:
  - { name: 収集, text: ニュースの見出しを集める }
  - { name: 採点, text: 75点以上から、最大2本を選ぶ }
  - { name: 調査, text: 一次情報と過去の記事を集める }
  - { name: 執筆, text: 調べた内容をもとに書く }
  - { name: 品質の確認, text: AIを複数回動かし、誤りを直す }
  - { name: 入稿, text: WordPressに登録する }
tech:
  - { name: Python、GitHub Actions, use: 収集から入稿までの自動実行 }
  - { name: セルフホステッドランナー, use: GitHub Actionsを自前のサーバーで動かす（LogiShift、ConShift、FinShift） }
  - { name: Gemini API（Vertex AI）, use: 執筆、品質の確認、画像の生成 }
  - { name: FAISS, use: 過去の記事を意味で探し、執筆の参考と関連リンクに使う }
  - { name: WordPress（独自テーマ）, use: サイトの表示と記事の管理 }
comment: 記事を適切に・安く・早く作るための磨き込みに、とても時間をかけています。特にハルシネーションを防ぐために、サブエージェントを使ったレビュープロセスの構築や各種プロンプトの磨き込みなど、ひたすらテストを繰り返し、改善を進めています。
---

物流、建設、次世代技術、金融の4分野で、業界の動きを伝える専門メディアです。日々のニュースに加えて、用語辞典、統計、ツール紹介など、調べものに使える記事をそろえています。

| サイト | 読む人 | 記事数（2026年12月） |
|---|---|---|
| LogiShift | 物流の担当者、経営層 | 2,500本以上 |
| ConShift | 建設の担当者、経営層 | 約420本 |
| TechShift | 技術の動向を追うビジネス層、投資家 | 約930本 |
| FinShift | 金融機関の経営層、企画部門 | 約120本 |
