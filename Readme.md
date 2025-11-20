# デモ用サーバー (Node.js + Express) の動かし方

このリポジトリは Node.js + Express を使った HTTP 学習用サーバーです。

---

## 1. Node.js のインストール

- [Node.js 公式サイト](https://nodejs.org/ja/) から最新版の Node.js をダウンロードし、インストールしてください。
- インストール後、PowerShell などで以下のコマンドを実行し、バージョンが表示されることを確認してください。

```powershell
node -v
npm -v
```

---

## 2. 依存ライブラリのインストール

- プロジェクトのルートディレクトリ（`package.json` がある場所）で、以下のコマンドを実行してください。

```powershell
npm install
```

---

## 3. サーバーの起動

- 以下のコマンドでサーバーを起動します。

```powershell
npm start
```

- デフォルトでは `src/server.js` が起動し、`http://localhost:3000` でアクセスできます。

---


## 4. 動作確認

- サーバー起動後、ブラウザで `http://localhost:3000` にアクセスしてください。
- `public/index.html` の画面から各種APIの動作確認ができます。

---

## 5. 補足

- サーバーの設定やエンドポイントの詳細は `src/` 配下の各ファイルを参照してください。
- サーバー停止は PowerShell で `Ctrl + C` です。

---

## 6. よくあるトラブル

- ポート競合エラー: 既に 3000 番ポートを使っているアプリがある場合は、`src/server.js` のポート番号を変更してください。
- `npm install` でエラーが出る場合は、Node.js のバージョンやネットワーク環境を確認してください。

---

