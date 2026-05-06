# Product Requirements Document: Structured Products Education & Discovery

## Overview

An interactive web app that educates high-net-worth (HNW) private wealth investors about structured products. It guides users through a conversational journey — from understanding their risk appetite to grasping how specific product categories work — using animated payoff diagrams and real-world scenario walkthroughs.

## Problem Statement

Structured products are complex derivatives-based instruments that combine traditional investments with one or more derivative components. Currently, education happens through:
- Static PDF brochures (e.g., UBS Key Fact Sheets)
- 1-on-1 sessions with relationship managers

These methods are passive, hard to scale, and don't allow investors to explore at their own pace. Most investors don't understand how risk/reward ratios differ across product types, or how structured products can enhance returns beyond traditional approaches (direct investment, ETFs, buy-and-hold).

## Target User

HNW end-client investors (accredited/professional investors in Singapore and Hong Kong) who are self-directed and want to understand structured products before engaging with their advisor or executing trades.

## Core Value Proposition

- Make structured products approachable through interactive storytelling
- Help users identify which product category matches their risk/reward appetite
- Demonstrate real value through concrete examples with illustrative example data
- Replace static PDFs with an engaging, self-paced learning experience

---

## User Journey

### Step 1: Landing & Welcome
- Welcome message: "Investment is supposed to help you better manage your life. Therefore, before we delve into investment, we would like to know a bit more about your lifestyle in general"

### Step 2: Lifestyle Selection
Three clickable cards that set the UI theme:
- **Lifestyle 1 (Tech Enthusiast):** "I am a technology enthusiast who works or closely follows the latest developments in frontier technology"
- **Lifestyle 2 (Executive):** "For most of my days, as an executive managing a key business line/function in a big corporation"
- **Lifestyle 3 (Family-focused):** "I don't have a 9-5 job to attend to, but I focus more on taking care of my family"

Theme mapping:
- Lifestyle 1 → Futurist theme (out of v1 scope)
- Lifestyle 2 → Professional theme (sleek, business)
- Lifestyle 3 → Warm theme (soft, carefree)

