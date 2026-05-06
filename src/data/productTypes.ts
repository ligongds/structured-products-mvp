import { ProductTypeOption } from '@/lib/types';

export const productTypes: ProductTypeOption[] = [
  {
    id: 'protection',
    name: 'Protection',
    riskLabel: 'Not willing to lose principal',
    returnLabel: 'Slightly higher than bonds',
    description:
      "You're not willing to lose your principal, in return, you're just looking to be rewarded with return slightly higher than bond or money market instruments",
    briefDescription:
      'This type of structure returns your invested principal at maturity [the risk you\'re willing to take] and a return aiming to slightly outperform bonds or money market instruments [your return], based on the movements of underlying assets or benchmark moving within a pre-determined range [your decision, a directional view is good enough] for the duration of the product',
    underlying: 'SORA Rate',
    tags: {
      risk: 'Your invested principal is returned at maturity — you do not lose your capital',
      return: 'A return aiming to slightly outperform bonds or money market instruments (e.g., 4% p.a. vs 1.4% p.a.)',
      decision: 'You only need a directional view that the underlying stays within a pre-determined range for the product duration',
    },
  },
  {
    id: 'optimization',
    name: 'Optimization',
    riskLabel: 'Willing to lose moderately',
    returnLabel: 'Enhanced return in flat markets',
    description:
      "You're willing to potentially lose your principal moderately, in return you're looking to enhance your return when the market is flat with slow movement",
    briefDescription:
      "This type of structure aims to return a coupon that's higher than that of the positive performance of the underlying asset(s) [your return] provided the underlying asset(s) don't depreciate significantly below pre-set level(s) [your decision, a directional view]; but when the underlying asset(s) do depreciate significantly below the preset level(s), your invested principal is to be converted into the underlying asset(s) at a present price higher than its current market value, resulting in a loss of principal when measured at current market price [the risk you're willing to take]",
    underlying: 'Bank of America',
    tags: {
      risk: 'If the stock drops significantly below the kick-in level, your principal is converted into shares at a price above market value — resulting in a loss',
      return: 'A coupon (e.g., 10% p.a.) that outperforms holding the stock directly, especially in flat or slightly declining markets',
      decision: 'You believe the stock will not fall dramatically below a pre-set protection level (e.g., 20% below initial price)',
    },
  },
  {
    id: 'participation',
    name: 'Participation',
    riskLabel: 'Willing to lose significantly',
    returnLabel: 'Participate in upside with protection',
    description:
      "You're willing to potentially lose your principal significantly, in return you're looking to enhance your return by enjoying the positive movements of the asset(s) with some downside protection",
    briefDescription:
      "This type of structure aims to return a coupon that's at least 100% of the positive performance of the underlying asset(s) [your return], provided the underlying asset(s) don't depreciate significantly below pre-set level(s) [your decision, a directional view]; but when the underlying asset(s) do depreciate significantly below the present level(s), your invested principal is to be converted into the underlying asset(s) at a present price higher than its current market value, resulting in a loss of principal when measured at current market price [the risk you're willing to take]",
    underlying: 'Rogers International Commodity Index',
    tags: {
      risk: 'If the index falls significantly below the barrier (e.g., 30% below initial), your principal is at risk of conversion into the underlying at above-market price',
      return: 'At least 100% of the positive performance of the underlying, plus a bonus threshold (e.g., minimum 110% redemption if no barrier event)',
      decision: 'You are bullish on the underlying and believe it will not fall dramatically below the barrier level',
    },
  },
  {
    id: 'leverage',
    name: 'Leverage',
    riskLabel: 'Willing to lose completely or beyond',
    returnLabel: 'Exceptional return above direct holding',
    description:
      "You're willing to potentially lose your principal completely or beyond your principal, in return you're looking to get exceptional return above that of holding on the underlying assets directly",
    briefDescription:
      'This type of structure aims to have you buy (sell) asset(s) at a favorable price compared to the prevailing market price at the time you enter the structure for a set period of time going forward without having you pay the full amount upfront [your return], provided the asset(s) don\'t appreciate (depreciate) significantly beyond pre-determined level(s) [your decision, a directional view]; but if the asset(s) depreciate (appreciate) significantly during the set period of time, you\'re committed to keep buying (selling) the asset(s) at the then favorable price, which now has become higher (lower) than the market price, resulting in loss when measured at current market price [the risk you\'re willing to take]',
    underlying: 'TSMC',
    tags: {
      risk: "You're committed to keep buying at the strike price even if the market price falls well below it — losses can exceed your initial outlay",
      return: 'You accumulate shares at a discount (e.g., 15% below market) without paying the full amount upfront, amplifying returns if the stock rises',
      decision: 'You believe the stock will not fall significantly below a knock-out barrier (e.g., 40% below initial) during the accumulation period',
    },
  },
];
