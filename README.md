# 🐱 Cat Blog – React Single Page Application

A responsive, cat‑themed blog and community UI built with **React** and **React Router**.  
It includes a landing page, blog/community section with admin controls, authentication UI, and static info pages like About and Contact.

> 💡 This README is generic enough to work whether you use Vite or Create React App.  
> Update the scripts section if your `package.json` is different.

---

## ✨ Features

- **SPA with React Router**
  - `/` – Hero landing page + sections (About, cards, CTA)
  - `/blog` – Blog & community posts (mock data with likes, shares, filters, admin panel)
  - `/about` – About page describing the project
  - `/contact` – Contact page with clean form & contact info
  - `/login` – Login page with email/password form
  - `*` – 404 / Not Found page

- **Layout**
  - Persistent **Navbar** with:
    - Logo
    - Desktop & mobile menus (separate components)
    - Login button
  - **MainLayout** that wraps all pages
  - **Footer** with contact info, quick links & social icons

- **Blog / Community UI**
  - Mock posts (replace later with real API)
  - Admin-like controls (edit, delete, publish/unpublish)
  - Category filters and search field (search state ready to extend)
  - Like / Comment / Share actions (handled in local state)
  - Community stats sidebar

- **Auth UI**
  - `LoginForm` with email & password fields
  - Uses a simple `useAuthStore` (Zustand-style store) to save user info
  - Redirects to `/` after login

- **Styling**
  - Utility‑class style (Tailwind‑like) for spacing, colors, and responsiveness
  - Smooth transitions and hover states
  - Mobile‑first responsive design

- **Icons & Visuals**
  - React Icons (`react-icons`) for social/contact/blog icons
  - Local image assets for hero/sections (`bg`, `blob`, `cats`, `cat`, `catPaw`, `logo`)

---

## 🧩 Tech Stack

- **React**
- **React Router DOM**
- **(Optional) Tailwind CSS or custom utility CSS** (based on `index.css` setup)
- **Zustand** or similar for `useAuthStore` (auth state)

> Make sure these libraries exist in your `package.json`. If not, install them with the commands below.

---

## 📁 Project Structure (simplified)

```bash
src/
  App.jsx
  main.jsx / index.jsx
  index.css

  router/
    AppRouter.jsx

  layouts/
    MainLayout.jsx

  pages/
    Home.jsx
    About.jsx
    Contact.jsx
    Blog.jsx
    NotFound.jsx

  features/
    Auth/
      Login.jsx
      LoginForm.jsx
      store.js     # (auth store – not shown here but required)

  components/
    Navbar/
      Navbar.jsx
      DesktopMenu.jsx
      MobileMenu.jsx
    Footer/
      Footer.jsx

  assets/
    bg.png
    blob.png
    cats.png
    cat.jpg
    catPaw.jpg
    logo.png
```

> Note: Adjust names/paths if your actual structure is slightly different.

---

## 🚀 Getting Started

### 1. Prerequisites

- **Node.js** (v16+ recommended)
- **npm** or **yarn**

Check versions:

```bash
node -v
npm -v
```

### 2. Clone the Repository

```bash
git https://github.com/EsraaSoliman2003/Cat-Blog.git
cd Cat-Blo
```

### 3. Install Dependencies

If you’re using **npm**:

```bash
npm install
```

Or with **yarn**:

```bash
yarn
```

Make sure you have (or add) these packages if they are missing:

```bash
npm install react-router-dom react-icons
npm install zustand             # for useAuthStore
```

> If you used **Vite**, it is usually installed as a devDependency already.

### 4. Run the App in Development

For **Vite** (most common with this structure):

```bash
npm run dev
```

For **Create React App**:

```bash
npm start
```

Then open your browser at:

```text
http://localhost:5173   # Vite default
# or
http://localhost:3000   # CRA default
```

---

## 🧪 Available Scripts (example)

Check your `package.json` and update this section if needed.

```jsonc
{
  "scripts": {
    "dev": "vite",             // or "start": "react-scripts start"
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  }
}
```

Common commands:

```bash
npm run dev      # start dev server
npm run build    # create production build
npm run preview  # preview production build (Vite)
```

---

## 🧱 Routing Overview

| Path      | Component  | Description                   |
|----------|-----------|-------------------------------|
| `/`      | `Home`    | Landing page + sections       |
| `/blog`  | `Blog`    | Blog/community feed           |
| `/about` | `About`   | About Cat Blog                |
| `/contact` | `Contact` | Contact form & info         |
| `/login` | `Login`   | Login screen                  |
| `*`      | `NotFound`| 404 page                      |

Routes are configured in: **`src/router/AppRouter.jsx`**.

---

## 🧮 State & Logic

- **Auth Store (`useAuthStore`)**
  - Stores the logged‑in user (e.g. `{ email }`)
  - Used by Navbar to detect if a user is logged in
  - Extend it to handle logout, roles, etc.

- **Blog Logic**
  - Uses local component state (`useState`) for posts
  - `mockPosts` simulates API data
  - Handlers:
    - `handleAddPost` – create a new post
    - `handleEditPost` / `handleUpdatePost` – edit an existing post
    - `handleDeletePost` – delete a post (with `window.confirm`)
    - `togglePublish` – switch between draft/published
    - `handleLike` – toggle like/Unlike with counters
  - `activeCategory` filters posts
  - `searchQuery` is ready to be used to filter posts by title/content

> Later, you can replace all mock data & handlers with real API calls (e.g. Axios, Fetch, React Query).

---

## 🎨 Styling & Theming

- The app uses a **light theme** with classes like:
  - `bg-primary`, `bg-lightBg`, `text-darkText`, `text-lightText`, etc.
- Animations on:
  - Navbar mobile menu (`MobileMenu.css`)
  - Buttons and cards via `transition-all`, `hover:` classes
- Make sure your `index.css` defines the custom colors and any Tailwind/utilities you use.

Example design tokens (pseudo‑code, not real CSS):

```css
:root {
  --color-primary: #b1a693;
  --color-light-bg: #f9f7f4;
  --color-dark-text: #1f1f1f;
  --color-gray-text: #6b7280;
}
```

---

## 🔧 How to Customize

- **Change branding**  
  - Replace images in `src/assets` (logo, hero images, cats photos).
  - Update text content in pages: `Home.jsx`, `About.jsx`, `Contact.jsx`, `Blog.jsx`, `Footer.jsx`.

- **Connect to real backend**
  - Replace `mockPosts` in `Blog.jsx` with data from your API.
  - Move CRUD logic into services or hooks.

- **Improve auth**
  - Extend `useAuthStore` to handle JWT, refresh, roles, etc.
  - Protect certain routes (e.g. admin actions) with route guards.

---

## 🧹 Code Quality (Optional)

Recommended tools (configure as you like):

- **ESLint** for linting
- **Prettier** for formatting
- **Husky** + **lint-staged** for pre‑commit checks

---

## 📦 Production Build

For Vite:

```bash
npm run build
npm run preview   # optional, to test build locally
```

This will generate an optimized production build (usually in a `dist/` folder).  
Deploy the contents of that folder to any static hosting service (Netlify, Vercel, GitHub Pages, etc).

---

## 🐾 License

Add your preferred license here, e.g. MIT:

```text
MIT License © Your Name
```

---

## 🙌 Credits

This project UI is inspired by a cozy, cat‑themed blog/community experience.  
Feel free to modify, extend, or integrate it into a larger application.
