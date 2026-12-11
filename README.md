# Lazulite
小説・ゲーム・イラストの個人創作サイト。GitHub Pages / Jekyllで公開します。

## 更新
作品は `_works/` にHTMLまたはMarkdownを追加します。冒頭のfront matterに `title`, `category`, `date`, `description`, `cover` を指定します。
- `category: game` — ゲーム
- `category: novel` — 小説
- `category: illustration` — イラスト
- `category: other` — その他

listed: false の作品はトップページの新着・作品一覧・件数から除外されます。セレスとセラの既存ミニゲーム13本はこの設定で導線を外しています。今後のセレスとセラの作品は「真実には砂糖をひとさじ」というタイトルで扱います。新着欄には掲載対象のうち日付が新しい3作品が自動表示されます。作品のない分類は準備中として表示され、作品追加後は自動でリンクになります。ゲームの人物フィルターは作品名に含まれる「セレス」「セラ」で絞り込みます。

## デザイン
- トップページ: `index.html`
- カード: `_includes/work-card.html`
- ドットアイコン: `_includes/pixel-icons.svg`
- 配色とレスポンシブ表示: `assets/css/home.css`
- 絞り込み・追加表示: `assets/js/home.js`
- トップ挿絵: `assets/images/lazulite-hero-night.png`（AI生成のオリジナル画像。看板なし、星空と遠景の紅竜）

文字は画像に含めずHTMLで表示しています。外部フォントやJavaScriptライブラリへの依存はありません。JavaScriptが無効な場合は全作品を表示します。既存ゲーム本体は変更していません。

## 検証
Pull requestと作業ブランチへのpushで、GitHub Pages公式Jekyllビルドと内部リンク・画像の検査を実行します。ビルド結果はActionsの `lazulite-preview` artifactから取得できます。

公開中のトップページへの切り替えは、この変更の確認後にmainへマージして行います。


運用は無料の範囲に限定し、検索掲載や宣伝を目的としません。コードのコメントは必要最小限にします。
