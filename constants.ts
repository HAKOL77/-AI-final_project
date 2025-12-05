import { ModelPerformance, FeatureImportance } from './types';

export const MODEL_DATA: ModelPerformance[] = [
  { name: 'Linear Regression', r2: 0.82, rmse: 'High', mae: 'High', desc: '기본적인 정비례 관계 설명, 지역 특성 반영 부족', color: '#94a3b8' },
  { name: 'MLP (Neural Net)', r2: 0.86, rmse: 'Mid', mae: 'Mid', desc: '복잡한 관계 파악 가능하나 데이터 부족으로 과적합 우려', color: '#60a5fa' },
  { name: 'Random Forest', r2: 0.89, rmse: 'Mid', mae: 'Mid', desc: '변수 중요도 파악 용이, 마트/휴게소 영향력 포착', color: '#34d399' },
  { name: 'XGBoost (Selected)', r2: 0.94, rmse: 'Low', mae: 'Low', desc: '최고 정확도. 이상치(제주/서울) 패턴 학습 완료', color: '#f472b6' },
];

export const FEATURE_DATA: FeatureImportance[] = [
  { 
    name: 'X1: 인프라 총량', 
    value: 45, 
    category: 'Infrastructure', 
    desc: '2024년 기준 충전소 누적 개수',
    insightTitle: '압도적 총량의 법칙 (Quantity)',
    insightContent: '전체 중요도의 45%를 차지합니다. 초기 시장에서는 "일단 충전소가 보여야 한다"는 심리적 안정감이 가장 중요함을 의미합니다. 지역 내 절대적인 충전소 개수가 전기차 등록 대수의 하한선(Baseline)을 결정합니다.'
  },
  { 
    name: 'X3: 생활 접근성', 
    value: 25, 
    category: 'Accessibility', 
    desc: '마트, 주민센터, 아파트 설치 비율',
    insightTitle: '생활 밀착형 입지 (Quality)',
    insightContent: '단순 개수보다 "마트"나 "관공서" 등 생활 반경 내 설치 여부가 25%의 영향력을 가집니다. 충전을 위해 따로 시간을 내지 않아도 되는 접근성이 구매 장벽을 크게 낮춥니다.'
  },
  { 
    name: 'X4: 이동 편의성', 
    value: 15, 
    category: 'Mobility', 
    desc: '고속도로 휴게소, 주유소 설치 비율',
    insightTitle: '장거리 이동의 확신 (Mobility)',
    insightContent: '고속도로 휴게소와 주유소의 충전 인프라는 "장거리 운행에 대한 불안감(Range Anxiety)"을 해소하는 핵심 요인입니다. 이는 전기차를 세컨드카가 아닌 메인카로 선택하게 만듭니다.'
  },
  { 
    name: 'X2: 성장성 (CAGR)', 
    value: 10, 
    category: 'Infrastructure', 
    desc: '최근 3년 연평균 증가율',
    insightTitle: '인프라 확장 속도 (Momentum)',
    insightContent: '인프라가 얼마나 빠르게 늘어나고 있는지 보여주는 지표입니다. 현재 인프라가 조금 부족하더라도, 빠른 설치 속도가 보장된다면 잠재적 구매자들에게 긍정적인 신호를 줍니다.'
  },
  { 
    name: 'X5: 충전 용이성', 
    value: 5, 
    category: 'Efficiency', 
    desc: '1개소당 충전기 평균 설치 개수',
    insightTitle: '대기 시간의 최소화 (Efficiency)',
    insightContent: '한 장소에 여러 대의 충전기가 설치(Multiplexer)되어 있는지는 실제 사용자의 만족도와 직결됩니다. 충전 대기 시간을 줄여주어 부정적 경험을 방지하는 역할을 합니다.'
  },
];

export const REPORT_CONTEXT = `
당신은 전기차 보급률 예측 및 인프라 상관관계 분석 전문가 AI입니다.
다음 분석 보고서를 바탕으로 사용자의 질문에 답변하세요.

[통합 데이터 분석 보고서 요약]
주제: 충전 인프라의 접근성이 전기차 보급률 예측에 미치는 영향
Target(Y): 2025년 2월 전기차 등록 대수
주요 변수(X): 인프라 총량(X1), 성장성(X2), 생활 접근성(X3), 이동 편의성(X4), 충전 용이성(X5).

모델링 결과:
1. XGBoost가 R2 0.94로 가장 우수한 성능을 보임.
2. 변수 중요도는 인프라 총량(X1) > 생활 접근성(X3) > 이동 편의성(X4) 순서임.
3. 결론: "공급이 수요를 견인한다(Supply Push)" 및 "어디에 짓느냐(Quality)가 중요하다".

정책 제언:
- 양적 팽창에서 질적 고도화로 전환.
- 생활 밀착형(마트, 관공서) 거점 확대.
- 휴게소 등 집중형 충전 스테이션 구축.
`;