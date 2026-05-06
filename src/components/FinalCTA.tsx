'use client';

import { ProductType } from '@/lib/types';

interface FinalCTAProps {
  productType: ProductType;
  onRestart: () => void;
}

export default function FinalCTA({ productType, onRestart }: FinalCTAProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <h2 className="text-2xl font-semibold max-w-lg">
        Now that you understand how{' '}
        <span className="text-primary">
          {productType.charAt(0).toUpperCase() + productType.slice(1)}
        </span>{' '}
        products work...
      </h2>
      <p className="mt-4 text-muted max-w-md">
        You can explore available structured products or try an illustrative trade to see how it
        works in practice.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <button
          disabled
          className="px-8 py-4 rounded-2xl bg-primary text-white font-medium opacity-50 cursor-not-allowed"
        >
          Explore Products
        </button>
        <button
          disabled
          className="px-8 py-4 rounded-2xl border border-border font-medium opacity-50 cursor-not-allowed"
        >
          Illustrative Trade
        </button>
      </div>
      <button
        onClick={onRestart}
        className="mt-8 text-sm text-muted underline hover:text-primary transition-colors"
      >
        Start over
      </button>
      <p className="mt-12 text-xs text-muted max-w-sm">
        This is an educational demo. It does not constitute investment advice or a trading
        recommendation.
      </p>
    </section>
  );
}
