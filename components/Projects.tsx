
import React from 'react';

const projects = [
  {
    title: "인터넷우체국 편집기 개발",
    category: "Web / Desktop Tool",
    description: "인터넷우체국 서비스 내에서 우편물 및 홍보물 등을 자유롭게 디자인하고 발송할 수 있는 고성능 편집기 엔진 및 UI를 구축하였습니다.",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
    tags: ["Editor Engine", "React", "C#"]
  },
  {
    title: "가나향 전력관리 시스템(EMS)",
    category: "Industrial IoT",
    description: "가나 전력망의 실시간 모니터링 및 효율적인 에너지 분배를 위한 전력 관리 시스템(Energy Management System)을 개발하였습니다.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800",
    tags: ["EMS", "Dashboard", "Real-time Data"]
  },
  {
    title: "코일강판공장 생산 이력 시스템",
    category: "Manufacturing MES",
    description: "코일 강판 생산 전 과정의 데이터를 트래킹하고 품질 이력을 관리하여 공정 효율을 극대화하는 시스템을 구축하였습니다.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    tags: ["MES", "C#", "SQL Server"]
  },
  {
    title: "방산 무인항공기(UAV) SW 개발",
    category: "Defense / Embedded",
    description: "무인 항공기의 제어 및 임무 수행을 위한 고신뢰성 소프트웨어를 개발하여 방산 분야의 기술력을 입증하였습니다.",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800",
    tags: ["UAV", "Control Logic", "Python"]
  }
];

export const Projects: React.FC = () => {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">주요 프로젝트 실적</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            공공기관부터 제조, 에너지, 방산까지 mvpcoding의 폭넓은 경험과 기술력을 증명하는 주요 프로젝트들입니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-bold rounded shadow-sm uppercase">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-semibold text-gray-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
