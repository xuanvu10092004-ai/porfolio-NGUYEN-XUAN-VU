# VUXN.AI — Nguyễn Xuân Vũ Portfolio

Personal Showcase & Collaboration portfolio for **Nguyễn Xuân Vũ (VUXN.AI)** — AI & Web Application Developer.

## Highlights
- **Interactive 3D Lanyard Badge** powered by React Three Fiber & Three.js with damped spring-pendulum physics and a zero-allocation Bezier fabric ribbon.
- **Bilingual Support (`VIE` / `ENG`)** with instant switching and persistent preference.
- **Dark Emerald Minimalist UI** featuring spotlight cards, scroll progress bar, active scroll spy, staggered reveal animations, and custom 3D AI robot mascots.
- **Interactive Project Showcase** with category filters, architecture detail modal, GitHub links, and live Vercel demos.

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **3D & Physics:** Three.js, `@react-three/fiber`, `@react-three/drei` + custom damped spring-pendulum physics

## Project Structure
```text
├── public/
│   └── images/           # Portrait & 3D AI robot mascot assets
├── src/
│   ├── components/
│   │   ├── Lanyard3D.tsx       # Interactive 3D physics lanyard card
│   │   ├── Navbar.tsx          # Glassmorphism navbar, scroll spy & VIE/ENG switcher
│   │   ├── ProjectModal.tsx    # Accessible project architecture modal
│   │   ├── RobotMascot.tsx     # Animated AI robot mascot wrapper
│   │   └── SpotlightCard.tsx   # Cursor-tracking spotlight card
│   ├── data/
│   │   └── portfolioData.ts    # Bilingual content, skills, services & projects
│   ├── App.tsx                 # Main 6-section layout
│   ├── index.css               # Theme tokens & global styles
│   └── main.tsx                # Application entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## Getting Started
```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Updating Content
- **Portrait on 3D Badge:** Replace `public/images/profile.jpg`.
- **Projects / Links / Copy (`VIE` & `ENG`):** Edit `src/data/portfolioData.ts`.
