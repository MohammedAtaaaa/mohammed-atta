# Mohammed Atta — Portfolio

Premium personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Three.js.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion + GSAP
- **3D:** Three.js (@react-three/fiber)
- **Icons:** Lucide React + Custom SVG
- **UI:** Glassmorphism, dark-mode-only

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, color system, utilities
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Main page composing all sections
├── components/
│   ├── effects/
│   │   ├── CustomCursor.tsx  # Animated cursor follower
│   │   ├── LoadingScreen.tsx # Animated loading screen
│   │   ├── ParticleField.tsx # Three.js particle background
│   │   └── ScrollProgress.tsx # Scroll progress indicator
│   ├── sections/
│   │   ├── About.tsx         # About / bio section
│   │   ├── Contact.tsx       # Contact form + social links
│   │   ├── Footer.tsx        # Site footer
│   │   ├── Projects.tsx     # Project cards, each linking to its repo
│   │   ├── Hero.tsx          # Hero with typing effect
│   │   ├── Journey.tsx       # Tech journey timeline
│   │   ├── Navbar.tsx        # Fixed navigation bar
│   │   └── Skills.tsx        # Skills with animated bars
│   └── ui/
│       ├── GlassCard.tsx     # Reusable glassmorphism card
│       ├── Icons.tsx         # Custom SVG brand icons
│       └── SectionHeading.tsx # Reusable section header
└── lib/
    └── utils.ts              # cn() utility
```

## Deploy on Vercel

1. Push this repo to GitHub
2. Import in [Vercel](https://vercel.com/new)
3. Deploy — no extra config needed

## License

MIT
