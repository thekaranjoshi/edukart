# EduKart

A small online store for student supplies, built with the MERN stack: a shop, an admin dashboard and a REST API.

Originally built by me as my final-semester college project (January-April 2021); updated in 2026 with AI assistance (Claude) for security fixes, dependency upgrades, a demo mode and a design refresh.

**Live demo:** [shop](https://thekaranjoshi.github.io/edukart/) · [admin dashboard](https://thekaranjoshi.github.io/edukart/admin/)

The demo has no server. It runs entirely in your browser and keeps its data in `localStorage`, so nothing you do there is shared, and "Reset demo data" starts over.

| Demo account | Email | Password |
| --- | --- | --- |
| Shopper | `shopper@example.com` | `demo1234` |
| Admin | `admin@example.com` | `demo1234` |

All products and images are invented. No real payments are taken and nothing is shipped.

## Screenshots

| Home | Product |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Product page](docs/screenshots/product.png) |

| Price bands | Checkout |
| --- | --- |
| ![Store page](docs/screenshots/store.png) | ![Checkout](docs/screenshots/checkout.png) |

On a phone:

<img src="docs/screenshots/mobile.png" alt="Home page on a phone" width="240">

| Admin: products | Admin: orders |
| --- | --- |
| ![Admin products](docs/screenshots/admin-products.png) | ![Admin orders](docs/screenshots/admin-orders.png) |

## Features

**Shop**
- Browse by category menu: product grids, price-band store pages and campaign pages with banners
- Search by product or category name (up to 40 results)
- Product page with image carousel and "Buy now"
- Cart that works before login and moves into your account when you log in
- Sign up and log in
- Delivery addresses (add and edit), checkout with cash on delivery
- Order history and order status tracking

**Admin dashboard**
- Categories: add, rename, move, delete
- Products: add with images, view details, delete
- Campaign pages: banners and product images for a category
- Orders: move each order through ordered, packed, shipped and delivered

**There is no seller panel.** There are shopper accounts and admin accounts, and every admin sees all products and orders.

**Not built:** online payment, product editing, reviews and ratings, wishlist, email, password reset.

## Stack

- **Front ends:** React 19, Redux, React Router, React-Bootstrap, Axios, Vite
- **API:** Node.js, Express 5, Mongoose, MongoDB, JWT, Multer

```
backend/     REST API (port 2000)
frontend/    shop (port 3000)
admin-app/   admin dashboard (port 4000)
shared/      sample catalog, images and the demo mode mock API
```

## Run it locally (Windows)

You need:
- [Node.js](https://nodejs.org) 22.22 or newer (24 LTS is fine)
- MongoDB: either [MongoDB Community Server](https://www.mongodb.com/try/download/community) on your PC, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- [Git](https://git-scm.com)

The commands below are for Command Prompt. If PowerShell refuses to run `npm` because of its execution policy, type `npm.cmd` instead.

### 1. Get the code and install

```bat
git clone https://github.com/thekaranjoshi/edukart.git
cd edukart
npm run install:all
```

### 2. Configure the API

```bat
copy backend\.env.example backend\.env
notepad backend\.env
```

Fill in:

| Setting | What to put |
| --- | --- |
| `MONGO_URI` | Keep the default for MongoDB on your PC. For Atlas, paste your connection string with `/edukart` as the database name, and allow your IP address under Network Access. |
| `JWT_SECRET` | A long random string. Generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `ADMIN_EMAIL` | Email for your admin account |
| `ADMIN_PASSWORD` | 8 to 72 characters |

`PORT`, `PUBLIC_BASE_URL` and `CLIENT_ORIGINS` only need changing if you change ports or hosts. `AUTH_RATE_LIMIT` is optional (default 30 login or signup attempts per 15 minutes).

### 3. Create the admin account and sample data

```bat
cd backend
npm run seed:sample
cd ..
```

Use `npm run seed` instead for the admin account only. There is no public admin signup: this script is how the first admin is created. Sample data is only loaded into an empty store.

### 4. Start

Open three terminals in the `edukart` folder and run one command in each:

```bat
npm start --prefix backend
```
```bat
npm start --prefix frontend
```
```bat
npm start --prefix admin-app
```

The shop is at <http://localhost:3000>, the admin dashboard at <http://localhost:4000>, and the API at `http://localhost:2000/api`.

The front ends need no configuration for this setup. To change the API address, copy their `.env.example` to `.env` and edit it.

## Demo mode

Build and preview the static demo on your own PC:

```bat
npm run build:demo
npm run preview:demo
```

Then open the address Vite prints, followed by `/edukart/`. Pushing to `main` deploys the same build to GitHub Pages through [`.github/workflows/deploy-demo.yml`](.github/workflows/deploy-demo.yml). This needs **Settings > Pages > Source: GitHub Actions** in the repository.

## Notes and limitations

- Uploaded images (JPEG, PNG, GIF or WebP, up to 2 MB) are stored on the local disk in `backend/src/uploads`. They are not synced or backed up, and are lost on hosts with temporary disks.
- The login token is kept in `localStorage`.
- Demo mode imitates the API in the browser. It is for showing the screens and is not a security boundary.
- There are no automated tests in this repository.
- This is a learning project and has not been hardened for running a real store.
