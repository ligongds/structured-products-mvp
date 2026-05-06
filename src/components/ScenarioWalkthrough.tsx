'use client';

import { useState, useEffect } from 'react';
import { ProductType } from '@/lib/types';
import { scenarioSteps } from '@/data/scenarios';

interface ScenarioWalkthroughProps {
  productType: ProductType;
  onContinue: () => void;
}

export default function ScenarioWalkthrough({ productType, onContinue }: ScenarioWalkthroughProps) {
  const steps = scenarioSteps[productType];
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < steps.length) {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, steps.length]);

  const allVisible = visibleCount >= steps.length;

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 py-16">
      <div className="max-w-2xl w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Real-Life Example — {productType.charAt(0).toUpperCase() + productType.slice(1)}
        </h2>

        <div className="space-y-4">
          {steps.slice(0, visibleCount).map((step) => (
            <div
              key={step.id}
              className="p-4 rounded-2xl bg-surface border border-border animate-fade-in"
            >
              <p className="text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
          {!allVisible && (
            <div className="flex gap-1 p-4">
              <span className="w-2 h-2 rounded-full bg-muted animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:0.4s]" />
            </div>
          )}
        </div>

        {allVisible && (
          <div className="flex justify-center mt-8">
            <button
              onClick={onContinue}
              className="px-6 py-3 rounded-full bg-primary text-white font-medium transition-transform hover:scale-105"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
