
import React from 'react';
import { HAIRSTYLE_OPTIONS } from '../constants';
import { HairstyleOption } from '../types';

interface HairstyleGalleryProps {
  onSelect: (option: HairstyleOption) => void;
}

export const HairstyleGallery: React.FC<HairstyleGalleryProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {HAIRSTYLE_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onSelect(opt)}
          className="group relative bg-slate-50 border border-slate-100 rounded-xl p-4 text-left transition-all hover:bg-indigo-50 hover:border-indigo-200 hover:shadow-md"
        >
          <div className="mb-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              {opt.id.includes('short') && <i className="fas fa-user-tie"></i>}
              {opt.id.includes('waves') && <i className="fas fa-user-ninja"></i>}
              {opt.id.includes('bob') && <i className="fas fa-female"></i>}
              {opt.id.includes('undercut') && <i className="fas fa-male"></i>}
              {opt.id.includes('ash') && <i className="fas fa-brush"></i>}
            </div>
          </div>
          <h3 className="font-semibold text-slate-800 text-sm mb-1">{opt.name}</h3>
          <p className="text-xs text-slate-500 leading-tight">{opt.description}</p>
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <i className="fas fa-arrow-right text-indigo-400 text-xs"></i>
          </div>
        </button>
      ))}
    </div>
  );
};
