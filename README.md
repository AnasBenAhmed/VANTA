<!-- ============ HEADER ============ -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0a0a0a,100:c9a86a&height=200&section=header&text=VANTA&fontSize=80&fontColor=f4f2ed&fontAlignY=38&desc=Modern%20Luxury%20%E2%80%94%20a%20dark-luxe%20fashion%20store&descSize=16&descAlignY=60&descColor=c9a86a" width="100%"/>

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82?style=for-the-badge&logo=nuxtdotjs&logoColor=white"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Pinia-State-c9a86a?style=for-the-badge&logo=vue.js&logoColor=black"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Tested%20with-Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white"/>
  &nbsp;
  <img src="https://img.shields.io/badge/Static-Deployable-0a0a0a?style=for-the-badge"/>
</p>

<p align="center">
  <i>A fully responsive, statically-generated luxury fashion storefront — catalog, cart, wishlist,<br/>quick-view, and a multi-step checkout — built from scratch with Nuxt 4, Pinia, and Tailwind v4.</i>
</p>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0a,100:c9a86a&height=3" width="100%"/>

## 🛍️ About

**VANTA** is a portfolio concept store for a fictional dark-luxe fashion label. It looks and behaves like a real, polished e-commerce experience — but it's a static demo (no real payments are taken). The design leans into a near-black palette, an editorial serif/sans pairing, and fully monochrome photography for a quiet, expensive feel.

> Built as the e-commerce project in [Anas Ben Ahmed's portfolio](https://annas.host) — a deliberate shift in design register from the dark-tech work, into refined fashion retail.

## ✨ Features

- 🧥 **16-piece curated catalog** across 6 categories with size/colour variants
- 🔎 **Shop** with category filters, live search, and sort (featured / newest / price)
- 📄 **Product pages** — image gallery, variant selection, details, and reviews
- 🛒 **Cart** — Pinia store, slide-in drawer + full cart page, persists across visits
- 🤍 **Wishlist** — save favourites, also persisted
- ⚡ **Quick-view** — preview & add to cart from the grid without leaving the page
- 🎟️ **Multi-step checkout** — information → delivery → payment → confirmation
- 💸 **Promo codes** — try `WELCOME10` (10% off) or `VANTA20` (20% off)
- ⭐ **Reviews & ratings** on every product
- 📱 **Fully responsive** with a mobile menu and touch-friendly layouts

## 🧰 Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nuxtjs,vue,ts,tailwind&theme=dark" />
</p>

- **Nuxt 4** (static generation / `nuxt generate`) · **Vue 3** · **TypeScript**
- **Pinia** for cart & wishlist state (with manual `localStorage` persistence)
- **Tailwind CSS v4** (CSS-first theme tokens) · **@nuxt/fonts** (self-hosted Playfair Display + Inter)
- **Vitest** unit tests covering the cart, wishlist, and `money()` formatting logic
- No backend — checkout and reviews are simulated client-side

## 🚀 Run Locally

```bash
npm install
npm run dev        # → http://localhost:3000
```

## 🧪 Tests

Core logic is covered by **[Vitest](https://vitest.dev)** unit tests — the cart and wishlist Pinia stores, plus the price formatter.

```bash
npm test           # run the suite once
npm run test:watch # re-run on change
```

**16 tests** across the cart store (add, merge variants, subtotal, quantity clamping, remove, clear), the wishlist store, and the `money()` helper.

## 📦 Build (static)

```bash
npm run generate   # → outputs .output/public (upload anywhere static)
```

The whole site prerenders to static HTML/CSS/JS, so it deploys to any static host (Namecheap, Netlify, GitHub Pages…) with no server.

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:c9a86a,100:0a0a0a&height=3" width="100%"/>

<p align="center"><sub>© 2026 Anas Ben Ahmed · VANTA is a portfolio concept — no real orders are placed.</sub></p>
