# IndiaHomez — Premium Real Estate Website

A premium, fully-functional real estate website for **indiahomez.com**, built as a static site that runs on GitHub Pages.

## ✨ Features

- **Premium design** — Navy (`#001C66`) + Orange (`#FE6601`) palette extracted from the brand logo, serif/sans typography, refined spacing.
- **Fully functional** — not a static mockup:
  - Hero search bar (filters by type, city, budget → listings page)
  - Property listings page with live filtering (type, city, budget), sorting (price, name), and pagination
  - Property detail pages with image gallery, specs, amenities, agent card, and enquiry CTA
  - Save/shortlist favorites (persisted in `localStorage`)
  - Animated stat counters, scroll-reveal animations, mobile-responsive nav
  - Contact / "Add Listing" form with validation + toast feedback
- **Multi-page** — Home, Properties, Property Detail, About, Contact
- **Responsive** — works on mobile, tablet, and desktop
- **No build step** — plain HTML, CSS, and vanilla JavaScript. No frameworks, no dependencies.

## 📁 Structure

```
indiahomez/
├── index.html          # Homepage (hero, categories, featured, process, CTA)
├── listings.html       # Property listings with filters & sorting
├── property.html       # Individual property detail (loaded via ?id=)
├── about.html          # About / story / values
├── contact.html        # Contact & add-listing form
├── css/style.css       # All styles
├── js/app.js           # Data + all interactions
├── images/             # Logo & favicon
├── CNAME               # indiahomez.com (for GitHub Pages custom domain)
└── .nojekyll           # Tells GitHub Pages to skip Jekyll processing
```

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `indiahomez`).
2. Push this folder's contents to the repo:
   ```bash
   cd indiahomez
   git init
   git add .
   git commit -m "Initial build: IndiaHomez website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/indiahomez.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `GitHub Pages` and **Branch** to `main` / `/ (root)`.
5. The **CNAME** file already contains `indiahomez.com`, so the site will be served at that domain.
6. At your domain registrar / Hostinger, point the domain's DNS **A record** to GitHub Pages:
   - **A records:** `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or add a **CNAME record** for `@` → `<your-username>.github.io`
7. Wait for DNS propagation, then visit **indiahomez.com**.

> ⚠️ DNS propagation can take up to 24–48 hours. GitHub Pages serves HTTPS automatically.

## 🔧 Customizing

- **Property data:** Edit the `PROPERTIES` array in `js/app.js` to add, edit, or remove listings. Each entry includes title, type, location, price, BHK, area, builder, image URL, amenities, and agent info.
- **Images:** Property images use Unsplash URLs. Replace `img` values with your own image URLs or local files in `images/`.
- **Contact details:** Update phone, email, and address in `contact.html` and `renderFooter()` in `js/app.js`.
- **Brand colors:** All palette tokens are defined as CSS variables at the top of `css/style.css` (`--navy`, `--orange`, etc.).

## 🌐 Local Preview

```bash
cd indiahomez
python3 -m http.server 8000
# open http://localhost:8000
```

---

Built with a premium, handcrafted feel — not AI-templated.
