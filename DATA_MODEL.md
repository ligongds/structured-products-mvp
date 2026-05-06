# Data Model

All data is static and stored client-side in JSON. No backend or database required for v1.

---

## Product Data (`data/products.json`)

```json
{
  "option1": {
    "id": "protection",
    "name": "Protection",
    "category": "Protection",
    "underlying": "SORA Rate",
    "description": "This type of structure returns your invested principal at maturity [the risk you're willing to take] and a return aiming to slightly outperform bonds or money market instruments [your return], based on the movements of underlying assets or benchmark moving within a pre-determined range [your decision, an directional view is good enough] for the duration of the product",
    "params": {
      "X": 0.0136,
      "Y": 0.014,
      "R": 4,
      "K1": 0.013,
      "K2": 0.015
    }
  },
  "option2": {
    "id": "optimization",
    "name": "Optimization",
    "category": "Optimization",
    "underlying": "Bank of America",
    "description": "This type of structure aims to return a coupon that's higher than that of the positive performance of the underlying asset(s) [your return] provided the underlying asset(s) don't depreciate significantly below pre-set level(s) [your decision, a directional view]; but when the underlying asset(s) do depreciate significantly below the preset level(s), your invested principal is to be converted into the underlying asset(s) at a present price higher than its current market value, resulting in a loss of principal when measured at current market price [the risk you're willing to take]",
    "params": {
      "R": 0.10,
      "K": 20,
      "V": 0.005,
      "P": 54.24,
      "Rs": -0.014,
      "T": 2
    }
  },
  "option3": {
    "id": "participation",
    "name": "Participation",
    "category": "Participation",
    "underlying": "Rogers International Commodity Index",
    "description": "This type of structure aims to return a coupon that's at least 100% of the positive performance of the underlying asset(s) [your return], provided the underlying asset(s) don't depreciate significantly below pre-set level(s) [your decision, a directional view]; but when the underlying asset(s) do depreciate significantly below the present level(s), your invested principal is to be converted into the underlying asset(s) at a present price higher than its current market value, resulting in a loss of principal when measured at current market price [the risk you're willing to take]",
    "params": {
      "X": 32.34,
      "R": 10,
      "K": 30
    }
  },
  "option4": {
    "id": "leverage",
    "name": "Leverage",
    "category": "Leverage",
    "underlying": "TSMC",
    "description": "This type of structure aims to have you buy (sell) asset(s) at a favorable price compared to the prevailing market price at the time you enter the structure for a set period of time going forward without having you pay the full amount (preparing all the assets to be sold) upfront [your return], provided the asset(s) don't appreciate (depreciate) significantly beyond pre-determined level(s) [your decision, a directional view]; but if the asset(s) depreciate (appreciate) significantly during the set period of time, you're committed to keep buying (selling) the asset(s) at the then favorable price, which now has become higher (lower) than the market price, resulting in loss when measured at current market price [the risk you're willing to take]",
    "params": {
      "X": 341.36,
      "K": 290.16,
      "K1": 40,
      "V": 0.12,
      "N": 100,
      "S": 397.67
    }
  }
}
```

---

## Parameter Definitions

### Option 1 — Protection (SORA Range Accrual)

| Param | Meaning | Value | Unit |
|-------|---------|-------|------|
| X | Current SORA rate | 0.0136 | (1.36%) |
| Y | Money market fund annual return | 0.014 | (1.4%) |
| R | Structured product annual return | 4 | % p.a. |
| K1 | SORA lower bound | 0.013 | (1.3%) |
| K2 | SORA upper bound | 0.015 | (1.5%) |

**Scenario logic:** If SORA stays between K1 and K2 for 365 days, investor gets principal + R%. Money market gives principal + Y%. Incremental return = (R - Y*100)% = 2.6%.

### Option 2 — Optimization (FCN on Bank of America)

