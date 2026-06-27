# 🛍️ ShopNow — Frontend Developer Assignment

A **responsive product listing page** built with **Next.js**, **React**, and **Bootstrap 5**, consuming data from the [FakeStore API](https://fakestoreapi.com/).

---

## ✅ Features Implemented

### Core Requirements
- [x] **SSR with `getServerSideProps`** — product data fetched server-side for fast initial render and SEO
- [x] **Product listing page** with image, title, price, category, and star rating
- [x] **Bootstrap 5 responsive grid** — 2 columns on mobile, up to 4 columns on desktop
- [x] **Search bar** — client-side filtering by product title (with clear button)
- [x] **Loading spinner** — shown during client-side filter operations
- [x] **Category filter tabs** — filter products by category with a single click

### Bonus Features
- [x] **Pagination** — 8 products per page, smart ellipsis for large page counts
- [x] **Product Detail page** — `/product/[id]` with full description, star visual rating, SSR
- [x] **Unit Tests** — Jest + React Testing Library covering `ProductCard` and `Pagination`
- [x] **Custom 404 page**

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 13 | Framework, SSR, routing |
| React 18 | UI components |
| Bootstrap 5 | Responsive layout & utilities |
| Axios | HTTP requests |
| Jest | Test runner |
| React Testing Library | Component testing |

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js **v16+**
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/fakestore-app.git
cd fakestore-app
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Run in development mode
```bash
npm run dev
# or
yarn dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production
```bash
npm run build
npm run start
```

### 5. Run tests
```bash
npm test
```

---

## 📁 Project Structure

```
fakestore-app/
├── pages/
│   ├── _app.js              # Global Bootstrap + CSS imports
│   ├── index.js             # Product listing page (SSR)
│   ├── 404.js               # Custom 404 page
│   └── product/
│       └── [id].js          # Product detail page (SSR, dynamic route)
├── components/
│   ├── Navbar.js            # Top navigation bar
│   ├── ProductCard.js       # Individual product card
│   ├── Spinner.js           # Loading spinner
│   └── Pagination.js        # Page navigation controls
├── styles/
│   └── globals.css          # Custom CSS with CSS variables
├── __tests__/
│   └── components.test.js   # Unit tests
├── next.config.js
├── jest.config.js
├── .babelrc
└── README.md
```

---

## 💡 Assumptions Made

1. **No authentication required** — the FakeStore API is fully public.
2. **Client-side filtering** — search and category filter work on the already-fetched product list; no additional API calls needed.
3. **Spinner behavior** — a brief 350ms spinner is shown when the user types in the search bar to simulate a realistic filtering experience.
4. **Image optimization** — using standard `<img>` tags with `loading="lazy"` since `next/image` requires additional domain config and would complicate the setup for this assignment.
5. **"Add to Cart"** button on the detail page is UI-only (no cart state) since the assignment focuses on listing/display.
6. **8 products per page** — balanced to show enough products while keeping each page scannable.

---

## 🌐 API Reference

- **All products:** `GET https://fakestoreapi.com/products`
- **Single product:** `GET https://fakestoreapi.com/products/{id}`

---

## 🧪 Test Coverage

| Test Suite | What's tested |
|------------|--------------|
| `ProductCard` | Title, price, category, rating, image src/alt, link href |
| `Pagination` | Renders correctly, active page, page change callback, disabled states |

---

## 📦 Deployment (Vercel)

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Leave all defaults (Vercel auto-detects Next.js)
4. Click **Deploy**

Live URL will be provided after deployment.

---

*Built as part of the BriBooks Frontend Developer internship assignment.*
