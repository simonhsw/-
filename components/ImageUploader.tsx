
import React, { useRef, useState } from 'react';

interface ImageUploaderProps {
  onCapture: (data: string, mimeType: string) => void;
  label?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onCapture, label = "选择图片" }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        onCapture(dataUrl, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera Error:", err);
      alert("无法访问摄像头");
      setIsCameraActive(false);
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        
        // Stop stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        
        onCapture(dataUrl, 'image/png');
        setIsCameraActive(false);
      }
    }
  };

  if (isCameraActive) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-4">
        <video ref={videoRef} autoPlay playsInline className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl" />
        <div className="mt-8 flex space-x-6">
          <button 
            onClick={() => setIsCameraActive(false)}
            className="w-16 h-16 rounded-full bg-white/20 text-white flex items-center justify-center text-xl hover:bg-white/30 transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
          <button 
            onClick={takePhoto}
            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center text-3xl shadow-xl hover:scale-105 transition-transform"
          >
            <i className="fas fa-camera"></i>
          </button>
        </div>
        <canvas ref={canvasRef} className="hidden" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div 
        className="relative border-2 border-dashed border-slate-300 bg-white rounded-2xl p-12 transition-all hover:border-indigo-400 group cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 transition-transform group-hover:scale-110">
            <i className="fas fa-cloud-upload-alt text-3xl"></i>
          </div>
          <div className="space-y-1">
            <p className="text-lg font-semibold text-slate-700">{label}</p>
            <p className="text-sm text-slate-400">支持 JPG, PNG 格式图片</p>
          </div>
          <div className="flex gap-4 mt-2">
            <span className="px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors">
              选择本地文件
            </span>
          </div>
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange} 
        />
      </div>
      
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="h-px flex-1 bg-slate-200"></div>
        <span className="text-slate-400 text-sm font-medium">或者</span>
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>

      <button 
        onClick={startCamera}
        className="mt-6 w-full flex items-center justify-center space-x-2 py-4 bg-white border border-slate-200 rounded-2xl text-slate-700 font-semibold hover:bg-slate-50 transition-colors shadow-sm"
      >
        <i className="fas fa-camera text-indigo-600"></i>
        <span>即刻拍摄照片</span>
      </button>
    </div>
  );
};
