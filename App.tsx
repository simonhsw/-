
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { HairstyleGallery } from './components/HairstyleGallery';
import { ResultDisplay } from './components/ResultDisplay';
import { CustomEditor } from './components/CustomEditor';
import { LoadingOverlay } from './components/LoadingOverlay';
import { GeminiService } from './services/geminiService';
import { UserImage, AppState, GenerationResult } from './types';
import { HAIRSTYLE_OPTIONS } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [userImage, setUserImage] = useState<UserImage | null>(null);
  const [refImage, setRefImage] = useState<UserImage | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  
  const geminiServiceRef = useRef<GeminiService | null>(null);

  useEffect(() => {
    geminiServiceRef.current = new GeminiService();
  }, []);

  const handleImageCapture = (data: string, mimeType: string) => {
    setUserImage({ data, mimeType });
    setAppState(AppState.IDLE);
    setResult(null);
  };

  const handleProcess = async (prompt: string, referenceImg?: UserImage) => {
    if (!userImage) return;

    setAppState(AppState.PROCESSING);
    setErrorMessage('');

    try {
      const imageUrl = await geminiServiceRef.current?.generateHairstyle(
        userImage,
        prompt,
        referenceImg || refImage || undefined
      );

      if (imageUrl) {
        setResult({ imageUrl, prompt });
        setAppState(AppState.RESULT);
      } else {
        throw new Error("未能生成发型效果图，请重试。");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || '生成过程中发生错误');
      setAppState(AppState.ERROR);
    }
  };

  const reset = () => {
    setUserImage(null);
    setRefImage(null);
    setResult(null);
    setAppState(AppState.IDLE);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <Header onReset={reset} />

      <main className="max-w-4xl mx-auto px-4 pt-24 space-y-8">
        {!userImage ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <section className="text-center space-y-4 mb-10">
              <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                您的专属 AI 造型师
              </h1>
              <p className="text-slate-500 text-lg">
                上传或拍摄照片，立即预览数百种潮流发型
              </p>
            </section>
            <ImageUploader onCapture={handleImageCapture} label="上传本人照片" />
          </div>
        ) : (
          <div className="space-y-8 pb-10">
            {/* Action Area */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left: Original Preview */}
              <div className="md:col-span-4">
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 relative group">
                    <img src={userImage.data} alt="Original" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setUserImage(null)}
                      className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <i className="fas fa-sync-alt"></i>
                    </button>
                    <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                      <p className="text-white text-xs font-medium">当前照片</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Controls & Options */}
              <div className="md:col-span-8 space-y-6">
                {appState === AppState.RESULT && result && (
                  <ResultDisplay result={result} onBack={() => setAppState(AppState.IDLE)} />
                )}

                {appState !== AppState.RESULT && (
                  <>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <h2 className="text-lg font-semibold mb-4 flex items-center">
                        <i className="fas fa-magic text-indigo-500 mr-2"></i>
                        热门发型推荐
                      </h2>
                      <HairstyleGallery onSelect={(opt) => handleProcess(opt.prompt)} />
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <h2 className="text-lg font-semibold mb-4 flex items-center">
                        <i className="fas fa-sliders-h text-purple-500 mr-2"></i>
                        深度定制
                      </h2>
                      <CustomEditor 
                        onGenerate={handleProcess} 
                        refImage={refImage}
                        setRefImage={setRefImage}
                      />
                    </div>
                  </>
                )}

                {appState === AppState.ERROR && (
                  <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-600 flex items-center">
                    <i className="fas fa-exclamation-circle mr-3"></i>
                    {errorMessage}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {appState === AppState.PROCESSING && <LoadingOverlay />}
    </div>
  );
};

export default App;
