import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { MODEL_DATA } from '../../constants';

export const ModelComparisonView = () => {
  return (
    <div className="space-y-8 animate-fade-in">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">모델 성능 평가 비교</h2>
        <p className="text-slate-400">
          4가지 모델을 적용하여 예측 정확도(R²)를 비교 분석했습니다. 
          데이터의 비선형성과 지역적 특성을 가장 잘 설명하는 모델을 선정합니다.
        </p>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-sm h-[400px]">
        <h3 className="text-lg font-semibold text-white mb-6">모델별 결정계수 (R² Score)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart
            data={MODEL_DATA}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
            <YAxis stroke="#94a3b8" domain={[0.7, 1.0]} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
              itemStyle={{ color: '#f8fafc' }}
              formatter={(value: number) => [value.toFixed(2), 'R² Score']}
            />
            <Legend />
            <Bar dataKey="r2" name="R² Score (Accuracy)" radius={[4, 4, 0, 0]} barSize={60}>
              {MODEL_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {MODEL_DATA.map((model) => (
          <div key={model.name} className={`p-4 rounded-lg border ${model.name.includes('Selected') ? 'bg-slate-800 border-brand-500 ring-1 ring-brand-500' : 'bg-slate-900 border-slate-700'}`}>
            <div className="flex justify-between items-start mb-2">
              <h4 className={`font-bold ${model.name.includes('Selected') ? 'text-brand-400' : 'text-slate-300'}`}>{model.name}</h4>
              <span className="text-xs font-mono px-2 py-1 bg-slate-950 rounded text-slate-400">R²: {model.r2}</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 h-10">{model.desc}</p>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">RMSE: {model.rmse}</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">MAE: {model.mae}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-brand-900/20 border border-brand-500/30 p-4 rounded-lg flex gap-4 items-start">
        <div className="p-2 bg-brand-500/10 rounded-full text-brand-400 shrink-0">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h4 className="font-bold text-brand-100">최종 모델 선정: XGBoost</h4>
          <p className="text-sm text-brand-200/70 mt-1">
            가장 높은 예측 정확도(0.94)를 기록했으며, 제주도(렌터카)나 서울(고밀도 주거)과 같은 
            지역별 특이 케이스(Outlier)를 가장 효과적으로 학습하여 보정했습니다.
          </p>
        </div>
      </div>
    </div>
  );
};