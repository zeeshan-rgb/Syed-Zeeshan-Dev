# Syed Zeeshan Mehdi — Portfolio

A premium, Awwwards-level personal portfolio built with cutting-edge web technologies. Features a dark luxury theme, 3D animations, glassmorphism, and cinematic interactions.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css)
![Three.js](https://img.shields.io/badge/Three.js-R3F-black?style=flat-square&logo=three.js)

## ✨ Features

- **3D Hero Scene** — Floating geometry, particle fields, and dynamic lighting
- **Dark Luxury Theme** — Glassmorphism, aurora gradients, and neumorphism
- **Cinematic Animations** — Framer Motion, GSAP, scroll-triggered reveals
- **Custom Cursor** — Dot + glow trail with hover scaling
- **Magnetic Buttons** — Spring-physics cursor-following buttons
- **3D Tilt Cards** — Perspective transforms on mouse movement
- **Responsive Design** — Mobile-first, works on all devices
- **SEO Optimized** — Schema.org, Open Graph, sitemap, robots.txt
- **Performance** — Lazy loading, code splitting, optimized imports

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| 3D | React Three Fiber + Three.js + Drei |
| Animation | Framer Motion |
| Icons | Lucide React + React Icons |
| Utilities | clsx + tailwind-merge |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/zeeshan-rgb/portfolio.git

# Navigate to the project
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Root layout with fonts & SEO
│   ├── page.tsx         # Main page (all sections)
│   ├── globals.css      # Design system & custom CSS
│   ├── sitemap.ts       # Dynamic sitemap
│   └── robots.ts        # Robots configuration
├── components/
│   ├── 3d/              # Three.js / R3F components
│   │   ├── HeroScene.tsx
│   │   ├── FloatingGeometry.tsx
│   │   └── ParticleField.tsx
│   ├── layout/          # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── PageLoader.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── CustomCursor.tsx
│   └── ui/              # Reusable UI components
│       ├── MagneticButton.tsx
│       ├── GlassCard.tsx
│       ├── SectionHeading.tsx
│       ├── AnimatedCounter.tsx
│       ├── TiltCard.tsx
│       └── Badge.tsx
├── sections/            # Page sections
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Clients.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Certifications.tsx
│   ├── Education.tsx
│   ├── Achievements.tsx
│   ├── GitHub.tsx
│   ├── Blog.tsx
│   ├── Testimonials.tsx
│   └── Contact.tsx
├── hooks/               # Custom React hooks
│   ├── useMousePosition.ts
│   ├── useScrollProgress.ts
│   └── useMagnetic.ts
├── lib/                 # Utilities
│   ├── utils.ts
│   └── animations.ts
└── data/                # Static content data
    ├── personal.ts
    ├── skills.ts
    ├── clients.ts
    ├── projects.ts
    └── experience.ts
```

## 🎨 Customization

All personal content is stored in `src/data/` files:
- **personal.ts** — Name, bio, contact info, social links
- **skills.ts** — Skill categories and individual skills
- **clients.ts** — Enterprise client engagements
- **projects.ts** — Featured project showcases
- **experience.ts** — Work history, education, certifications, achievements

## 🌐 Deployment (Vercel)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js — click **Deploy**
4. Set your custom domain (optional)

### Environment Variables

No environment variables required for the base portfolio.

## 📄 License

MIT License — feel free to use this as a template for your own portfolio.

---

Built with ❤️ by Syed Zeeshan Mehdi
