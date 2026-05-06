'use client';

import { useState } from 'react';
import { ProductType } from '@/lib/types';
import { productTypes } from '@/data/productTypes';

interface ProductBriefProps {
  productType: ProductType;
  onContinue: () => void;
}

type TagKey = 'risk' | 'return' | 'decision';

export default function ProductBrief({ productType, onContinue }: ProductBriefProps) {
  const [expandedTags, setExpandedTags] = useState<Set<TagKey>>(new Set());

  const product = productTypes.find((p) => p.id === productType)!;

  function toggleTag(tag: TagKey) {
    setExpandedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
  }

  function renderDescription() {
    const parts = product.briefDescription.split(/(\[[^\]]+\])/g);
    return parts.map((part, index) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        const content = part.slice(1, -1);
        let tagKey: TagKey | null = null;
        let label = '';

        if (content.includes('risk')) {
          tagKey = 'risk';
          label = 'Your Risk';
        } else if (content.includes('return')) {
          tagKey = 'return';
          label = 'Your Return';
        } else if (content.includes('decision')) {
          tagKey = 'decision';
          label = 'Your Decision';
        }

        if (tagKey) {
          const isExpanded = expandedTags.has(tagKey);
          return (
            <span key={index} className="inline">
              <button
                onClick={() => toggleTag(tagKey)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {label}
                <span className="text-[10px]">{isExpanded ? '▲' : '▼'}</span>
              </button>
              {isExpanded && (
                <span className="block mt-1 mb-2 pl-3 border-l-2 border-primary/30 text-sm text-muted italic">
                  {product.tags[tagKey]}
                </span>
              )}
            </span>
          );
        }
      }
      return <span key={index}>{part}</span>;
    });
  }

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="max-w-2xl w-full">
        <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
        <p className="text-xs text-muted mb-6">Underlying: {product.underlying}</p>
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <p className="text-sm leading-relaxed">{renderDescription()}</p>
        </div>
        <p className="mt-4 text-xs text-muted text-center">
          Click the tags above to expand details about your risk, return, and decision.
        </p>
        <div className="flex justify-center mt-8">
          <button
            onClick={onContinue}
            className="px-6 py-3 rounded-full bg-primary text-white font-medium transition-transform hover:scale-105"
          >
            Continue
          </button>
        </div>
      </div>
    </section>
  );
}
