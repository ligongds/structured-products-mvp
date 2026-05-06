'use client';

import { useState } from 'react';
import { JourneyStep, Lifestyle, ProductType, LearningPath, Theme } from '@/lib/types';
import { lifestyles } from '@/data/lifestyles';
import LandingHero from '@/components/LandingHero';
import LifestyleSelector from '@/components/LifestyleSelector';
import StoryChat from '@/components/StoryChat';
import RiskRewardSelector from '@/components/RiskRewardSelector';
import ProductBrief from '@/components/ProductBrief';
import LearningPathSelector from '@/components/LearningPathSelector';
import PayoffDiagram from '@/components/PayoffDiagram';
import ScenarioWalkthrough from '@/components/ScenarioWalkthrough';
import FinalCTA from '@/components/FinalCTA';
import ProgressIndicator from '@/components/ProgressIndicator';

export default function ExperiencePage() {
  const [step, setStep] = useState<JourneyStep>('landing');
  const [theme, setTheme] = useState<Theme>('professional');
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null);

  function handleLifestyleSelect(lifestyle: Lifestyle) {
    const option = lifestyles.find((l) => l.id === lifestyle)!;
    setTheme(option.theme);
    document.documentElement.setAttribute('data-theme', option.theme);
    setStep('story');
  }

  function handleProductSelect(productType: ProductType) {
    setSelectedProduct(productType);
    setStep('product-brief');
  }

  function handleLearningPathSelect(path: LearningPath) {
    setLearningPath(path);
    setStep(path === 'payoff' ? 'payoff-diagram' : 'scenario-walkthrough');
  }

  function handleRestart() {
    setStep('landing');
    setSelectedProduct(null);
    setLearningPath(null);
    setTheme('professional');
    document.documentElement.setAttribute('data-theme', 'professional');
  }

  function handlePayoffContinue() {
    setStep('scenario-walkthrough');
  }

  function handleScenarioContinue() {
    setStep('cta');
  }

  return (
    <main className="min-h-screen">
      <ProgressIndicator currentStep={step} />

      {step === 'landing' && <LandingHero onStart={() => setStep('lifestyle')} />}

      {step === 'lifestyle' && <LifestyleSelector onSelect={handleLifestyleSelect} />}

      {step === 'story' && <StoryChat onComplete={() => setStep('risk-selection')} />}

      {step === 'risk-selection' && <RiskRewardSelector onSelect={handleProductSelect} />}

      {step === 'product-brief' && selectedProduct && (
        <ProductBrief productType={selectedProduct} onContinue={() => setStep('learning-path')} />
      )}

      {step === 'learning-path' && (
        <LearningPathSelector onSelect={handleLearningPathSelect} />
      )}

      {step === 'payoff-diagram' && selectedProduct && (
        <PayoffDiagram productType={selectedProduct} onContinue={handlePayoffContinue} />
      )}

      {step === 'scenario-walkthrough' && selectedProduct && (
        <ScenarioWalkthrough productType={selectedProduct} onContinue={handleScenarioContinue} />
      )}

      {step === 'cta' && selectedProduct && (
        <FinalCTA productType={selectedProduct} onRestart={handleRestart} />
      )}
    </main>
  );
}
