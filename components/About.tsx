
import React from 'react';

const TechCard: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item, idx) => (
        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full font-medium">
          {item}
        </span>
      ))}
    </div>
  </div>
);

export const About: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">About mvpcoding</span>
            <h2 className="text-4xl font-bold mt-4 mb-6 leading-tight">
              당신의 비즈니스를 현실로 만드는<br/> 최적의 소프트웨어 솔루션
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              mvpcoding은 단순히 코드를 작성하는 것을 넘어, 고객사의 비즈니스 요구사항을 깊이 이해하고 
              가장 효율적이고 확장 가능한 아키텍처를 설계합니다. 데스크톱 애플리케이션부터 복잡한 산업용 시스템, 
              그리고 트렌디한 모바일 앱까지 폭넓은 기술 스펙트럼을 보유하고 있습니다.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <p className="text-3xl font-bold">100%</p>
                <p className="text-gray-500">프로젝트 완수율</p>
              </div>
              <div className="border-l-4 border-indigo-600 pl-4">
                <p className="text-3xl font-bold">다양한</p>
                <p className="text-gray-500">도메인 경험</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Team Meeting" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <TechCard 
            title="Desktop & Industrial" 
            items={['C#', 'WPF', 'WinForms', 'MES System', 'GUI Editor']}
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
          />
          <TechCard 
            title="Backend & Data" 
            items={['Python', 'Java', 'Spring', 'Django', 'FastAPI']}
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>}
          />
          <TechCard 
            title="Web & Mobile" 
            items={['React', 'Next.js', 'Android', 'iOS', 'Hybrid App']}
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
          />
        </div>
      </div>
    </div>
  );
};
