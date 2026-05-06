'use client';

import { LearningPath } from '@/lib/types';

interface LearningPathSelectorProps {
  onSelect: (path: LearningPath) => void;
}

export default function LearningPathSelector({ onSelect }: LearningPathSelectorProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="max-w-xl w-full text-center">
        <p className="text-lg mb-10">
          Would you like to understand this through an interactive payoff diagram or through an
          illustrative scenario with recent market movement?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onSelect('payoff')}
            className="px-8 py-4 rounded-2xl border border-border font-medium transition-all hover:shadow-lg hover:scale-[1.02]"
          >
            Payoff Diagram
          </button>
          <button
            onClick={() => onSelect('scenario')}
            className="px-8 py-4 rounded-2xl border border-border font-medium transition-all hover:shadow-lg hover:scale-[1.02]"
          >
            Real-Life Example
          </button>
        </div>
      </div>
    </section>
  );
}
