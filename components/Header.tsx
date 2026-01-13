
import React from 'react';

interface HeaderProps {
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="fixed top-0 inset-x-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={onReset}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
            <i className="fas fa-scissors"></i>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            幻发 AI
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-indigo-600 transition-colors">趋势</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">社区</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">帮助</a>
          <button 
            onClick={onReset}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all text-xs"
          >
            开始新设计
          </button>
        </nav>
      </div>
    </header>
  );
};
