# 🌾 Waipuna Bakery

A premium, editorial-style marketing website for **Waipuna Bakery** in Mount Wellington, Auckland. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

This project is fully ready for local development, export to GitHub, and seamless deployment on **Netlify** or **Vercel**.

---

## ✨ Features & Aesthetic Choices

- **Editorial Aesthetic Design**: Framed layouts, thin borders, beautiful typography, and elegant, high-contrast colors inspired by high-end modern food magazines.
- **Micro-Animations**: Framer Motion transitions, hover feedbacks, and staggered lists that feel incredibly fluid and polished.
- **Responsiveness**: Beautifully styled for all screen sizes, from mobile phones to high-resolution desktop screens.
- **Interactive Routing**: A seamless client-side single-page router for instant transition between home, menu, reviews, and visit views.
- **Local Asset Hosting**: All high-quality bakery and coffee images are pre-bundled and stored locally under `public/images/` for instant load times and reliable asset delivery.

---

## 🚀 Quick Start (Local Development)

To run this project locally, ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

1. **Extract / Clone the repository** and navigate to the project directory:
   ```bash
   cd waipuna-bakery
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser to view the application.

---

## 📦 Production Build

To compile the application into optimized static assets ready for hosting:

```bash
npm run build
```

This will create a production-ready `dist/` folder containing the static HTML, CSS, and bundled JavaScript.

---

## 🌐 Netlify & GitHub Deployment

This project contains everything needed for direct and automated deployment:

1. **GitHub Import**: Push this project folder to a new GitHub repository.
2. **Netlify Setup**: 
   - Connect your GitHub repository to Netlify.
   - Set the **Build Command** to: `npm run build`
   - Set the **Publish Directory** to: `dist`
3. **SPA Redirect Handling**: The project includes a pre-configured `netlify.toml` file at the root. This automatically configures Netlify to handle single-page application redirects so that reloading the page on sub-routes like `/menu` or `/visit` works seamlessly without 404 errors.

---

## 📁 Project Structure

```text
├── public/
│   └── images/               # High-resolution local image files
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        # Editorial navigation bar & mobile menu
│   │   └── Router.tsx        # Custom SPA router & client links
│   ├── pages/
│   │   ├── About.tsx         # Philosophy & bento grid story page
│   │   ├── Home.tsx          # Dynamic landing page & quick selection
│   │   ├── Menu.tsx          # Interactive cabinet list with filters
│   │   ├── Reviews.tsx       # Verified community review cards
│   │   └── Visit.tsx         # Location cards, contact info & vector transit map
│   ├── App.tsx               # Main application layout manager
│   ├── index.css             # Tailwind theme overrides & paper texture classes
│   └── main.tsx              # Application React entry point
├── index.html                # HTML mount page
├── package.json              # Standard npm package configurations
├── netlify.toml              # Production redirect rules for SPA routes
└── tsconfig.json             # TypeScript project definitions
```

---

*Crafted for Mount Wellington, Auckland • Waipuna Bakery © 2026*
