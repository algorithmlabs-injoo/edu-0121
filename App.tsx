
import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import ResultView from './components/ResultView';
import { analyzeCareer } from './services/geminiService';
import { StudentProfile, ConsultationResponse } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConsultationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConsultation = async (profile: StudentProfile, fileData?: string) => {
    setLoading(true);
    setError(null);
    try {
      const analysisResult = await analyzeCareer(profile, fileData);
      setResult(analysisResult);
    } catch (err: any) {
      console.error(err);
      if (err?.message?.includes("Requested entity was not found")) {
        setError("API 설정 오류입니다. 교수님 계정의 프로젝트 설정을 확인해주세요.");
      } else {
        setError("분석 중 오류가 발생했습니다. 성적이나 성향 데이터를 다시 확인해주세요.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-800 to-slate-900 text-white py-12 mb-10 shadow-xl border-b border-indigo-500/20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-5 mb-4">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 shadow-2xl">
              <span className="text-4xl drop-shadow-lg">👨‍🔬</span>
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight mb-1">화학공정 진로 상담 에이전트</h1>
              <p className="text-indigo-200 font-medium">졸업 예정자를 위한 1:1 맞춤형 산업 현장 가이드</p>
            </div>
          </div>
          <div className="flex gap-3 text-xs font-bold uppercase tracking-wider">
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">NCS 기반</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">O*NET 매칭</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10">국내 기업 연계</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {!result ? (
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <StudentForm onSubmit={handleConsultation} loading={loading} />
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium animate-pulse">
                  ⚠️ {error}
                </div>
              )}
            </div>
            
            <div className="lg:col-span-5 hidden lg:block">
              <div className="sticky top-10 space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
                    상담 프로세스
                  </h3>
                  <div className="space-y-8 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-100">
                    {[
                      { title: "성향 리포트 분석", desc: "업로드한 MBTI/홀랜드 보고서에서 핵심 직무 역량을 추출합니다.", icon: "📄" },
                      { title: "학업 성취도 매칭", desc: "이수 과목과 평점을 기반으로 실무/이론 강점을 구분합니다.", icon: "📊" },
                      { title: "글로벌 표준 데이터 연계", desc: "NCS(국가표준) 및 O*NET 데이터와 매칭하여 전문성을 검증합니다.", icon: "🌐" },
                      { title: "맞춤형 취업 로드맵", desc: "추천 직무별 타겟 기업과 필수 자격증 등 보완 사항을 제시합니다.", icon: "🚀" }
                    ].map((step, i) => (
                      <div key={i} className="flex gap-6 relative z-10">
                        <div className="w-8 h-8 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center text-xs font-black text-indigo-600 flex-shrink-0 shadow-sm">
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 flex items-center gap-2">
                            {step.icon} {step.title}
                          </h4>
                          <p className="text-sm text-slate-500 mt-1 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-indigo-900 p-8 rounded-3xl shadow-2xl text-white relative overflow-hidden group">
                  <div className="relative z-10">
                    <p className="italic text-indigo-100 text-lg leading-relaxed mb-6">
                      "화학 공정은 정답이 정해져 있는 과정이지만, 여러분의 진로는 수천 가지의 반응 결과와 같습니다. 최고의 공정 효율을 낼 수 있는 여러분만의 길을 찾읍시다."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold">교수</div>
                      <p className="text-sm font-bold text-indigo-300">공정공학과 지도교수 드림</p>
                    </div>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ResultView result={result} onReset={() => setResult(null)} />
        )}
      </main>

      <footer className="mt-20 py-10 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
          ChemPath Advisor: Professional Career Agent for Chemical Engineering
        </p>
      </footer>
    </div>
  );
};

export default App;
