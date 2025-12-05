import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AnalysisStep, UploadedFile, AnalysisStatus } from './types';
import { PreprocessingView } from './components/views/PreprocessingView';
import { ModelComparisonView } from './components/views/ModelComparisonView';
import { FeatureImportanceView } from './components/views/FeatureImportanceView';
import { SimulationView } from './components/views/SimulationView';
import { ConclusionView } from './components/views/ConclusionView';
import { ChatAssistant } from './components/ChatAssistant';

const App: React.FC = () => {
  const [currentStep, setStep] = useState<AnalysisStep>(AnalysisStep.PREPROCESSING);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>('idle');

  const handleAnalyze = async () => {
    if (files.length === 0) return;
    
    setAnalysisStatus('analyzing');
    
    // Simulate complex analysis process
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    setAnalysisStatus('completed');
  };

  const renderContent = () => {
    // Block access to advanced views if analysis is not complete
    if (analysisStatus !== 'completed' && currentStep !== AnalysisStep.PREPROCESSING) {
       return (
         <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-fade-in">
           <div className="p-4 bg-slate-800 rounded-full text-slate-400">
             <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
             </svg>
           </div>
           <div>
             <h2 className="text-xl font-bold text-white">데이터 분석이 필요합니다</h2>
             <p className="text-slate-400 mt-2 max-w-md">
               '데이터 전처리' 단계에서 파일을 업로드하고 분석을 완료해주세요.<br/>
               분석이 완료되면 AI 모델이 자동으로 결과를 생성합니다.
             </p>
           </div>
           <button 
             onClick={() => setStep(AnalysisStep.PREPROCESSING)}
             className="px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg transition-colors font-medium"
           >
             데이터 업로드하러 가기
           </button>
         </div>
       );
    }

    switch (currentStep) {
      case AnalysisStep.PREPROCESSING:
        return (
          <PreprocessingView 
            files={files} 
            setFiles={setFiles}
            analysisStatus={analysisStatus}
            onAnalyze={handleAnalyze}
          />
        );
      case AnalysisStep.MODELS:
        return <ModelComparisonView />;
      case AnalysisStep.FEATURES:
        return <FeatureImportanceView />;
      case AnalysisStep.SIMULATION:
        return <SimulationView />;
      case AnalysisStep.CONCLUSION:
        return <ConclusionView />;
      default:
        return <PreprocessingView 
          files={files} 
          setFiles={setFiles} 
          analysisStatus={analysisStatus}
          onAnalyze={handleAnalyze}
        />;
    }
  };

  return (
    <Layout currentStep={currentStep} setStep={setStep}>
      {renderContent()}
      <ChatAssistant />
    </Layout>
  );
};

export default App;