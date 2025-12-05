import React from 'react';
import { CheckCircle2, AlertTriangle, MapPin } from 'lucide-react';

export const ConclusionView = () => {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
       <div>
        <h2 className="text-3xl font-bold text-white mb-2">최종 결론 및 제언 (Conclusion)</h2>
        <p className="text-slate-400">
          데이터 분석을 통해 도출된 핵심 발견점과 향후 인프라 정책 방향성을 제시합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-brand-500">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
            <CheckCircle2 className="text-brand-500" />
            Supply Push 입증
          </h3>
          <p className="text-slate-300 leading-relaxed">
            2024년의 인프라 확충은 2025년 2월 전기차 등록 증가로 직결되었습니다. 
            인프라는 단순 편의시설이 아니라, 잠재 수요를 끌어내는 강력한 마케팅 수단이자 필수재임이 통계적으로 확인되었습니다.
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-teal-500">
          <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-4">
            <MapPin className="text-teal-500" />
            Quality Matters
          </h3>
          <p className="text-slate-300 leading-relaxed">
            '어디에' 짓느냐가 승패를 가릅니다. 접근성이 떨어지는 곳에 10개를 짓는 것보다, 
            유동 인구가 많은 마트나 휴게소에 1개를 짓는 것이 보급률 상승 기여도가 훨씬 높습니다.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-8 mt-8">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="text-yellow-500" />
            향후 정책 제언 (Action Plan)
        </h3>
        
        <div className="space-y-6">
            <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-brand-500 shrink-0">1</div>
                <div>
                    <h4 className="font-bold text-lg text-slate-200">생활 밀착형 거점 확대</h4>
                    <p className="text-slate-400 mt-1">
                        단순 개수 늘리기(Quantity)에서 벗어나, 대형마트, 아파트, 관공서 위주의 거점형 설치로 전환해야 합니다.
                    </p>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-brand-500 shrink-0">2</div>
                <div>
                    <h4 className="font-bold text-lg text-slate-200">충전 난민 해소 (Multiplexer)</h4>
                    <p className="text-slate-400 mt-1">
                        휴게소 등 대기 수요가 많은 곳에 1개소당 3기 이상의 충전기를 집중 설치하여 대기 시간을 획기적으로 줄여야 합니다.
                    </p>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-brand-500 shrink-0">3</div>
                <div>
                    <h4 className="font-bold text-lg text-slate-200">지역별 맞춤형 전략</h4>
                    <p className="text-slate-400 mt-1">
                        <span className="text-brand-400">수도권</span>: 주거/상업 믹스 전략 <br/>
                        <span className="text-brand-400">지방권</span>: 관광지 및 고속도로 휴게소 위주의 초급속 충전망 전략
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};