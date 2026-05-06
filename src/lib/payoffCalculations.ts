import { ProductType, PayoffDataPoint } from './types';

export function generateProtectionPayoff(): {
  yieldCurve: PayoffDataPoint[];
  soraRate: PayoffDataPoint[];
} {
  const yieldCurve: PayoffDataPoint[] = [];
  const soraRate: PayoffDataPoint[] = [];

  for (let month = 0; month <= 12; month++) {
    const t = month / 12;
    yieldCurve.push({
      x: month,
      y: 4 * t,       // structured product yield (4% p.a.)
      y2: 1.4 * t,    // money market yield (1.4% p.a.)
    });
    soraRate.push({
      x: month,
      y: 1.36 + Math.sin(month * 0.8) * 0.08, // simulated SORA fluctuation
    });
  }

  return { yieldCurve, soraRate };
}

export function generateOptimizationPayoff(): {
  yieldComparison: PayoffDataPoint[];
  stockPrice: PayoffDataPoint[];
} {
  const yieldComparison: PayoffDataPoint[] = [];
  const stockPrice: PayoffDataPoint[] = [];

  for (let week = 0; week <= 12; week++) {
    const t = week / 12;
    yieldComparison.push({
      x: week,
      y: 10 * t,       // FCN coupon accrual (10% p.a. annualized)
      y2: -1.4 * t,    // direct stock return
    });
    stockPrice.push({
      x: week,
      y: 54.24 + Math.sin(week * 0.5) * 1.5 - 0.76 * t, // slight downtrend
    });
  }

  return { yieldComparison, stockPrice };
}

export function generateParticipationPayoff(): PayoffDataPoint[] {
  const data: PayoffDataPoint[] = [];

  for (let perf = 55; perf <= 135; perf += 1) {
    const underlying = perf; // 1:1 line
    let perlesPlus: number;

    if (perf < 70) {
      perlesPlus = perf; // below barrier, follows underlying
    } else if (perf <= 100) {
      perlesPlus = 110;  // between barrier and 100%, gets threshold (110%)
    } else {
      perlesPlus = perf + 10; // above 100%, full participation + 10% bonus
    }

    data.push({
      x: perf,
      y: perlesPlus,
      y2: underlying,
    });
  }

  return data;
}

export function generateLeveragePayoff(): PayoffDataPoint[] {
  const strike = 100; // normalized to 100%
  const data: PayoffDataPoint[] = [];

  for (let price = 50; price <= 150; price += 1) {
    const syntheticCall = Math.max(0, price - strike);
    const syntheticPut = -Math.max(0, strike - price);
    const doubleGear = -Math.max(0, strike - price) * 2;

    data.push({
      x: price,
      y: syntheticCall,
      y2: syntheticPut,
    });
  }

  return data;
}

export function getPayoffData(productType: ProductType) {
  switch (productType) {
    case 'protection':
      return generateProtectionPayoff();
    case 'optimization':
      return generateOptimizationPayoff();
    case 'participation':
      return generateParticipationPayoff();
    case 'leverage':
      return generateLeveragePayoff();
  }
}
