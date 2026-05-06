'use client';

import { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ProductType } from '@/lib/types';
import {
  generateProtectionPayoff,
  generateParticipationPayoff,
} from '@/lib/payoffCalculations';
import { productParams } from '@/data/payoffData';

interface PayoffDiagramProps {
  productType: ProductType;
  onContinue: () => void;
}

interface ChartConfig {
  data: { x: number; structured: number; traditional: number }[];
  xLabel: string;
  yLabel: string;
  xUnit: string;
  yUnit: string;
  referenceLines: { value: number; label: string; color: string }[];
  sliderMin: number;
  sliderMax: number;
  sliderStep: number;
  sliderDefault: number;
  getExplanation: (value: number) => {
    underlyingLabel: string;
    underlyingValue: string;
    structuredReturn: string;
    traditionalReturn: string;
    difference: string;
  };
}

function buildProtectionConfig(): ChartConfig {
  const { yieldCurve } = generateProtectionPayoff();
  const params = productParams.protection;

  const data = yieldCurve.map((point) => ({
    x: point.x,
    structured: Number(point.y.toFixed(2)),
    traditional: Number((point.y2 ?? 0).toFixed(2)),
  }));

  return {
    data,
    xLabel: 'Month',
    yLabel: 'Cumulative Return',
    xUnit: '',
    yUnit: '%',
    referenceLines: [
      { value: params.K1 * 100, label: `SORA Lower Bound (${(params.K1 * 100).toFixed(1)}%)`, color: '#ef4444' },
      { value: params.K2 * 100, label: `SORA Upper Bound (${(params.K2 * 100).toFixed(1)}%)`, color: '#ef4444' },
    ],
    sliderMin: 0,
    sliderMax: 12,
    sliderStep: 1,
    sliderDefault: 12,
    getExplanation: (month: number) => {
      const t = month / 12;
      const structuredReturn = 4 * t;
      const traditionalReturn = 1.4 * t;
      return {
        underlyingLabel: 'Time horizon',
        underlyingValue: `${month} month${month !== 1 ? 's' : ''}`,
        structuredReturn: `${structuredReturn.toFixed(2)}%`,
        traditionalReturn: `${traditionalReturn.toFixed(2)}%`,
        difference: `+${(structuredReturn - traditionalReturn).toFixed(2)}%`,
      };
    },
  };
}

function buildOptimizationConfig(): ChartConfig {
  const params = productParams.optimization;
  const initialPrice = params.P;
  const kickInLevel = initialPrice * (1 - params.K / 100);
  const couponRate = params.R * 100;

  // Build payoff at maturity based on stock closing price
  const data: { x: number; structured: number; traditional: number }[] = [];
  for (let price = 30; price <= 70; price += 0.5) {
    const stockReturn = ((price - initialPrice) / initialPrice) * 100;
    let structuredReturn: number;

    if (price >= kickInLevel) {
      // No kick-in event: get full coupon (3-month = 2.5%)
      structuredReturn = (couponRate / 12) * 3;
    } else {
      // Kick-in event: converted to stock + coupon earned
      structuredReturn = stockReturn + (couponRate / 12) * 3;
    }

    data.push({
      x: Number(price.toFixed(1)),
      structured: Number(structuredReturn.toFixed(2)),
      traditional: Number(stockReturn.toFixed(2)),
    });
  }

  return {
    data,
    xLabel: 'Stock Price at Maturity (USD)',
    yLabel: 'Return',
    xUnit: '$',
    yUnit: '%',
    referenceLines: [
      { value: kickInLevel, label: `Kick-in Level ($${kickInLevel.toFixed(2)})`, color: '#ef4444' },
      { value: initialPrice, label: `Initial Price ($${initialPrice.toFixed(2)})`, color: '#6b7280' },
    ],
    sliderMin: 30,
    sliderMax: 70,
    sliderStep: 0.5,
    sliderDefault: initialPrice,
    getExplanation: (price: number) => {
      const stockReturn = ((price - initialPrice) / initialPrice) * 100;
      let structuredReturn: number;
      if (price >= kickInLevel) {
        structuredReturn = (couponRate / 12) * 3;
      } else {
        structuredReturn = stockReturn + (couponRate / 12) * 3;
      }
      return {
        underlyingLabel: 'Stock price at maturity',
        underlyingValue: `$${price.toFixed(2)}`,
        structuredReturn: `${structuredReturn.toFixed(2)}%`,
        traditionalReturn: `${stockReturn.toFixed(2)}%`,
        difference: `${(structuredReturn - stockReturn) >= 0 ? '+' : ''}${(structuredReturn - stockReturn).toFixed(2)}%`,
      };
    },
  };
}

