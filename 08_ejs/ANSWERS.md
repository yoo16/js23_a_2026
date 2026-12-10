# 穴埋め 解答

`TODO 番号` のコメントの部分を、次のコードに書き換えます。

## TODO 1: `server.js`

```js
app.set('view engine', 'ejs');
```

## TODO 2: `server.js`

```js
app.use(expressLayouts);
app.set('layout', 'layout'); // views/layout.ejs
```

ルーティングより前に書きます。

## TODO 3: `server.js`

```js
app.locals.siteName = process.env.SITE_NAME || 'Café Blanc';
```

## TODO 4: `server.js`

```js
res.render('index', { title: 'トップ', shop, news, newItems });
```

`res.send(...)` のメッセージの行は、消します（`res.render()` に置き換えます）。

## TODO 5: `server.js`

```js
res.render('menu/index', { title: 'メニュー', categories, items });
```

## TODO 6: `server.js`

```js
res.render('menu/show', { title, item, category, detail });
```

## TODO 7: `views/layout.ejs`

```ejs
<%- include('components/header') %>
```

## TODO 8: `views/layout.ejs`

```ejs
<%- body %>
```

「レイアウトが表示されました。…」の文章は、消します。

## TODO 9: `views/layout.ejs`

```ejs
<%- include('components/footer') %>
```

## TODO 10: `views/components/header.ejs`

```ejs
<%= siteName %>
```

## TODO 11: `views/index.ejs`

```ejs
<h1><%= shop.name %></h1>
<p><%= shop.catchcopy %></p>
```

## TODO 12: `views/index.ejs`

```ejs
<% news.forEach((n) => { %>
<li>
  <time><%= n.date %></time>
  <span><%- n.body %></span>
</li>
<% }) %>
```

## TODO 13: `views/index.ejs`

```ejs
<% newItems.forEach((item) => { %>
<%- include('components/card', { item }) %>
<% }) %>
```

## TODO 14: `views/index.ejs`

```ejs
<%- include('components/shop-info', { shop }) %>
```

## TODO 15: `views/menu/index.ejs`

```ejs
<% categories.forEach((category) => { %>
```

`[]` を `categories` に変えます。

## TODO 16: `views/menu/index.ejs`

```ejs
<h2><%= category.name %></h2>
```

すでに書いてあります（確認のみ）。

## TODO 17: `views/menu/index.ejs`

```ejs
<a href="/menu/<%= item.id %>">
```

## TODO 18: `views/menu/index.ejs`

```ejs
<span class="name"><%= item.name %></span>
```

## TODO 19: `views/menu/index.ejs`

```ejs
<% if (item.isNew) { %>
```

`false` を `item.isNew` に変えます。

## TODO 20: `views/menu/index.ejs`

```ejs
<% if (item.soldOut) { %>
```

`false` を `item.soldOut` に変えます。

## TODO 21: `views/menu/index.ejs`

```ejs
<span class="price"><%= item.price %>円</span>
```

## TODO 22: `views/menu/show.ejs`

```ejs
<% for (let i = 1; i <= 5; i++) { %><%= i <= item.rating ? '★' : '☆' %><% } %>
```

## TODO 23: `views/menu/show.ejs`

```ejs
<% if (item.soldOut) { %>
<p class="soldout-note">本日は売り切れです</p>
<% } %>
```
