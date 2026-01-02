
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            mvpcoding
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 mvpcoding. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">이용약관</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