function buildParticipationConfig(): ChartConfig {
  const payoffData = generateParticipationPayoff();
  const params = productParams.participation;
  const barrier = 100 - params.K; // 70%
  const threshold = 100 + params.R; // 110%

  const data = payoffData.map((point) => ({
    x: point.x,
    structured: Number(point.y.toFixed(1)),
    traditional: Number((point.y2 ?? point.x).toFixed(1)),
  }));

  return {
    data,
    xLabel: 'Index Performance at Maturity (%)',
    yLabel: 'Redemption (%)',
    xUnit: '%',
    yUnit: '%',
    referenceLines: [
      { value: barrier, label: `Barrier (${barrier}%)`, color: '#ef4444' },
      { value: threshold, label: `Threshold (${threshold}%)`, color: '#22c55e' },
      { value: 100, label: 'Initial Level (100%)', color: '#6b7280' },
    ],
    sliderMin: 55,
    sliderMax: 135,
    sliderStep: 1,
    sliderDefault: 100,
    getExplanation: (perf: number) => {
      let structuredReturn: number;
      if (perf < barrier) {
        structuredReturn = perf;
      } else if (perf <= 100) {
        structuredReturn = threshold;
      } else {
        structuredReturn = perf + params.R;
      }
      return {
        underlyingLabel: 'Index performance',
        underlyingValue: `${perf}%`,
        structuredReturn: `${structuredReturn.toFixed(1)}% of principal`,
        traditionalReturn: `${perf.toFixed(1)}% of principal`,
        difference: `${(structuredReturn - perf) >= 0 ? '+' : ''}${(structuredReturn - perf).toFixed(1)}%`,
      };
    },
  };
}

function buildLeverageConfig(): ChartConfig {
  const params = productParams.leverage;
  const strike = params.K; // 290.16 accumulation price
  const initial = params.X; // 341.36
  const units = params.N; // 100
  const knockOut = initial * (1 - params.K1 / 100); // 204.82

  // Show payoff based on selling price
  const data: { x: number; structured: number; traditional: number }[] = [];
  for (let price = 200; price <= 500; price += 3) {
    const accumulatorReturn = (price - strike) * units;
    const directReturn = (price - initial) * units;

    data.push({
      x: price,
      structured: Number(accumulatorReturn.toFixed(0)),
      traditional: Number(directReturn.toFixed(0)),
    });
  }

  return {
    data,
    xLabel: 'Stock Price at Exit (USD)',
    yLabel: 'Profit / Loss (USD)',
    xUnit: '$',
    yUnit: '$',
    referenceLines: [
      { value: knockOut, label: `Knock-out ($${knockOut.toFixed(0)})`, color: '#ef4444' },
      { value: strike, label: `Accumulation Price ($${strike.toFixed(0)})`, color: '#22c55e' },
      { value: initial, label: `Initial Price ($${initial.toFixed(0)})`, color: '#6b7280' },
    ],
    sliderMin: 200,
    sliderMax: 500,
    sliderStep: 5,
    sliderDefault: Math.round(params.S),
    getExplanation: (price: number) => {
      const accumulatorReturn = (price - strike) * units;
      const directReturn = (price - initial) * units;
      return {
        underlyingLabel: 'Exit price',
        underlyingValue: `$${price.toFixed(2)}`,
        structuredReturn: `$${accumulatorReturn.toLocaleString()}`,
        traditionalReturn: `$${directReturn.toLocaleString()}`,
        difference: `${accumulatorReturn - directReturn >= 0 ? '+' : ''}$${(accumulatorReturn - directReturn).toLocaleString()}`,
      };
    },
  };
}

function getChartConfig(productType: ProductType): ChartConfig {
  switch (productType) {
    case 'protection':
      return buildProtectionConfig();
    case 'optimization':
      return buildOptimizationConfig();
    case 'participation':
      return buildParticipationConfig();
    case 'leverage':
      return buildLeverageConfig();
  }
}

