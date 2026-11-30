# Nexora Store

React + Vite, plain JSX and CSS.

```
npm install
npm run dev
```

## Where to add image URLs
- Products (cards, carousel, cart, mini cart, product page): `src/data/products.js` -> `IMAGES` (one line per product id)
- Category circles: `src/data/products.js` -> `CATS`, 3rd item of each row
- Customer review photos: `src/components/Reviews.jsx`, 5th item of each row
- New Season banners (Shop and Deals): `src/components/Promo.jsx`, 6th item of each row

Empty URL = built-in emoji / artwork fallback.
"# nexora" 
