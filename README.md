# WARAQ - Modern Digital Bookstore

This project is a complete Next.js + Tailwind CSS e-commerce store for digital books with Arabic/English support and light/dark modes.

## Features

- Responsive professional UI
- Multi-page routes (Home, Categories, Bestsellers, New Releases, About, Contact, Login, Settings, Cart, Wishlist, Book detail)
- RTL language support for Arabic
- Theme switch (Dark/Light)
- Cart and wishlist persistence in localStorage
- Visual + audio feedback when adding to cart
- Book rating, recommendation, and user reviews
- Contact information (including provided data) and form

## Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Publishing

This is ready for Vercel/GitHub Pages. For static export:

```bash
npm run build
npm run export
```

Then deploy the `out` folder.