const productLabels: Record<ProductType, { structured: string; traditional: string }> = {
  protection: { structured: 'Structured Product', traditional: 'Money Market Fund' },
  optimization: { structured: 'FCN (Structured)', traditional: 'Direct Stock Holding' },
  participation: { structured: 'PERLES Plus', traditional: 'Direct Underlying' },
  leverage: { structured: 'Accumulator', traditional: 'Direct Investment' },
};

export default function PayoffDiagram({ productType, onContinue }: PayoffDiagramProps) {
  const config = useMemo(() => getChartConfig(productType), [productType]);
  const [sliderValue, setSliderValue] = useState(config.sliderDefault);
  const labels = productLabels[productType];

  const explanation = useMemo(
    () => config.getExplanation(sliderValue),
    [config, sliderValue]
  );

  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 py-16">
      <div className="max-w-4xl w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Payoff Diagram — {productType.charAt(0).toUpperCase() + productType.slice(1)}
        </h2>

        {/* Chart */}
        <div className="w-full h-[360px] rounded-2xl bg-surface border border-border p-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={config.data} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="x"
                label={{ value: config.xLabel, position: 'bottom', offset: 5, style: { fill: 'var(--muted)', fontSize: 12 } }}
                tick={{ fill: 'var(--muted)', fontSize: 11 }}
                stroke="var(--border)"
              />
              <YAxis
                label={{ value: config.yLabel, angle: -90, position: 'insideLeft', offset: 10, style: { fill: 'var(--muted)', fontSize: 12 } }}
                tick={{ fill: 'var(--muted)', fontSize: 11 }}
                stroke="var(--border)"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--foreground)',
                  fontSize: 12,
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, color: 'var(--muted)' }}
              />
              {config.referenceLines.map((ref) => (
                <ReferenceLine
                  key={ref.label}
                  x={productType === 'protection' ? undefined : ref.value}
                  y={productType === 'protection' ? ref.value : undefined}
                  stroke={ref.color}
                  strokeDasharray="4 4"
                  label={{ value: ref.label, fill: ref.color, fontSize: 10, position: 'top' }}
                />
              ))}
              {/* Slider position indicator */}
              <ReferenceLine
                x={sliderValue}
                stroke="var(--accent)"
                strokeWidth={2}
                strokeDasharray="2 2"
              />
              <Line
                type="monotone"
                dataKey="structured"
                name={labels.structured}
                stroke="var(--primary)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="traditional"
                name={labels.traditional}
                stroke="var(--muted)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Slider */}
        <div className="mt-6 px-2">
          <label className="block text-sm text-muted mb-2">
            Adjust {config.xLabel.toLowerCase()} to explore payoff
          </label>
          <input
            type="range"
            min={config.sliderMin}
            max={config.sliderMax}
            step={config.sliderStep}
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            className="w-full accent-[var(--primary)]"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>{config.sliderMin}{config.xUnit}</span>
            <span className="font-medium text-foreground">
              {config.xUnit === '$' ? `$${sliderValue}` : `${sliderValue}${config.xUnit}`}
            </span>
            <span>{config.sliderMax}{config.xUnit}</span>
          </div>
        </div>

        {/* Explanation Card */}
        <div className="mt-6 p-5 rounded-2xl bg-surface border border-border">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted text-xs">{explanation.underlyingLabel}</p>
              <p className="font-semibold">{explanation.underlyingValue}</p>
            </div>
            <div>
              <p className="text-muted text-xs">Incremental return</p>
              <p className="font-semibold text-primary">{explanation.difference}</p>
            </div>
            <div>
              <p className="text-muted text-xs">{labels.structured}</p>
              <p className="font-medium">{explanation.structuredReturn}</p>
            </div>
            <div>
              <p className="text-muted text-xs">{labels.traditional}</p>
              <p className="font-medium">{explanation.traditionalReturn}</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-4 text-[11px] text-muted text-center max-w-2xl mx-auto">
          For educational illustration only. This does not constitute investment advice, an offer, a
          recommendation, or a solicitation to buy or sell any financial product.
        </p>

        {/* Continue */}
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
