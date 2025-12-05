import React, { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { SimulationState } from '../../types';

const BASE_EV_ADOPTION = 100000; // Baseline scenario

export const SimulationView = () => {
  const [params, setParams] = useState<SimulationState>({
    infraGrowth: 0,
    accessibilityScore: 0,
    mobilityScore: 0,
  });

  const [prediction, setPrediction] = useState(BASE_EV_ADOPTION);
  const [growthRate, setGrowthRate] = useState(0);

  // Weights derived from Feature Importance analysis
  const WEIGHTS = {
    infra: 1.0,  // Base driver
    access: 1.5, // 1.5x multiplier effect for quality locations
    mobility: 1.2 // 1.2x multiplier for highway
  };

  useEffect(() => {
    // Simple simulation logic based on the prompt's scenario analysis
    // Formula: Base + (Infra * W1) + (Access * W2) + (Mobility * W3)
    // Normalized to show relative impact
    
    const infraImpact = (params.infraGrowth * 2000) * WEIGHTS.infra; 
    const accessImpact = (params.accessibilityScore * 2000) * WEIGHTS.access;
    const mobilityImpact = (params.mobilityScore * 2000) * WEIGHTS.mobility;

    const newTotal = BASE_EV_ADOPTION + infraImpact + accessImpact + mobilityImpact;
    
    setPrediction(Math.floor(newTotal));
    setGrowthRate(((newTotal - BASE_EV_ADOPTION) / BASE_EV_ADOPTION) * 100);
  }, [params]);

  const Slider = ({ label, value, setter, color }: any) => (
    <div className="space-y-3">
      <div className="flex justify-between">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <span className={`text-sm font-bold ${color}`}>+{value}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="50"
        value={value}
        onChange={(e) => setter(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>Current</span>
        <span>+50% Improv.</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">정책 시뮬레이션 (Policy Simulator)</h2>
        <p className="text-slate-400">
          "만약 우리가 인프라 정책을 바꾼다면?" — 분석된 모델 가중치를 기반으로 정책 변화에 따른 보급률 변화를 예측합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 space-y-8">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="p-1 bg-brand-500 rounded"></span> 정책 변수 조정
          </h3>
          
          <Slider 
            label="충전소 총량 확대 (양적 투자)" 
            value={params.infraGrowth} 
            setter={(v: number) => setParams({...params, infraGrowth: v})}
            color="text-blue-400"
          />
          
          <Slider 
            label="생활 밀착형 접근성 개선 (질적 투자)" 
            value={params.accessibilityScore} 
            setter={(v: number) => setParams({...params, accessibilityScore: v})}
            color="text-teal-400"
          />
          
          <Slider 
            label="고속도로/휴게소 확충 (이동성 투자)" 
            value={params.mobilityScore} 
            setter={(v: number) => setParams({...params, mobilityScore: v})}
            color="text-purple-400"
          />

          <button 
            onClick={() => setParams({infraGrowth: 0, accessibilityScore: 0, mobilityScore: 0})}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors"
          >
            <RefreshCw size={14} /> 초기화
          </button>
        </div>

        {/* Results */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-brand-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <h3 className="text-lg text-slate-400 font-medium mb-2 relative z-10">예상 전기차 누적 등록 대수</h3>
          <div className="text-5xl md:text-6xl font-bold text-white mb-4 relative z-10 tabular-nums">
            {prediction.toLocaleString()}
            <span className="text-lg text-slate-500 font-normal ml-2">대</span>
          </div>

          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg w-fit ${growthRate > 0 ? 'bg-green-500/20 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
            <TrendingUp size={20} />
            <span className="font-bold text-lg">+{growthRate.toFixed(1)}%</span>
            <span className="text-sm opacity-80">증가 예상</span>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 relative z-10">
            <h4 className="font-bold text-white mb-2">AI Simulation Insight</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              분석 결과, 단순 총량(1번 슬라이더)을 늘리는 것보다 <strong className="text-teal-400">생활 접근성(2번 슬라이더)</strong>을 높일 때 
              보급률 증가폭이 약 <strong>1.5배</strong> 더 높게 나타납니다. 
              효율적인 예산 집행을 위해 마트와 아파트 단지 중심의 설치 전략이 권장됩니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};