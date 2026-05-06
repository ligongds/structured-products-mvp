@AGENTS.md

# Structured Products Education MVP

## Project Overview

A Next.js web app that educates HNW investors about structured products through an interactive, guided journey. Users select a lifestyle (which themes the UI), learn about risk/reward concepts, choose a product category, and explore it via animated payoff diagrams and real-life scenario walkthroughs.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 with CSS custom properties for theming
- **Charts:** Recharts + custom SVG for animated payoff diagrams
- **Animation:** Framer Motion for transitions, CSS for chat bubbles
- **Data:** Static JSON (no backend)

## Project Structure

```
app/
  page.tsx              — Main entry, orchestrates the full flow
  layout.tsx            — Root layout with theme provider
  globals.css           — CSS variables, theme definitions
components/
  theme-provider.tsx    — React context for theme state
  lifestyle-selector.tsx
  story-intro.tsx
  risk-selector.tsx
  product-description.tsx
  learning-path-choice.tsx
  payoff-diagrams/
    option1-protection.tsx
    option2-optimization.tsx
    option3-participation.tsx
    option4-leverage.tsx
  scenario-walkthrough.tsx
  ui/
    chat-bubble.tsx
    card.tsx
    slider.tsx
    animated-section.tsx
data/
  products.json         — Static product parameters and descriptions
  scenarios.json        — Step-by-step narrative text per option
lib/
  theme.ts             — Theme token definitions
  types.ts             — Shared TypeScript interfaces
```

## Key Architecture Decisions

1. **Single-page flow:** The entire journey is a single page with sections that reveal progressively (not separate routes), managed by a state machine or step counter.
2. **Theme via CSS variables:** Switching themes changes CSS custom properties on `<html>`, which cascade to all components. No re-render needed for colors.
3. **Static data:** All product params, scenario text, and chart data live in `/data/*.json`. No API calls.
4. **Chart interactivity:** Charts have two modes — "animated reveal" (plays once on entry) and "interactive" (user controls a slider). A boolean state toggles between them.

## Conventions

- Use Tailwind utility classes; avoid custom CSS except for theme variables and chart SVGs
- Components are client components (`'use client'`) when they need state or browser APIs
- Keep each component focused — one file per logical UI section
- Chart components accept data as props; they don't fetch their own data
- Use `framer-motion` for section transitions and scroll-triggered animations

## Theming

Two themes for v1:
- **Professional:** Dark slate background, steel blue primary, gold accent, Inter font, glass-morphism cards
- **Warm:** Cream background, terracotta primary, sage green accent, Lora + sans fonts, soft shadow cards

Theme is selected by the user in Step 2 (Lifestyle) and persists for the session (no localStorage needed).

## Data Sources

All data originates from the reference spreadsheet (database.xlsx in the Structured Products reference folder) and has been transcribed into `data/products.json`. Reference the DATA_MODEL.md for parameter definitions.

## Running

```bash
npm run dev    # Start dev server on localhost:3000
npm run build  # Production build
npm run lint   # ESLint
```
