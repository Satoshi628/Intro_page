# Personal Portfolio Page

ダークブルーを基調とした、研究者・エンジニア向けの自己紹介（ポートフォリオ）ページのテンプレートです。

## 特徴
- 🌗 **モダンなデザイン**: ダークブルーのテーマカラーとネオンアクセントを用いたプロフェッショナルなデザイン。
- 🌐 **多言語対応 (日英)**: ユーザーの環境設定（タイムゾーンやブラウザの言語）に応じて、自動で日本語/英語を切り替えます。手動での切り替えも可能です。
- 📚 **BibTeX連携**: `publications_data.js` にBibTeXのテキストを貼り付けるだけで、論文一覧セクションが自動生成・描画されます。
- 📱 **レスポンシブデザイン**: PC、タブレット、スマートフォンに対応しています。

## ディレクトリ構成
```text
Intro_page/
├── index.html               # メインのHTMLファイル
├── style.css                # スタイルシート（全スタイル定義）
├── script.js                # 多言語切り替えやスクロールアニメーションなどのUIロジック
├── bib_parser.js            # BibTeXのパースおよび描画を行うエンジン
├── publications_data.js     # BibTeXデータを管理・保存するファイル
├── README.md                # 本ドキュメント
└── assets/
    └── profile.png          # あなたの顔写真を配置してください（デフォルトフォールバックあり）
```

## カスタマイズ（編集）方法

### 1. 論文（Publications）の追加・更新
論文リストは完全に BibTeX から動的生成されます。

1. **`publications_data.js`** を開きます。
2. `BIB_SOURCES.international` （または `domestic`）のテンプレートリテラル（バッククォート \` \` で囲まれた部分）内に、該当論文の BibTeX を追記します。
3. DOI、PDF、Code へのリンクを追加したい場合は、同ファイルの `PAPER_LINKS` に `citation_key` と対応するURLを設定します。

```javascript
/* 例: 追加する BibTeX */
@inproceedings{kamiya2025newpaper,
  title={New Research Theme},
  author={Kamiya, Satoshi and Co-Author},
  booktitle={CVPR},
  year={2025}
}

/* 例: リンクの追加 */
const PAPER_LINKS = {
  "kamiya2025newpaper": {
    doi: "https://doi.org/10.1109/...",
    pdf: "https://arxiv.org/abs/...",
    code: "https://github.com/...",
  }
}
```

### 2. 基本情報や経歴（Career）の変更
自己紹介文や経歴などのテキストデータは、多言語対応のため **JavaScriptとHTMLの両方** で管理されています。

- **`script.js`** のトップにある `TRANSLATIONS` オブジェクトを編集してください。`en`（英語）と `ja`（日本語）の両方のテキストを更新します。
- 役職名、所属、経歴ごとの説明、連絡先情報などはここで管理されています。

### 3. 名前、SNSリンクの設定
一部の静的なリンクや構造は、**`index.html`** 内で直接編集する必要があります。
- GitHub のリンク先 (`href="https://github.com/yourusername"`)
- Email の宛先 (`href="mailto:your.email@example.com"`)
- Google Scholar へのリンク先 (`href="https://scholar.google.com/citations?user=YOURID"`)
- 自身の名前の英語表記や日本語表記が適切に反映されているか確認してください。

### 4. プロフィール写真の変更
- **`assets/`** フォルダ内に、ご自身の写真を `profile.png` (もしくは .jpg など) という名前で配置してください。画像ファイル名を別にする場合は、`index.html` の `<img>` タグの `src` を修正してください。

## 開発と確認方法
本ページは、完全にフロントエンドのみ（HTML/CSS/JS）で動作します。ビルドプロセスやサーバーサイド言語は不要です。

1. 任意のブラウザで `index.html` を直接開いて確認できます。
2. 変更をプレビューする場合は、VS Code の拡張機能 `Live Server` などを使用すると、保存した際に自動でリロードされて便利です。
