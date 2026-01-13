
import React, { useState, useEffect } from 'react';
import { LOADING_MESSAGES } from '../constants';

export const LoadingOverlay: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center space-y-6 animate-in zoom-in-95 duration-300">
        <div className="relative w-24 h-24 mx-auto">
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-indigo-600 text-2xl">
            <i className="fas fa-magic"></i>
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-800">正在生成设计...</h2>
          <p className="text-slate-500 text-sm h-10 transition-all duration-500 flex items-center justify-center">
            {LOADING_MESSAGES[msgIndex]}
          </p>
        </div>

        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div className="bg-indigo-600 h-full w-2/3 rounded-full animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        
        <p className="text-[10px] text-slate-400 italic">
          AI 正在对数百万个发型样本进行比对，以求达到最佳效果
        </p>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(150%); }
        }
      `}</style>
    </div>
  );
};
