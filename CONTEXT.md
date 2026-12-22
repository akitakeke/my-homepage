# プロジェクトコンテキスト — My Homepage

> 新しいセッション開始時にこのファイルを参照してください。

---

## プロジェクト概要

- **目的**: 秋元 健史（東北大学・博士課程）の研究者ホームページ（静的3ページ構成）
- **公開先**: Cloudflare Pages（Git連携・ビルド不要）
- **リポジトリ**: https://github.com/akitakeke/my-homepage
- **構成**: プロジェクト直下（`portfolio-site/`）をそのまま配信

## 技術スタック

- 純粋な HTML / CSS / 最小限の vanilla JS のみ（npm不要・ビルド不要・Webフォント不使用）
- OS標準の日本語ゴシック体（Hiragino Sans / BIZ UDPGothic / Yu Gothic）
- 外部 JS ライブラリなし、サーバー・DBなし

## ファイル構成

```
portfolio-site/
├── index.html                  ← トップページ（概要・研究分野・論文・最近の発表3件・制作物・連絡先）
├── presentations/
│   └── index.html              ← 学会発表一覧（筆頭著者 全8件・年月表記）
├── profile/
│   └── index.html              ← プロフィール・経歴（自己紹介・GP-EES・WPI-AIMEC JST-ASPIRE・学歴・受賞・資格）
├── 404.html                    ← カスタム404ページ（インラインCSS）
├── styles.css                  ← 共通スタイル（白単色・墨文字・藍色リンク）
├── script.js                   ← 資格バッジ画像の読込失敗時フォールバックのみ
├── favicon.svg                 ← 墨色モノグラムファビコン
├── hero-landscape.jpg          ← トップ用の鳥獣戯画風・沿岸と湿地の墨線画（1281×400）
├── og-image.png                ← OGP用ソーシャルカード画像（1200×630 RGB PNG）
├── sitemap.xml                 ← 3ページ分のサイトマップ
├── _routes.json                ← 既存ファイル（functions/ や _worker.js がないため現在は静的配信のみに影響なし）
├── DESIGN.md                   ← デザイン方針
├── README.md                   ← デプロイ手順 + トラブルシュート
├── LICENSE                     ← ライセンス
└── CONTEXT.md                  ← このファイル
```

## デザイン方針

- 白単色背景（`#FFFFFF`）、墨文字（`#1C1C1C`）、補足グレー（`#595857`）、リンク用の藍色（`#1F4E79`・下線付き）の静かな学術エディトリアル構成
- カード囲み、交互背景、白抜きピル、点線枠、装飾線、スクロール演出、Webフォントは不使用
- 太字は見出し・現在ページ・著者欄の本人の名前のみに限定
- 各ページを静的HTMLで完結させ、HTMLとJSの二重管理を行わない（トップの「最近の学会発表」と `presentations/index.html` の先頭3件は更新時に同期する）

## Cloudflare Pages 設定

| 項目 | 値 |
|------|-----|
| Framework | None |
| Build command | `exit 0` |
| Build output directory | `/` |

## 確認事項（今後の更新候補）

- **Google Scholar / note の URL**: プレースホルダー（`YOUR_ID`）を除去済み。ID 確定後に追加する。
- **共著の学会発表**: 必要に応じて `presentations/index.html` に「共著者 / Co-author」セクションを追加できる構成。
- **トップの風景イラスト（`hero-landscape.jpg`）**: 鳥獣戯画風の沿岸・湿地風景の墨線画（動物・文字・図形なし、1281×400）を `index.html` の `.hero-figure` に配置済み。不要な場合や差し替えたい場合は `hero-landscape.jpg` を置換または `<figure>` を削除する。
- **管理用ファイルの公開範囲**: Cloudflare Pages はルート直下をそのまま配信するため、`DESIGN.md`・`CONTEXT.md`・OpenBadge JSON ファイルをリポジトリに残すかは公開前に判断する。

## 制約事項

- 研究紹介は本人が公開を認めた一般的な研究分野と手法に限定する。未公表の研究題目、仮説、研究設計、解析計画、対象と手法の具体的な組み合わせ、および海外滞在の具体的な渡航先は、本人の明示的な許可なく掲載しない。公開済みの業績は正式な書誌情報を維持する。
- APIキー・秘密情報・個人PCの絶対パスは一切置かない。
- 連絡手段は Google Form リンクのみ（iframe不使用）。
- 外部リンクには `target="_blank" rel="noopener noreferrer"` を徹底する。
- サーバー・DB は使わない。
