'use client';

import { ProductType } from '@/lib/types';
import { productTypes } from '@/data/productTypes';

interface RiskRewardSelectorProps {
  onSelect: (productType: ProductType) => void;
}

export default function RiskRewardSelector({ onSelect }: RiskRewardSelectorProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="max-w-4xl w-full">
        <p className="text-lg text-center mb-10 max-w-2xl mx-auto">
          Let&apos;s understand a bit of your trading objective in terms of risk and rewards — what
          you&apos;re willing to lose and what you&apos;re looking to gain.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {productTypes.map((product) => (
            <button
              key={product.id}
              onClick={() => onSelect(product.id)}
              className="p-6 rounded-2xl border border-border text-left transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer"
            >
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-xs text-muted mb-3">
                <span className="font-medium">Risk:</span> {product.riskLabel} &middot;{' '}
                <span className="font-medium">Return:</span> {product.returnLabel}
              </p>
              <p className="text-sm text-muted">{product.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
