import express from 'express';
import dotenv from 'dotenv';
import expressLayouts from 'express-ejs-layouts';
import { shop } from './data/shop.js';
import { items } from './data/items.js';
import { categories } from './data/categories.js';
import { news } from './data/news.js';

// .env の読み込み
dotenv.config();
const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

// Express アプリの作成
const app = express();

// 静的ファイル（CSS・画像・解説ページ）を public/ から配信する
app.use(express.static('public'));

// テンプレートエンジンを EJS にする（テンプレートは views/ に置く）
// TODO 1: テンプレートエンジンを EJS にする（設定名: view engine）
app.set('view engine', 'ejs');

// レイアウトを有効にする（ルーティングより前に書く）
// TODO 2: レイアウトを有効にする（app.use(expressLayouts)）。使うレイアウトは views/layout.ejs（設定名: layout）
app.use(expressLayouts);
app.set('layout', 'layout');

// 全ページで使う値は app.locals に入れる
// TODO 3: 全ページで使うサイト名を app.locals.siteName に入れる（値は .env の SITE_NAME。なければ 'Café Blanc'）
app.locals.siteName = process.env.SITE_NAME || '';

// ===================================================================
// ルーティング
// ===================================================================

// トップページ
app.get('/', (req, res) => {
  // 新作（isNew が true）のメニューだけを取り出す
  const newItems = items.filter((item) => item.isNew);
  // レンダリング：タイトル、ショップ情報、ニュース、新作メニューをテンプレートに渡す
  // TODO 4: views/index.ejs を render() で表示する。テンプレートに title, shop, news, newItems を渡す
  // この行をコメントアウトして、res.render() を使うように修正する
  // res.send("app.get('/') の中を修正して views/index.ejs を render() で EJS で表示してください。");
  res.render('index', { title: 'トップ', shop, news, newItems });
});

// メニュー一覧
app.get('/menu', (req, res) => {
  // レンダリング：タイトル、カテゴリ、メニューをテンプレートに渡す
  // TODO 5: views/menu/index.ejs を render() で表示する。テンプレートに title, categories, items を渡す
  res.render('menu/index', { title: 'メニューリスト', categories, items });
});

// メニュー詳細（例: /menu/2）
app.get('/menu/:id', (req, res) => {
  // メニューの検索
  const item = items.find((i) => i.id == req.params.id);
  const title = item ? item.name : 'メニューが見つかりません';
  // メニューが見つからなければ 404 を返す
  if (!item) res.status(404);
  // カテゴリを取得する（存在しない場合は undefined になる）
  const category = item && categories.find((c) => c.id === item.category);
  // 表示用の値を計算して、1 つのオブジェクトにまとめる
  // eatIn: 税込（店内 10%）、takeout: 税込（持ち帰り 8%）、point: ポイント（1%）。小数点以下は切り捨て
  const detail = item && {
    eatIn: Math.floor(item.price * 1.1),
    takeout: Math.floor(item.price * 1.08),
    point: Math.floor(item.price * 0.01),
  };
  // レンダリング：タイトル、メニュー、カテゴリ、計算した値（detail）をテンプレートに渡す
  // TODO 6: views/menu/show.ejs を render() で表示する。テンプレートに title, item, category, detail を渡す
  res.render('menu/show', { title, category, item, detail });
});

// サーバの起動
app.listen(port, host, () => {
  console.log(`Server listen: http://${host}:${port}`);
  console.log(`解説: http://${host}:${port}/guide/`);
});
