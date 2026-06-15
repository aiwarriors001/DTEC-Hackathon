# தமிழொலி — Tamizholi

> **Tamizholi** is a classical Tamil phonology and pronunciation learning platform built for the DTEC Hackathon. It combines AI-powered pronunciation evaluation with interactive Sangam literature exploration.

---

## ✨ Features

- 🎙️ **AI Tamil Speech Checker** — AI-powered pronunciation evaluation for Tamil sounds
- 🔤 **செம்மொழி ஒலியியல் ஊடாட்டம்** — Interactive voice cards for ல, ள, ழ, ந, ண, ன, ர, ற, த, ட sounds
- 📚 **Sangam Literature** — Explore classical Tamil works like Tolkappiyam, Thirukkural, Silapathikaram
- 🗓️ **Sangam Timeline** — Historical timeline of Tamil literary milestones
- 🔐 **Login / Signup** — In-page authentication modals with validation
- 📱 **Fully Responsive** — Mobile-first design with hamburger menu
- 🎨 **Premium UI** — Glassmorphism, micro-animations, and Tamil cultural aesthetics

---

## 🗂️ Project Structure

```
tamizholi/
├── index.html                  # Entry HTML — sets Tamil lang, fonts, title
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite build configuration
├── tsconfig.json               # TypeScript configuration
├── .env.example                # Environment variable template
├── .gitignore
│
└── src/
    ├── main.tsx                # React app entry point
    ├── App.tsx                 # Root component — navbar, hero, all sections, modals
    ├── index.css               # Global styles and design tokens
    ├── data.ts                 # Static content — literature cards, roadmap, pronunciation data
    ├── types.ts                # TypeScript interfaces and types
    │
    └── components/
        ├── HeroScene.tsx            # Animated 3D Tamil letter background (WebGL/canvas)
        ├── AIPronunciationEvaluator.tsx  # Interactive voice cards with TTS playback
        ├── SangamLiterature.tsx     # Sangam books showcase with poems
        ├── SangamTimeline.tsx       # Historical literary timeline
        ├── LearningRoadmap.tsx      # Step-by-step Tamil learning path
        ├── CultureShowcase.tsx      # Tamil culture & heritage cards
        ├── StatsCounter.tsx         # Animated statistics counters
        └── ReferencesList.tsx       # External Tamil library resources
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/aiwarriors001/DTEC-Hackathon.git
cd DTEC-Hackathon

# Switch to the main site branch
git checkout main-site
```

```bash
# 2. Install dependencies
npm install
```

```bash
# 3. Set up environment variables (if needed)
cp .env.example .env.local
# Edit .env.local and add your API keys
```

```bash
# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with hot reload |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Animations | Framer Motion (`motion/react`) |
| Icons | Lucide React |
| Fonts | Anek Tamil, Plus Jakarta Sans, Space Grotesk (Google Fonts) |
| Styling | Vanilla CSS + Tailwind utility classes |
| Speech | Web Speech API (SpeechSynthesis) |

---

## 🌐 Sections

| Section | Anchor | Description |
|---|---|---|
| Hero | `#mugappu` | Full-screen landing with animated Tamil letters |
| About Tamil | `#about` | History and significance of the Tamil language |
| Sangam Literature | `#sangam` | Interactive showcase of classical Tamil texts |
| Timeline | `#kalakkodu` | Historical roadmap of Sangam literature |
| Pronunciation Practice | `#semmozhi` | AI-assisted phonology interactive cards |
| Contact | `#todarpugal` | Contact form and platform information |

---

## 📁 Branch Structure

| Branch | Purpose |
|---|---|
| `main-site` | Tamizholi landing and learning platform (this branch) |

---

## 🏆 Built For

**DTEC Hackathon** — AI Warriors Team (`aiwarriors001`)

---

*© 2026 தமிழொலி ஆய்வகம் — Tamizholi Research Lab. All rights reserved.*
