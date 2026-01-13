
import React from 'react';
import { GenerationResult } from '../types';

interface ResultDisplayProps {
  result: GenerationResult;
  onBack: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onBack }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `my-new-hairstyle-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="animate-in zoom-in-95 fade-in duration-500 space-y-6">
      <div className="bg-white p-4 rounded-2xl shadow-xl border border-indigo-100 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 relative">
          <img 
            src={result.imageUrl} 
            alt="AI Designed Hairstyle" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
             <button 
              onClick={downloadImage}
              className="bg-white text-slate-900 w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              title="保存到本地"
            >
              <i className="fas fa-download"></i>
            </button>
            <button 
              className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              title="分享"
            >
              <i className="fas fa-share-alt"></i>
            </button>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-800">设计已完成</h3>
            <p className="text-xs text-slate-400">基于您的要求: "{result.prompt.length > 25 ? result.prompt.substring(0, 25) + '...' : result.prompt}"</p>
          </div>
          <button 
            onClick={onBack}
            className="text-indigo-600 text-sm font-semibold hover:underline"
          >
            调整设计
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={onBack}
          className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all flex items-center justify-center space-x-2"
        >
          <i className="fas fa-redo"></i>
          <span>换个样式</span>
        </button>
        <button 
          onClick={downloadImage}
          className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center space-x-2"
        >
          <i className="fas fa-save"></i>
          <span>保存图片</span>
        </button>
      </div>
    </div>
  );
};
