# Plant Shop (working name)

A static plant-selling site: home/shop grid, product detail pages, about, and
care guides. Built as plain HTML/CSS/JS (no build step) so it can host
directly on GitHub Pages.

## What's here

```
index.html          shop grid (homepage)
product.html         product detail (reads ?id= from the catalog)
about.html            placeholder
care-guides.html      placeholder
css/style.css         all styling
js/plants-data.js     the 40-plant catalog (edit this to add/remove/reprice plants)
js/main.js            renders the grid + filters, wires up cart buttons
```

## 1. Put this on GitHub

1. Go to github.com, click **New repository**.
2. Name it whatever you like (e.g. `plant-shop`), keep it Public, don't add a README (we already have one).
3. On the new repo's page, click **uploading an existing file** and drag in everything from this folder (keep the `css/` and `js/` folders intact).
4. Commit.
5. Go to **Settings > Pages**, under "Branch" pick `main` and `/ (root)`, save.
6. GitHub gives you a live URL in a minute or two, like `https://yourusername.github.io/plant-shop/`.

## 2. Turn on checkout (Snipcart)

The site is wired for **Snipcart** already — every "add to cart" button has
the right `data-item-*` attributes, and the Snipcart script tag is on every
page. You just need an account and a key:

1. Sign up at snipcart.com (free to test, takes a cut of live sales — check current pricing on their site).
2. In their dashboard, grab your **public test API key**.
3. Find and replace `YOUR_PUBLIC_API_KEY` across all the HTML files with that key.
4. Snipcart will validate cart totals against the `data-item-price` on each button, so double check prices match `js/plants-data.js` exactly.
5. Connect a payment processor (Stripe is the easiest pairing) inside the Snipcart dashboard.
6. Switch from test to live keys when ready to accept real orders.

Snipcart also handles order emails, basic inventory, and a hosted checkout
page — no separate backend needed.

## 3. Editing the plant catalog

Everything about each plant lives in one place: `js/plants-data.js`. Each
entry looks like:

```js
{ id: "monstera-deliciosa", name: "Monstera Deliciosa", latin: "Monstera deliciosa",
  price: 42, category: ["statement", "easy-care"], light: "bright indirect",
  difficulty: 1, size: "Medium (14\" pot)", description: "...", color: "#3B6D11" }
```

- `id` must be unique — it's used in the URL (`product.html?id=...`) and by Snipcart.
- `category` drives both the filter chips and the tags shown on each card — add new category strings freely, they show up automatically.
- `color` is a placeholder swatch color until real photos are added.

## 4. Swapping in real photos

Right now product images are colored gradient placeholders. To use real
photos: add an `image` field per plant (e.g. `image: "images/monstera.jpg"`),
drop the photo in `/images`, and swap the `product-swatch` div in
`index.html`/`product.html`/`main.js` for an `<img>` tag pointing at
`plant.image`.

## Open items

- Site name / logo (currently placeholder text "plant shop")
- Real product photography
- About page copy
- Care guide content
- Shipping/returns policy text (footer currently has placeholder terms)
