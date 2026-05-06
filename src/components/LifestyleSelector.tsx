'use client';

import { Lifestyle } from '@/lib/types';
import { lifestyles } from '@/data/lifestyles';

interface LifestyleSelectorProps {
  onSelect: (lifestyle: Lifestyle) => void;
}

export default function LifestyleSelector({ onSelect }: LifestyleSelectorProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6">
      <h2 className="text-2xl font-semibold text-center max-w-lg mb-10">
        Tell us a bit about your lifestyle
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {lifestyles.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className="p-6 rounded-2xl border border-border text-left transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer"
          >
            <h3 className="text-lg font-medium mb-3">{option.label}</h3>
            <p className="text-sm text-muted">{option.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
