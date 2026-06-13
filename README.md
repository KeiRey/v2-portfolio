# Keimal Reyyan — Portfolio V2

[![Next.js Version](https://img.shields.io/badge/Next.js-16.2.9-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React Version](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/Animations-GSAP%20%26%20Motion-green?style=flat-square&logo=greensock)](https://gsap.com/)

A modern, highly animated, and premium developer portfolio built for **Keimal Reyyan**, a **Frontend Engineer** based in Indonesia. Designed with a clean aesthetic, fluid animations, dark/light theme options, and custom interactive components.

🌐 **Live Demo / Preview:** [https://v2.keimalcase.my.id/](https://v2.keimalcase.my.id/)

---

## ✨ Key Features & Interactions

*   **Premium Custom Preloader:** Smooth pre-loading screen transitions (`Preloader.tsx`) to set the tone for the design aesthetic.
*   **Dennis Snellenberg-inspired Hover Effect:** Interactive menu links with custom spring physics that dynamically follow the user's mouse pointer (`HoverImageLinks`).
*   **Parallax Footer:** A smooth parallax effect (`Footer.tsx`) that reveals itself as you reach the bottom of the viewport with morphing border radius.
*   **Lenis Smooth Scroll:** Native-feeling smooth scroll experience powered by Lenis (`LenisProvider.tsx`).
*   **Tactile Physics Elements:** Magnet buttons (`MagnetButton.tsx`) that pull towards the cursor, giving a tactile feeling to interactive buttons.
*   **Tracing Beam Timeline:** Interactive visual timeline component (`TracingBeam`) that highlights elements on scroll, used in both work experience and project history views.
*   **Dual View Mode (Timeline vs. List):** Let users view projects as a list (standard Dennis Snellenberg table style) or as an interactive timeline.
*   **Robust Custom Theme Engine:** Full support for system preferences, Dark Mode, and Light Mode with a custom toggle (`ThemeToggle.tsx`).
*   **Responsive Typography:** Premium local fonts including **Neue Montreal** and **Cal Sans** optimized for fast load times.

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js 16.2.9](https://nextjs.org/) (using App Router)
*   **Core Logic:** [React 19.2.4](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) with CSS variables
*   **Animation Libraries:** 
    *   [Motion (Framer Motion v12)](https://motion.dev/) (`motion/react`)
    *   [GSAP (GreenSock)](https://gsap.com/) (`gsap` and `@gsap/react`)
*   **Scroll Mechanics:** [Lenis Scroll](https://lenis.darkroom.engineering/) (`lenis`)
*   **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (`react-icons`)
*   **SEO & Metadata:** Automated `sitemap.ts` and `robots.ts` generators

---

## 📁 Project Structure

```bash
├── app/
│   ├── article/          # Project list / timeline page
│   ├── contact/          # Interactive contact page
│   ├── layout.tsx        # App layout with Lenis & Preloader wrappers
│   ├── page.tsx          # Landing / Hero page
│   ├── sitemap.ts        # Dynamic sitemap generator
│   └── globals.css       # Core Tailwind CSS imports & theme overrides
├── components/
│   ├── ui/               # Lower-level design components (e.g. Tracing Beam, Squiggly Text)
│   ├── CircularText.tsx  # Interactive circular typography component
│   ├── Footer.tsx        # Parallax sticky footer
│   ├── GradualBlur.tsx   # Text blur animations on scroll
│   ├── LenisProvider.tsx # Smooth scrolling context
│   ├── MagnetButton.tsx  # Physical cursor attract effect for buttons
│   ├── Preloader.tsx     # Site entry loader
│   ├── ScrollVelocity.tsx# Speed-controlled text ticker
│   ├── Shuffle.tsx       # Text shuffling/randomization utilities
│   └── ThemeToggle.tsx   # Light/Dark mode switcher
├── contexts/
│   └── ThemeContext.tsx  # Theme provider holding light/dark state
├── data/
│   ├── article.ts        # Mock data for projects & portfolio items
│   └── workExperience.ts # Work experience data (Falcon Pictures, Adatama, Telkomsel/SCC)
└── public/
    ├── fonts/            # Custom typefaces (Neue Montreal, CalSans)
    └── image/            # Portfolio screenshots and assets
```

---

## 🚀 Getting Started

To get a local copy up and running, follow these steps:

### 1. Prerequisites

Make sure you have Node.js installed on your system.

### 2. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/KeiRey/v2-portfolio.git

# Navigate into the project folder
cd v2-portfolio

# Install dependencies
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio live.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 💼 Work History (Featured in Site)

*   **Falcon Pictures — Frontend Engineer** (Jul 2024 - Present)
    *   Developed KlikFilm Smart TV apps.
    *   Built learning platforms for Edufy.
*   **PT. Adatama Teknologi — Frontend Engineer** (Sep 2023 - Jun 2024)
    *   Promotional and landing sites for cryptocurrency/blockchain platforms.
    *   Web3 wallet integration.
*   **PT. Sigma Cipta Caraka — Frontend Engineer** (Feb 2022 - Feb 2024)
    *   Built the IRIIS Dashboard for Telkomsel, enhancing operational efficiency by 80%.

---

## 📬 Contact Info

*   **Name:** Keimal Reyyan
*   **Email:** reyyankeimal1@gmail.com
*   **LinkedIn:** [linkedin.com/in/keimalreyyan](https://www.linkedin.com/in/keimalreyyan/)
*   **GitHub:** [github.com/keirey](https://github.com/keirey)
*   **Location:** Jakarta, Indonesia (GMT+7)
