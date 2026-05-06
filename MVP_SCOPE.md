# MVP Scope

## What We're Building

A single-page Next.js application that guides users through structured products education via a linear, step-by-step flow. No backend, no auth, no real trading — pure frontend with static data.

---

## In Scope

### Core Flow
- [ ] Landing page with welcome message
- [ ] Lifestyle selection (3 options → sets theme)
- [ ] Storytelling intro (chat-bubble sequence)
- [ ] Risk/reward 4-grid selection
- [ ] Brief product description with clickable [tag] reveal
- [ ] Learning path choice (payoff diagram vs real-life example)
- [ ] Interactive payoff diagrams (4 product types)
- [ ] Real-life scenario walkthrough (4 product types)
- [ ] Placeholder CTA at end

### Theming
- [ ] Professional theme (Lifestyle 2 — executive)
- [ ] Warm theme (Lifestyle 3 — family)
- [ ] Futurist theme (Lifestyle 1 — deferred)

### Payoff Diagrams
- [ ] Option 1: SORA dual-panel (yield + rate range)
- [ ] Option 2: FCN dual-panel (yield + stock price with kick-in)
- [ ] Option 3: PERLES Plus (redemption at maturity vs underlying)
- [ ] Option 4: Accumulator (synthetic call/put payoff)
- [ ] Animated reveal on entry
- [ ] Slider-based interactivity after animation

### Scenarios (Static Data)
- [ ] Option 1: SORA rate walkthrough
- [ ] Option 2: Bank of America FCN walkthrough
- [ ] Option 3: Rogers Commodity Index walkthrough
- [ ] Option 4: TSMC Accumulator walkthrough

---

## Out of Scope (v1)

| Feature | Reason |
|---------|--------|
| Futurist theme | Only 2 themes for MVP; add later |
| Live market data | Static data is sufficient for education |
| User auth / accounts | Stateless experience for MVP |
| Trading / paper trading | Focus is education, not execution |
| Product catalog | No real product listing needed yet |
| Backend / database | All data is client-side JSON |
| Mobile-native | Desktop-first, responsive but not optimized |
| i18n / multi-language | English only |
| Compliance disclaimers | Add before production deployment |
| Analytics / tracking | Defer to post-MVP |

---

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 16 (App Router) | Already initialized |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS 4 | Already configured |
| Charts | Recharts + custom SVG | Custom animated payoff diagrams |
| Animation | CSS transitions + Framer Motion | Scroll-triggered animations, chart reveals |
| Data | Static JSON files | No backend needed |
| Deployment | Vercel (optional) | Zero-config Next.js hosting |

---

## Build Phases

### Phase 1: Foundation
- Theme system (CSS variables + context provider)
- Layout components (chat bubble, card, page section)
- Static data files (products.json)

### Phase 2: Onboarding
- Landing welcome message
- Lifestyle selector (3 cards → theme switch)
- Story intro sequence (chat bubbles with typing animation)

### Phase 3: Product Selection & Description
- 4-grid risk/reward cards
- Brief description with [tag] truncation/reveal mechanic
- Learning path selection (two buttons)

### Phase 4: Payoff Diagrams
- Chart components for all 4 option types
- Animated drawing on entry
- Slider interactivity

### Phase 5: Scenario Walkthroughs
- Chat-style step-by-step narratives
- Data-driven text with values from products.json
- Plot scenario back to payoff diagram

### Phase 6: Polish
- Transitions between sections
- Responsive adjustments
- End-state CTA placeholder

---

## Success Criteria

1. User can complete the full journey (steps 1-8) for any of the 4 product types
2. Theme changes correctly based on lifestyle selection
3. Payoff diagrams animate and respond to slider input
4. Scenario numbers match the static data
5. Works on Chrome, Safari, Firefox at desktop (1440px) and tablet (768px) widths
