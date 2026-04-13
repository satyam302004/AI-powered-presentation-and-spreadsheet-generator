# 🤖 AI File Agent

Generate professional **PowerPoint (.pptx)** and **Excel (.xlsx)** files from plain-language goals — powered by **Groq** (LLaMA 3.1) and **Next.js 14**.

---

## ✨ Features

- **Natural Language Input** — Describe your goal, the AI handles the rest
- **Intelligent Planning** — LLaMA 3.1 via Groq creates a complete content structure
- **PPTX Generation** — Multi-layout slides with themes, speaker notes, visual design
- **XLSX Generation** — Multi-sheet workbooks with formulas, formatting, auto-totals
- **Real-time Pipeline UI** — Live agent step progress with timing
- **Plan Preview** — See the AI's plan before the file is built
- **One-click Download** — File built in-browser, no cloud storage

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + Custom CSS Variables |
| AI Engine | Groq SDK → LLaMA 3.1 8B Instant |
| PPTX Builder | pptxgenjs |
| XLSX Builder | xlsx (SheetJS) |
| Icons | Heroicons v2 |
| Deployment | Vercel |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd ai-file-agent
npm install
```

### 2. Set Environment Variables

```bash
cp .env.local .env.local.bak
```

Edit `.env.local`:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> 🔑 Get a free Groq API key at [console.groq.com](https://console.groq.com)

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
ai-file-agent/
├── app/
│   ├── api/
│   │   ├── plan-structure/      # AI planning endpoint
│   │   │   └── route.ts
│   │   ├── generate-pptx/       # PPTX file builder endpoint
│   │   │   └── route.ts
│   │   └── generate-xlsx/       # XLSX file builder endpoint
│   │       └── route.ts
│   ├── globals.css              # Design system + animations
│   ├── layout.tsx               # Root layout + fonts
│   └── page.tsx                 # Main UI page
├── components/
│   ├── AgentSteps.tsx           # Live pipeline progress
│   ├── ExampleGoals.tsx         # Quick-fill example prompts
│   ├── HeroOrbit.tsx            # Background decorative orbs
│   ├── OutputTypeSelector.tsx   # PPTX vs XLSX toggle
│   ├── PlanPreview.tsx          # AI plan visualization
│   └── ResultCard.tsx           # Download success card
├── lib/
│   ├── groq.ts                  # Groq client + prompts
│   ├── pptx-builder.ts          # PptxGenJS slide builder
│   ├── xlsx-builder.ts          # SheetJS workbook builder
│   └── utils.ts                 # Helpers + example goals
├── types/
│   └── index.ts                 # TypeScript interfaces
├── .env.local                   # Environment variables
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎨 Design System

The UI uses a dark, high-contrast design with:

- **Volt** (`#C8FF00`) — Primary accent / CTA
- **Aurora** (`#7B61FF`) — Secondary accent / XLSX
- **Plasma** (`#FF6B6B`) — Error states
- **Ice** (`#A8EDEA`) — Tertiary stats
- **Obsidian** (`#090B11`) — Background

Fonts:
- **Clash Display** — Display headings
- **Cabinet Grotesk** — Body text
- **JetBrains Mono** — Labels, badges, code

---

## 🔌 API Routes

### `POST /api/plan-structure`
Plans the content structure using Groq AI.

**Request:**
```json
{
  "goal": "Create a pitch deck for an AI startup",
  "outputType": "pptx",
  "additionalContext": "Series A, B2B SaaS"
}
```

**Response:**
```json
{
  "plan": { "title": "...", "slides": [...] },
  "outputType": "pptx",
  "estimatedTime": 8
}
```

### `POST /api/generate-pptx`
Builds a `.pptx` file from a plan.

**Request:**
```json
{ "plan": { ...pptxPlan } }
```

**Response:**
```json
{
  "success": true,
  "fileName": "AI-Startup-Pitch-1234567890.pptx",
  "fileBase64": "...",
  "mimeType": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "stats": { "slides": 10, "generatedAt": "2024-..." }
}
```

### `POST /api/generate-xlsx`
Builds a `.xlsx` file from a plan.

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add `GROQ_API_KEY` in Vercel dashboard → Project Settings → Environment Variables.

---

## 🔮 Roadmap

- [ ] Database (Prisma + PostgreSQL) for history
- [ ] Google / GitHub auth (NextAuth.js)
- [ ] User dashboard with past files
- [ ] Drag-and-drop slide reordering (dnd-kit)
- [ ] Rich text editor for plan editing (platejs)
- [ ] Image generation for slides
- [ ] Gemini / OpenAI fallback
- [ ] Template library
- [ ] Share generated files via link

---

## 📄 License

MIT
