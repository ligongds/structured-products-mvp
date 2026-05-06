import { ProductType, ScenarioStep } from '@/lib/types';

export const scenarioSteps: Record<ProductType, ScenarioStep[]> = {
  protection: [
    {
      id: 'p1',
      text: "Let's take SORA rate, which reflects borrowing cost or interest rate in Singapore. Currently SORA is at 1.36%.",
      highlight: 'soraLevel',
    },
    {
      id: 'p2',
      text: 'If today you invest into a money market fund, annual return is mostly at 1.4% for 1 year tenor.',
      highlight: 'moneyMarket',
    },
    {
      id: 'p3',
      text: 'If you invest into a structured product which offers 4% per annum return as long as the SORA rate remains between 1.3% and 1.5% for every day for the next 365 days — that range is +/- 4–10% of the current SORA level.',
      highlight: 'bounds',
    },
    {
      id: 'p4',
      text: 'This is quite likely given SORA is not likely to move substantially in a tight economy.',
    },
    {
      id: 'p5',
      text: 'Therefore, in 365 days, you are going to get back your principal plus 4% if you invest into the structure; if you had invested in the money market fund, you would get your principal plus 1.4%. By investing into the structured product, you can potentially enhance your return by 2.6%.',
      highlight: 'incrementalYield',
    },
  ],
  optimization: [
    {
      id: 'o1',
      text: "Let's take the stock of Bank of America as an example — a financial institution stock whose price movement is quite low in the past 3 months, in the range of 0.5%.",
      highlight: 'stockPrice',
    },
    {
      id: 'o2',
      text: '3 months back Bank of America was traded at price $54.24.',
      highlight: 'initialPrice',
    },
    {
      id: 'o3',
      text: '3 months back, if you had invested in the stock directly, your return is -1.4%.',
      highlight: 'directReturn',
    },
    {
      id: 'o4',
      text: 'If you had invested into a structured product which offered 10% per annum return as long as for the past 3 months, the stock didn\'t close below 20% of the then stock price.',
      highlight: 'kickIn',
    },
    {
      id: 'o5',
      text: '20% is quite a safe downside protection given a sharp decline like that only happened 2 times in the past 3 years and stock of financial institutions were projected to rise slightly given favorable economic conditions.',
    },
    {
      id: 'o6',
      text: 'Over the past 3 months, Bank of America has never closed below $43.39 (the 20% kick-in level), the structured product yielded monthly coupon of 10%/12, and at the end of the 3 months, 100% of the invested principal was returned.',
      highlight: 'coupon',
    },
    {
      id: 'o7',
      text: "In total that's a 2.5% return over 3 months, which is an additional 3.9% return over direct investment on the stock. You're taking relatively less risk for the return you're aiming, optimizing your risk reward ratio through structured products.",
      highlight: 'incrementalYield',
    },
  ],
  participation: [
    {
      id: 'pa1',
      text: "Let's take agricultural commodities as an example. You're generally bullish about agriculture over the next 1 year due to some extreme weather conditions in key produce regions. But you're concerned about potential downward movement given the high volatility of commodity trading.",
    },
    {
      id: 'pa2',
      text: 'Luckily, there is a structured product linked to the Rogers International Commodity Index which allows you to participate in the market. The index is currently at $32.34.',
      highlight: 'indexLevel',
    },
    {
      id: 'pa3',
      text: "If you invest into a structured product which allows you 110% of your invested principal if the Rogers International Commodity Index doesn't fall under the level of 70% of today's level, or if the index closes at above 110% of today's level in one year's time, you will get the exact positive incremental level on your invested principal.",
      highlight: 'threshold',
    },
    {
      id: 'pa4',
      text: "30% is a nice downside buffer since you're bullish in general about agriculture commodity's price in the upcoming year.",
    },
    {
      id: 'pa5',
      text: "Therefore, in one year's time, if your view is correct where the index closes at 110% of its initial level and never drops below 70%, you will get 110% of your invested principal. If the index closes at 100–K+10% which in direct investment would be a loss, you're still getting 110% of your initial invested principal through the structured product — a positive return for you by taking a positive view of the underlying.",
      highlight: 'payoff',
    },
  ],
  leverage: [
    {
      id: 'l1',
      text: "Let's take investing into Taiwan Semiconductor Manufacturing Company (TSMC) as an example.",
    },
    {
      id: 'l2',
      text: 'TSMC was traded at $341.36 level 3 months back.',
      highlight: 'initialPrice',
    },
    {
      id: 'l3',
      text: 'It was quite a tough decision to decide to invest or not since it had gone through a 12% increase in the 3 months leading up to the trade.',
      highlight: 'priceIncrease',
    },
    {
      id: 'l4',
      text: 'Instead of directly buying into the stocks at the outset, there was an opportunity to purchase the stock bi-weekly at $290.16, which represented a 15% discount to the then spot rate.',
      highlight: 'discount',
    },
    {
      id: 'l5',
      text: 'The structured product was designed for the investor to accumulate the stocks for 3 months time as long as the stock never closed at or below $204.82 (60% of initial), which represented a 40% downside protection.',
      highlight: 'knockOut',
    },
    {
      id: 'l6',
      text: "Therefore, over the 3 months' time, the structured product allowed the investor to purchase 100 units of the stock at price $290.16. If the investor sold all the accumulated stocks at today's stock price of $397.67, that would yield a return of $10,751.",
      highlight: 'accumulatedReturn',
    },
    {
      id: 'l7',
      text: 'If this could have been a direct investment, the return would be ($397.67 - $341.36) × 100 = $5,631. The structured product gives rise to an additional return without having the investor committed the full amount of $341.36 × 100 at the outset.',
      highlight: 'comparison',
    },
  ],
};
