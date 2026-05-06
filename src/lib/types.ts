export type Lifestyle = 'tech' | 'executive' | 'family';
export type Theme = 'professional' | 'warm';
export type ProductType = 'protection' | 'optimization' | 'participation' | 'leverage';
export type LearningPath = 'payoff' | 'scenario';

export type JourneyStep =
  | 'landing'
  | 'lifestyle'
  | 'story'
  | 'risk-selection'
  | 'product-brief'
  | 'learning-path'
  | 'payoff-diagram'
  | 'scenario-walkthrough'
  | 'cta';

export interface LifestyleOption {
  id: Lifestyle;
  label: string;
  description: string;
  theme: Theme;
}

export interface ProductTypeOption {
  id: ProductType;
  name: string;
  riskLabel: string;
  returnLabel: string;
  description: string;
  briefDescription: string;
  underlying: string;
  tags: {
    risk: string;
    return: string;
    decision: string;
  };
}

export interface ScenarioStep {
  id: string;
  text: string;
  highlight?: string;
  annotation?: string;
}

export interface ProductParams {
  [key: string]: number;
}

export interface PayoffDataPoint {
  x: number;
  y: number;
  y2?: number;
}

export interface PayoffChartConfig {
  productType: ProductType;
  title: string;
  xLabel: string;
  yLabel: string;
  data: PayoffDataPoint[];
  bounds?: { upper: number; lower: number };
  levels?: { [key: string]: number };
}
