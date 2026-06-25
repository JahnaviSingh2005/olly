# OLLY Homepage Clone (React + Vite + Tailwind CSS)

A visually rich, highly responsive, and premium homepage clone of [olly.com](https://www.olly.com), developed using React, Vite, and Tailwind CSS. This is a learning/practice project showcasing modern frontend development patterns, clean component architecture, and responsive design.

---

## 🎨 Project Overview

This project is a pixel-perfect homepage clone of OLLY's wellness store. It structure mimics the official website's sections, typography, and color schemes.

### Core Features
- **Announcement Bar:** Standard top-strip banner for site-wide promotions.
- **Interactive Header:** Premium navigation bar with category links, search, cart icon, and responsive mobile burger menu.
- **Hero Banner:** Bold header banner showcasing high-quality wellness branding, call-to-actions, and styled typography.
- **Re-usable Story Sections:** Dynamic product sections (e.g., Gut Health, Women's Wellness, Mood Support) populated using structured data.
- **Product Cards:** Interactive card components featuring hover effects, price tags, and quick-add indicators.
- **Newsletter Signup:** Clean email subscription module styled with brand theme.
- **Footer:** Detailed multi-column footer containing site links, copyright information, and social icons.

---

## 🛠️ Tech Stack & Design Tokens

### Technology Stack
- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + PostCSS
- **Icons:** Lucide React

### Brand Color Tokens (configured in `tailwind.config.js`)
- `cream` (`#FFF8EA`) - Warm page background color.
- `charcoal` (`#211C16`) - Primary text and header background.
- `olly-yellow` (`#FFC72C`) - Hero buttons, call-to-actions, and newsletter accents.
- `gut-green` (`#2F7A52`) - Accent coloring for Gut Health section.
- `women-pink` (`#E0607E`) - Accent coloring for Women's Wellness section.
- `mood-purple` (`#6F5FB5`) - Accent coloring for Mood Support section.

---

## 📋 System Requirements & Dependencies

To install and run this project, your environment must meet the following requirements:

### 1. Prerequisites
- **Node.js**: Version 18.0.0 or higher (Recommended: `v24.0.0+` / LTS)
- **NPM**: Version 9.0.0 or higher (usually bundled with Node.js)

### 2. Dependencies (installed via package manager)
- **Production Dependencies**:
  - `react`: `^18.2.0`
  - `react-dom`: `^18.2.0`
  - `lucide-react`: `^0.383.0`
- **Development Dependencies**:
  - `vite`: `^5.2.0`
  - `@vitejs/plugin-react`: `^4.2.1`
  - `tailwindcss`: `^3.4.3`
  - `postcss`: `^8.4.38`
  - `autoprefixer`: `^10.4.19`

---

## 🚀 Setup, Installation & Verification

### Step 1: Verify System Requirements
Verify that Node.js and NPM are installed on your machine:
```bash
# Check Node.js version
node -v

# Check NPM version
npm -v
```

### Step 2: Clone and Navigate to Directory
```bash
cd olly-clone
```

### Step 3: Install Dependencies
If `node_modules` is not present, install all required dependencies listed in `package.json`:
```bash
npm install
```

### Step 4: Run Locally
Start the local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### Step 5: Build for Production
To generate optimized production-ready assets:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

---

## 📂 Project Structure

```
olly-clone/
├── index.html              # HTML entry shell (loads Google Fonts)
├── tailwind.config.js      # Brand colors, typography, & screen breakpoints
├── postcss.config.js       # PostCSS configuration
├── vite.config.js          # Vite React plugin setup
├── package.json            # Scripts, dependency versions, and metadata
├── src/
│   ├── main.jsx            # Application entry point
│   ├── index.css           # Global Tailwind directives & base styles
│   ├── App.jsx             # Aggregates components (AnnouncementBar, Header, Hero, etc.)
│   ├── data/
│   │   └── content.js      # Structured content storage (titles, prices, images, layout data)
│   └── components/
│       ├── AnnouncementBar.jsx
│       ├── Header.jsx       # Brand navigation & hamburger dropdown menu
│       ├── Hero.jsx         # Header billboard promo
│       ├── StorySection.jsx # Reusable container for categories
│       ├── ProductCard.jsx  # Individual item tile with price/hover states
│       ├── Newsletter.jsx   # Newsletter input capture Form
│       └── Footer.jsx       # Social links & sitemap
```