| Param | Meaning | Value | Unit |
|-------|---------|-------|------|
| R | FCN coupon rate | 0.10 | (10% p.a.) |
| K | Kick-in / downside protection | 20 | % below initial |
| V | Stock movement (low volatility) | 0.005 | (0.5%) |
| P | Initial stock price | 54.24 | USD |
| Rs | Direct stock return over period | -0.014 | (-1.4%) |
| T | Times kick-in level breached in 3 years | 2 | count |

**Derived values:**
- Kick-in level = P × (1 - K/100) = 54.24 × 0.80 = 43.39
- Quarterly coupon = (R/12) × 3 months = 2.5%
- Incremental return vs stock = (R/12×3) - Rs = 2.5% - (-1.4%) = 3.9%

### Option 3 — Participation (PERLES Plus on Rogers Commodity Index)

| Param | Meaning | Value | Unit |
|-------|---------|-------|------|
| X | Current index level | 32.34 | points |
| R | Bonus return / threshold premium | 10 | % |
| K | Downside barrier | 30 | % below initial |

**Scenario logic:** If index doesn't fall below (100-K)% = 70% of initial, or closes above (100+R)% = 110% of initial at maturity, investor gets at least (100+R)% of principal. Full participation in upside above 100%.

### Option 4 — Leverage (Equity Accumulator on TSMC)

| Param | Meaning | Value | Unit |
|-------|---------|-------|------|
| X | Stock price at trade inception (3 months ago) | 341.36 | USD |
| K | Accumulation price (15% discount) | 290.16 | USD |
| K1 | Downside protection / knock-out barrier | 40 | % below initial |
| V | Price increase over 3 months leading up | 0.12 | (12%) |
| N | Total units accumulated | 100 | shares |
| S | Current stock price (today) | 397.67 | USD |

**Derived values:**
- Discount = (X - K) / X = (341.36 - 290.16) / 341.36 = 15%
- Knock-out level = X × (1 - K1/100) = 341.36 × 0.60 = 204.82
- Return from accumulator = (S - K) × N = (397.67 - 290.16) × 100 = $10,751
- Return from direct investment = (S - X) × N = (397.67 - 341.36) × 100 = $5,631
- Additional return = (K - X) / X × 100 = leveraged benefit from discount entry

---

## Scenario Narratives

Each option has a scripted narrative that references the params above. The narrative is stored as an array of steps, each with text (containing template variables) and optional chart annotations.

```typescript
interface ScenarioStep {
  id: string;
  text: string;           // May contain {{param}} placeholders
  highlight?: string;     // Which chart element to highlight
  annotation?: string;    // Label to show on chart
}
```

---

## Payoff Diagram Data

Each chart type has its own data shape:

### Option 1 (Dual-panel: yield + rate)
```typescript
interface Option1ChartData {
  yieldCurve: { time: number; structuredProduct: number; moneyMarket: number }[];
  soraRate: { time: number; rate: number }[];
  bounds: { upper: number; lower: number };
}
```

### Option 2 (Dual-panel: yield + stock price)
```typescript
interface Option2ChartData {
  yieldComparison: { structuredReturn: number; directReturn: number };
  stockPrice: { time: number; price: number }[];
  levels: { initial: number; kickIn: number; closing: number };
}
```

### Option 3 (Payoff at maturity)
```typescript
interface Option3ChartData {
  performanceRange: number[];  // 55% to 130%
  underlying: number[];        // 1:1 with performance
  perlesPlus: number[];        // capped/floored payoff line
  threshold: number;           // 110%
  barrier: number;             // 70%
}
```

### Option 4 (Gains/Losses)
```typescript
interface Option4ChartData {
  priceRange: number[];
  syntheticCall: number[];     // Gains above strike
  syntheticPut: number[];      // Losses below strike
  doubleGear: number[];        // Steeper losses (dashed)
  strike: number;
}
```

---

## Theme Configuration

```typescript
interface ThemeConfig {
  id: 'professional' | 'warm';
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textMuted: string;
    chartLine1: string;
    chartLine2: string;
    chartFill: string;
    chartBound: string;
  };
  typography: {
    heading: string;   // font-family
    body: string;      // font-family
  };
  borderRadius: string;
  cardStyle: 'glass' | 'shadow';
}
```
