'use client';

import { JourneyStep } from '@/lib/types';

interface ProgressIndicatorProps {
  currentStep: JourneyStep;
}

const steps: JourneyStep[] = [
  'landing',
  'lifestyle',
  'story',
  'risk-selection',
  'product-brief',
  'learning-path',
  'payoff-diagram',
  'scenario-walkthrough',
  'cta',
];

export default function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = steps.indexOf(currentStep);

  if (currentStep === 'landing') return null;

  // dots represent steps[1..8], so dot index 0 = 'lifestyle', dot index 1 = 'story', etc.
  // currentIndex in the full array: 'lifestyle' = 1, 'story' = 2, ...
  // A dot's corresponding full-array index is (dotIndex + 1).
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex gap-1.5">
      {steps.slice(1).map((step, dotIndex) => {
        const stepIndex = dotIndex + 1;
        let color: string;
        if (stepIndex < currentIndex) {
          color = 'bg-primary opacity-50';   // completed
        } else if (stepIndex === currentIndex) {
          color = 'bg-primary';              // current
        } else {
          color = 'bg-border';              // future
        }
        return (
          <div
            key={step}
            className={`w-2 h-2 rounded-full transition-colors ${color}`}
          />
        );
      })}
    </div>
  );
}
