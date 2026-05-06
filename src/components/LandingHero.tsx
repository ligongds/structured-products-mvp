'use client';

interface LandingHeroProps {
  onStart: () => void;
}

export default function LandingHero({ onStart }: LandingHeroProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight max-w-2xl">
        Structured Products Discovery
      </h1>
      <p className="mt-6 text-lg max-w-xl text-muted">
        Investment is supposed to help you better manage your life. Therefore, before we delve into
        investment, we would like to know a bit more about your lifestyle in general.
      </p>
      <button
        onClick={onStart}
        className="mt-10 px-8 py-3 rounded-full bg-primary text-white font-medium transition-transform hover:scale-105"
      >
        Get Started
      </button>
    </section>
  );
}