### Step 3: Storytelling Intro (Chat-style)
Sequential chat bubbles explaining:
1. "Investment is about risk & reward, leveraging the resources (capital) available to you"
2. "One way to think about it: for each unit of risk taken, aim to be compensated unproportionally (higher than 1:1) and leverage your capital as efficiently as possible"
3. "You can think about risk taking as expressing your view about the price of assets going up and down in a certain timeframe"
4. The 4 traditional investing approaches and their limitations:
   - Direct investment (need to time market precisely)
   - Buying ETF (same risk/reward ratio issue)
   - Passive buy-and-hold (same timing problem)
   - No leverage (miss opportunities when capital isn't available)
5. What structured products solve:
   - Enhancing risk/reward ratio to >1 at your comfort level
   - Recycling capital more efficiently through leverage

### Step 4: Risk/Reward Selection
Prompt: "Let's understand a bit of your trading objective in terms of risk and rewards, what you're willing to lose and what you're looking to gain"

Four grid cards:
- **Option 1 (Protection):** "You're not willing to lose your principal, in return, you're just looking to be rewarded with return slightly higher than bond or money market instruments"
- **Option 2 (Optimization):** "You're willing to potentially lose your principal moderately, in return you're looking to enhance your return when the market is flat with slow movement"
- **Option 3 (Participation):** "You're willing to potentially lose your principal significantly, in return you're looking to enhance your return by enjoying the positive movements of the asset(s) with some downside protection"
- **Option 4 (Leverage):** "You're willing to potentially lose your principal completely or beyond your principal, in return you're looking to get exceptional return above that of holding on the underlying assets directly"

### Step 5: Brief Product Description
Displayed as a text block with interactive `[tags]` that truncate and reveal:
- `[the risk you're willing to take]` → highlights as "your risk"
- `[your return]` → highlights as "your return"
- `[your decision, an directional view]` → highlights as "your decision"

Users tap/click tags to expand the full explanation for each element.

### Step 6: Learning Path Selection
Prompt: "Would you like to understand this through an interactive payoff diagram or through an illustrative scenario with recent market movement?"
- Button A: "Payoff Diagram"
- Button B: "Real-Life Example"

### Step 7A: Interactive Payoff Diagram
- Animated reveal: chart draws as user scrolls/waits
- Highlighted areas show incremental gain over traditional assets
- After animation, switches to interactive slider mode
- User drags slider to change underlying variable → chart updates in real-time
- After exploring: "Would you like to see a recent real-life example, or start exploring products?"

### Step 7B: Real-Life Scenario Walkthrough
Step-by-step chat-style narrative using static data:
- Each step reveals a new piece of the story with actual numbers
- At the end, plots the scenario back onto the payoff diagram
- Concludes with comparison: structured product return vs. traditional investment return

### Step 8: Conclusion / CTA (Placeholder)
- "Now that you understand how [product type] works..."
- Two buttons (non-functional in v1):
  - "Explore Available Products"
  - "Try an Illustrative Trade"

---

## Product Types & Underlying Examples

| Option | Category | Underlying Example | Key Metric |
|--------|----------|-------------------|------------|
| 1 | Protection | SORA interest rate | Stay within range → get enhanced yield |
| 2 | Optimization | Bank of America stock (FCN) | Stock above kick-in → get coupon |
| 3 | Participation | Rogers Intl Commodity Index (PERLES Plus) | Index doesn't fall below barrier → participate in upside |
| 4 | Leverage | TSMC stock (Accumulator) | Stock above barrier → buy at discount periodically |

---

## Payoff Diagrams

### Option 1 (Protection)
Dual-panel chart:
- **Top:** Yield over time — structured product line (~4%) vs money market line (~1.4%), shaded "Incremental yield" area between them
- **Bottom:** SORA rate fluctuating between preset bounds (K1=1.3%, K2=1.5%)

### Option 2 (Optimization)
Dual-panel chart:
- **Top:** Yield comparison — structured product annualized coupon (~10% p.a., displayed as ~8% illustrative for the diagram period) vs direct stock holding (-1.4%), shaded "Incremental yield"
- **Bottom:** Stock price chart with initial price (54.24), closing price (53.48), and kick-in level (43.39 = 20% protection)
- Note: The diagram shows annualized yield for visual comparison; the actual scenario walkthrough uses the 3-month period return (2.5%)

### Option 3 (Participation)
Classic payoff diagram:
- PERLES Plus line (red) vs Underlying line (dark red)
- Blue shaded outperformance zone
- Threshold at 110%, with full upside participation above 100%
- Barrier at 70% below which principal is at risk

### Option 4 (Leverage)
Gains/Losses vs underlying price:
- Green line: Synthetic Buy Call (gains above strike)
- Blue solid line: Synthetic Sell Put (losses below strike)
- Blue dashed line: Double Gear variant (steeper losses)

---

## Disclaimer Note

All storytelling copy in this app is educational framing to help users build mental models around risk and reward. It is not investment advice, trading recommendation, or suitability assessment. A compliance disclaimer will be added before any production deployment.

---

## UI/UX Requirements

- **UX Pattern:** Hybrid — chat-like for selections/narrative, full-page for diagrams
- **Themes:** Professional (sleek/business) + Warm (soft/family) for v1
- **Animations:** Scroll-triggered chart drawing, typing indicators for chat bubbles
- **Interactivity:** Slider-based exploration of payoff diagrams after animated reveal
- **Responsive:** Desktop-first, tablet-friendly
- **Auth:** None — stateless experience

---

## Out of Scope (v1)

- Futurist theme (Lifestyle 1)
- Live market data / API integrations
- User accounts / authentication / saved state
- Actual trading functionality
- Product catalog / real product listing
- Mobile-native optimizations
- Multi-language support
- Compliance/regulatory disclaimers (to be added later)
