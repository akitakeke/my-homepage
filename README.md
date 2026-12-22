# My Homepage — 研究者ホームページ

ビルド不要の静的3ページサイト。`index.html` をブラウザで開くか、簡易サーバでそのまま動作します。

---

## ファイル構成

| ファイル | 役割 |
|---------|------|
| `index.html` | トップページ（概要・研究分野・論文・最近の発表・制作物・連絡先） |
| `presentations/index.html` | 学会発表一覧（筆頭著者） |
| `profile/index.html` | プロフィール・経歴（自己紹介・GP-EES・JST-ASPIRE・学歴・受賞・資格） |
| `404.html` | カスタム 404 ページ |
| `styles.css` | 共通スタイル（白単色・墨文字・藍色リンク・OS標準ゴシック） |
| `script.js` | 資格バッジ画像読込失敗時のフォールバック |
| `hero-landscape.jpg` | トップ用の沿岸・湿地墨線画イラスト |
| `og-image.png` | OGP 用画像（1200×630） |
| `favicon.svg` | ファビコン |
| `sitemap.xml` | サイトマップ（3ページ分） |
| `README.md` | このファイル |

---

## Cloudflare Pages デプロイ設定

### 初回セットアップ

1. [Cloudflare Pages](https://pages.cloudflare.com/) にログイン
2. 「Create a project」→「Connect to Git」→ このリポジトリを選択
3. 以下の設定を入力：

| 項目 | 値 |
|------|-----|
| **Framework preset** | `None` |
| **Build command** | `exit 0` |
| **Build output directory** | `/` |
| **Root directory** | `/`（デフォルト） |

4. 「Save and Deploy」で完了

### カスタムドメイン

1. Pages プロジェクトの「Custom domains」タブを開く
2. Cloudflare で取得したドメインを追加
3. DNS が自動設定され、数分で HTTPS が有効になります

### よくある失敗と対策

| 失敗パターン | 対策 |
|-------------|------|
| 404 になる | `index.html` がリポジトリ直下にあるか確認 |
| サブフォルダに入れた | ファイルをルートに移動する |
| `wrangler deploy` を使った | **使わない**。Pages は Git 連携のみ |
| Build command が空欄 | `exit 0` を入力する（空欄だとエラー） |

### 「Hello World」や別のページが表示される場合

Workers の設定がこのドメインに競合している可能性があります。

**確認手順：**

1. **Workers の Routes を確認**
   - Cloudflare ダッシュボード → Workers & Pages → 対象の Worker を選択
   - Settings → Domains & Routes を開く
   - 自分のドメイン（例: `example.com/*`）が Routes に登録されていたら **削除**

2. **Workers の Custom Domain を確認**
   - Workers & Pages → 対象の Worker → Settings → Domains & Routes
   - Custom domain にこのドメインが設定されていたら **削除**

3. **Pages の Custom Domain を確認**
   - Workers & Pages → Pages タブ → 対象のプロジェクトを選択
   - Custom domains タブでドメインが**追加されているか**確認
   - 追加されていなければ「Set up a custom domain」から追加

4. **DNS レコードを確認**
   - Cloudflare ダッシュボード → DNS → Records
   - ドメインの CNAME レコードが `<project-name>.pages.dev` を向いているか確認
   - Workers 用の A/AAAA レコードが残っていたら削除

> **ポイント**: Workers と Pages で同じドメインを使うと Workers が優先されます。Pages で公開するなら Workers 側のドメイン設定を全て外してください。

---

## デスクトップ / モバイルの表示

- **デスクトップ（≥768px）**: 横並びナビバー、Works カードは2〜3列グリッド
- **モバイル（<768px）**: 開閉式メニュー（`<details>`/`<summary>`）、1列レイアウト
- `prefers-reduced-motion` 有効時はすべてのアニメーションが無効化されます

---

## コンテンツの更新方法

各ページは静的 HTML で管理しています：

- **トップページ（`index.html`）**：氏名・所属・研究分野・論文・最近の学会発表（3件）・制作物・お問い合わせ
- **学会発表一覧（`presentations/index.html`）**：筆頭著者の全発表（トップの「最近の学会発表」先頭3件と同期してください）
- **プロフィール・経歴（`profile/index.html`）**：自己紹介・学位プログラム・研究支援・学歴・受賞・資格

※ 未公表の研究題目・仮説・解析計画・海外滞在の具体的渡航先などは、本人判断なしに追加しない運用です。

---

## 追加済みの SEO メタ / アイコン

### `<head>` 内メタタグ

| タグ | 用途 |
|------|------|
| `<title>` | ページタイトル |
| `meta description` | 検索結果の説明文 |
| `meta robots` | `index,follow` |
| `link canonical` | 正規 URL（独自ドメインに差し替え） |
| `og:title / og:description / og:image / og:url` | OGP（SNS シェア用） |
| `twitter:card / twitter:title / ...` | Twitter Card |

### Favicon / アイコン

| タグ | ファイル |
|------|---------:|
| `<link rel="icon">` | `favicon.ico` / `favicon.svg` |
| `<link rel="apple-touch-icon">` | `apple-touch-icon.png` |

> **Note:** favicon ファイルは同ディレクトリに配置してください（プレースホルダーのみ設定済み）。

---

## ローカルでの確認方法

### 方法 1: ダブルクリック

`index.html` をブラウザにドラッグ＆ドロップ、またはダブルクリック。

### 方法 2: 簡易サーバ（Python）

```bash
cd path/to/this/directory
python -m http.server 8000
```

ブラウザで `http://localhost:8000` を開く。
