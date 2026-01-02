
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <div className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-bold mb-6">함께 고민하겠습니다.</h2>
            <p className="text-xl text-gray-400 mb-12">
              새로운 아이디어가 있으신가요? 기술적인 난관에 부딪히셨나요?<br/>
              mvpcoding이 신뢰할 수 있는 개발 파트너가 되어 드립니다.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center shrink-0 border border-blue-600/30">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Email</h4>
                  <p className="text-gray-400 text-lg">contact@mvpcoding.co.kr</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-indigo-600/20 text-indigo-400 rounded-2xl flex items-center justify-center shrink-0 border border-indigo-600/30">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Office</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    서울특별시 금천구 가산디지털로 1로 2 (임시 주소)<br/>
                    it-Center 10층 mvpcoding
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-10 rounded-3xl border border-white/10 backdrop-blur-sm">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">이름 / 회사명</label>
                  <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white" placeholder="홍길동" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">연락처</label>
                  <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white" placeholder="010-0000-0000" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">이메일 주소</label>
                <input type="email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white" placeholder="example@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">문의 내용</label>
                <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white" placeholder="프로젝트에 대해 설명해주세요."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-500/20">
                문의하기 보내기
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
