# 🚀 Rana Ahmad — Developer Portfolio

A modern, animated developer portfolio built with Next.js 15, Framer Motion, and Tailwind CSS. Features an interactive particle background with animated dots, glassmorphism design, dark/light mode, and smooth scroll animations.

---

## ✨ Features

- **Animated Particle Background** — Canvas-based dots with mouse-repulsion physics and colored connections
- **Custom Cursor** — Smooth lagging ring cursor with hover effects
- **Typing Animation** — Cycles through developer titles in the hero
- **Framer Motion** — Scroll reveal, page load stagger, hover/tap animations
- **Glassmorphism** — Frosted glass cards with backdrop blur
- **Dark / Light Mode** — Toggle with localStorage persistence + system preference detection
- **Orbital Rings** — Animated rings in the hero section
- **Skill Bars** — Animated width bars triggered on scroll entry
- **Project Cards** — Hover overlay with GitHub + Demo buttons
- **Animated Timeline** — Experience section with growing connector line
- **Fully Responsive** — Mobile, tablet, desktop
- **Custom Scrollbar** — Gradient-colored scrollbar

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Type Animation | Typing effect |
| React Icons | Icons |
| Google Fonts (Syne + Space Grotesk) | Typography |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Main page assembling sections
│   └── globals.css         # CSS variables, global styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Fixed navbar with mobile menu
│   │   ├── Footer.tsx      # Footer with social links
│   │   └── ThemeProvider.tsx  # Dark/light context
│   ├── sections/
│   │   ├── Hero.tsx        # Hero with typing + orbital rings
│   │   ├── About.tsx       # About with floating badges + stats
│   │   ├── Skills.tsx      # Icon grid + animated bars
│   │   ├── Projects.tsx    # Glass cards with hover overlay
│   │   ├── Experience.tsx  # Animated timeline
│   │   └── Contact.tsx     # Form + social links
│   └── ui/
│       ├── ParticleBackground.tsx  # Canvas particle system
│       ├── CustomCursor.tsx        # Custom cursor + ring
│       └── SectionWrapper.tsx     # Scroll reveal wrapper
```

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

```bash
# 1. Navigate to project folder
cd rana-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

---

## 🌐 Deployment Options

---

### Option 1: Vercel (RECOMMENDED — Free, Easiest, Fastest)

Vercel is made by the same team as Next.js. Perfect fit, zero config needed.

#### Method A: Deploy via CLI (2 minutes)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Inside your project folder, run:
vercel

# Follow the prompts:
# → Set up and deploy? Yes
# → Which scope? (your account)
# → Link to existing project? No
# → Project name: rana-portfolio
# → Directory: ./  (press Enter)
# → Build command: npm run build (press Enter)
# → Output directory: .next (press Enter)

# Your site is LIVE! Vercel gives you a URL like:
# https://rana-portfolio.vercel.app
```

#### Method B: Deploy via GitHub (Recommended for updates)

```bash
# Step 1: Push your code to GitHub
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rana-portfolio.git
git push -u origin main

# Step 2: Go to https://vercel.com
# Step 3: Click "Add New Project"
# Step 4: Import your GitHub repository
# Step 5: Click "Deploy" — done!

# Future updates: just git push → auto-deploys
git add .
git commit -m "Update portfolio"
git push
```

#### Custom Domain on Vercel (Optional)
1. Go to your project on vercel.com
2. Settings → Domains
3. Add your domain (e.g., `ranaahmad.dev`)
4. Update DNS records at your domain registrar

---

### Option 2: Netlify (Also Free)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=.next

# Or via GitHub:
# 1. Push to GitHub (same as above)
# 2. Go to netlify.com → New site from Git
# 3. Connect your repo
# 4. Build command: npm run build
# 5. Publish directory: .next
# 6. Deploy!
```

---

### Option 3: GitHub Pages (Free, static export)

Add to `next.config.js`:
```js
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}
```

Then:
```bash
npm run build
# Outputs to /out folder

# Push the /out folder to a gh-pages branch
# Enable GitHub Pages in repo Settings → Pages
```

---

### Option 4: Railway / Render (Node.js server)

For full server-side features:

```bash
# On Railway.app:
# 1. Connect GitHub repo
# 2. Add env: PORT=3000
# 3. Start command: npm start
# 4. Deploy

# Build command: npm run build
# Start command: npm start
```

---

## 🎨 Customization Guide

### Update Your Info

| File | What to change |
|---|---|
| `src/components/sections/Hero.tsx` | Name, tagline, social links |
| `src/components/sections/About.tsx` | Bio, interests, stats |
| `src/components/sections/Skills.tsx` | Skills and proficiency levels |
| `src/components/sections/Projects.tsx` | Project titles, descriptions, GitHub links |
| `src/components/sections/Experience.tsx` | Jobs, education, dates |
| `src/components/sections/Contact.tsx` | Email, social handles, location |
| `src/app/layout.tsx` | Page title, meta description |

### Change Color Scheme

Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --accent-1: #6366f1;  /* Change to any color */
  --accent-2: #06b6d4;
  --accent-3: #ec4899;
}
```

### Add Your Photo

Replace the emoji in `About.tsx` with a real image:
```tsx
import Image from 'next/image'
<Image src="/photo.jpg" alt="Rana Ahmad" width={320} height={320} className="rounded-3xl" />
```
Place your photo at `public/photo.jpg`.

### Connect Contact Form

To make the form functional, use [Formspree](https://formspree.io):
```tsx
// In Contact.tsx, change the form action:
const handleSubmit = async (e) => {
  e.preventDefault()
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formState),
    headers: { 'Content-Type': 'application/json' },
  })
  if (response.ok) setSubmitted(true)
}
```

---

## 📦 Dependencies

```json
{
  "next": "15.1.0",
  "react": "^18.3.1",
  "framer-motion": "^11.11.17",
  "react-type-animation": "^3.2.0",
  "react-icons": "^5.3.0",
  "tailwindcss": "^3.4.16",
  "typescript": "^5"
}
```

---

## 🐛 Troubleshooting

**"Module not found" errors**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Hydration errors**
The ThemeProvider handles this with `suppressHydrationWarning`. If you see errors, ensure `'use client'` is at the top of interactive components.

**Fonts not loading**
Fonts use `next/font/google` which requires internet access during build. In offline environments, fonts fall back to system fonts.

**Canvas not showing particles**
The canvas requires a browser environment. It will not render in SSR — this is handled with `'use client'` directive.

---

## 📄 License

MIT License. Feel free to use this as a template for your own portfolio.

---

Built with 💜 by Rana Ahmad
