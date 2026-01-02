
import React from 'react';

export const Solutions: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center p-8 md:p-16">
            <div className="text-white">
              <span className="bg-blue-500/20 text-blue-300 px-4 py-1 rounded-full text-sm font-semibold border border-blue-500/30">
                특화 솔루션
              </span>
              <h2 className="text-4xl font-bold mt-6 mb-8 leading-tight">
                LoRa 기반 산림 재난<br/> 조기징후 탐지 및 현장 실증 시스템
              </h2>
              <p className="text-lg text-blue-100/80 mb-10 leading-relaxed">
                시범과제로 개발된 본 시스템은 장거리 저전력 통신 기술인 LoRa를 활용하여 산림 내 
                이상 징후를 실시간으로 탐지합니다. 험난한 지형에서도 안정적인 데이터 전송이 가능하며, 
                조기 경보 시스템을 통해 재난 대응 시간을 획기적으로 단축시킵니다.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "저전력 광대역 통신(LoRa) 기술 적용",
                  "실시간 산불 및 지반 변형 모니터링",
                  "AI 기반 데이터 분석 및 예측 알고리즘",
                  "현장 연동 실증 모바일 앱 지원"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button className="px-8 py-4 bg-white text-blue-900 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                솔루션 상세 문의
              </button>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-cyan-400 opacity-20 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000" 
                alt="Forest Monitoring" 
                className="relative z-10 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
