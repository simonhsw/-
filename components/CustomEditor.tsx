
import React, { useState, useRef } from 'react';
import { UserImage } from '../types';

interface CustomEditorProps {
  onGenerate: (prompt: string, refImage?: UserImage) => void;
  refImage: UserImage | null;
  setRefImage: (img: UserImage | null) => void;
}

export const CustomEditor: React.FC<CustomEditorProps> = ({ onGenerate, refImage, setRefImage }) => {
  const [prompt, setPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRefUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setRefImage({ data: event.target?.result as string, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() && !refImage) {
      alert("请输入设计要求或上传参考图");
      return;
    }
    onGenerate(prompt || "Please apply the hairstyle from the reference image to the user's photo.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-600">输入您的具体要求</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="例如：把我的头发染成紫红色，并修剪成中长碎发..."
          className="w-full h-24 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600">上传发型参考图 (可选)</label>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`aspect-video rounded-xl border-2 border-dashed flex items-center justify-center cursor-pointer transition-all ${
              refImage ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
            }`}
          >
            {refImage ? (
              <img src={refImage.data} alt="Ref" className="w-full h-full object-cover rounded-xl" />
            ) : (
              <div className="text-center">
                <i className="fas fa-image text-slate-400 mb-1"></i>
                <p className="text-[10px] text-slate-400">点击上传参考图</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleRefUpload} 
            />
          </div>
          {refImage && (
            <button 
              type="button" 
              onClick={(e) => { e.stopPropagation(); setRefImage(null); }}
              className="text-[10px] text-red-500 hover:underline"
            >
              移除参考图
            </button>
          )}
        </div>

        <div className="flex flex-col justify-end">
          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <i className="fas fa-wand-magic-sparkles"></i>
            <span>立即设计</span>
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 pt-2">
        {["添加复古滤镜", "染成海盐蓝", "增加蓬松感", "去除背景杂物"].map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setPrompt(tag)}
            className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs hover:bg-indigo-100 hover:text-indigo-600 transition-colors"
          >
            + {tag}
          </button>
        ))}
      </div>
    </form>
  );
};
