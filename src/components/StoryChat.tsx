'use client';

import { useState, useEffect } from 'react';

interface StoryChatProps {
  onComplete: () => void;
}

const storyMessages = [
  'Investment is about risk & reward, leveraging the resources (capital) available to you.',
  'One way to think about it: for each unit of risk taken, aim to be compensated unproportionally (higher than 1:1) and leverage your capital as efficiently as possible.',
  'You can think about risk taking as expressing your view about the price of assets going up and down in a certain timeframe, based on the information available to you.',
  'The traditional ways of investing — direct investment, buying an ETF, or following a passive buy-and-hold strategy — all share similar limitations: your risk/reward ratio is not optimized, you need to time the market to be compensated, and you miss opportunities when capital isn\'t available.',
  'Structured products can help by: enhancing your risk & reward ratio to reach >1 given your comfortable level in risk taking, and recycling your capital more efficiently through leveraging up.',
];

export default function StoryChat({ onComplete }: StoryChatProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < storyMessages.length) {
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [visibleCount]);

  const allVisible = visibleCount >= storyMessages.length;

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 py-16">
      <div className="max-w-2xl w-full space-y-4">
        {storyMessages.slice(0, visibleCount).map((message, index) => (
          <div
            key={index}
            className="p-4 rounded-2xl bg-surface border border-border animate-fade-in"
          >
            <p className="text-sm leading-relaxed">{message}</p>
          </div>
        ))}
        {!allVisible && (
          <div className="flex gap-1 p-4">
            <span className="w-2 h-2 rounded-full bg-muted animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:0.4s]" />
          </div>
        )}
        {allVisible && (
          <button
            onClick={onComplete}
            className="mt-6 px-6 py-3 rounded-full bg-primary text-white font-medium transition-transform hover:scale-105"
          >
            Continue
          </button>
        )}
      </div>
    </section>
  );
}
