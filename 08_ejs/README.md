## 08_ejs 穴埋め課題
`// TODO 1: ...` や `<!-- TODO 7: ... -->` のような **`TODO 番号`** のコメントの部分を、ヒントを読んで正しいコードに書き換えて、*Express* × *EJS* のカフェのサイト（Café Blanc）を完成させます。

### 準備
```bash
npm i
cp .env.sample .env
npm run dev
```

- `npm i` のあと、そのまま起動できます（穴埋め前は、`/` を開くと「Express で表示しています。…」というメッセージが表示されます。TODO を埋めると、EJS で表示されます）。
- 解説は `http://localhost:3000/guide/` で読めます（このフォルダの `public/guide/`）。

### 進め方
| 順番 | ファイル | 番号 | 学ぶこと |
|---|---|---|---|
| 1 | `server.js` | TODO 1 〜 3 | EJS の設定、レイアウトの設定、`app.locals` |
| 2 | `server.js` | TODO 4 〜 6 | `render()` でテンプレートにデータを渡す（税込価格・ポイントの計算（`detail`）など、データの準備は書いてあります。ルーティング自体は書いてあります。`/` は最初に `res.send()` のメッセージを表示しているので、`render()` に置き換えます） |
| 3 | `views/layout.ejs` `views/components/header.ejs` | TODO 7 〜 10 | レイアウト（`include`、`body`）、変数の表示（`siteName`） |
| 4 | `views/index.ejs` | TODO 11 〜 14 | `<%= %>` と `<%- %>`、`forEach`、部品の `include` |
| 5 | `views/menu/index.ejs` | TODO 15 〜 21 | 入れ子の繰り返し、`if`、属性への埋め込み |
| 6 | `views/menu/show.ejs` | TODO 22 〜 23 | `for`、`if` |

`views/components/footer.ejs`、`views/components/card.ejs`、`views/components/shop-info.ejs`（部品そのもの）は、穴埋めなしです（`new Date().getFullYear()` など、完成したコードを読んで確認します）。

### 確認
`npm run dev` で起動し、ブラウザで次の URL を開きます。
- `http://localhost:3000/`（お知らせ、新作メニュー、店舗情報）
- `http://localhost:3000/menu`（Drink / Food / Dessert ごとのメニュー）
- `http://localhost:3000/menu/2`（税込価格、評価）

答えは `ANSWERS.md` にあります（TODO の番号ごとに、書き換えるコードが載っています）。
