import { ProductType } from '@/lib/types';

export const productParams: Record<ProductType, Record<string, number>> = {
  protection: {
    X: 0.0136,   // current SORA rate (1.36%)
    Y: 0.014,    // money market return (1.4%)
    R: 4,        // structured product return (4% p.a.)
    K1: 0.013,   // SORA lower bound (1.3%)
    K2: 0.015,   // SORA upper bound (1.5%)
  },
  optimization: {
    R: 0.10,     // FCN coupon rate (10% p.a.)
    K: 20,       // kick-in / downside protection (20% below initial)
    V: 0.005,    // stock movement / low volatility (0.5%)
    P: 54.24,    // initial stock price (USD)
    Rs: -0.014,  // direct stock return over period (-1.4%)
    T: 2,        // times kick-in breached in 3 years
  },
  participation: {
    X: 32.34,    // current index level
    R: 10,       // bonus return / threshold premium (10%)
    K: 30,       // downside barrier (30% below initial)
  },
  leverage: {
    X: 341.36,   // stock price at inception
    K: 290.16,   // accumulation price (15% discount)
    K1: 40,      // knock-out barrier (40% below initial)
    V: 0.12,     // price increase over 3 months (12%)
    N: 100,      // total units accumulated
    S: 397.67,   // current stock price
  },
};
