import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Send } from 'lucide-react';

interface SlipUploadProps {
  onUpload: (file: File) => void;
}

export const SlipUpload: React.FC<SlipUploadProps> = ({ onUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setPreview(null);
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
      // Logic would go here in a real app
      alert("จำลองการส่งสลิปเรียบร้อย! (Mock Submit)");
      clearFile();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mt-6">
      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
        <ImageIcon size={20} className="text-blue-600" />
        แนบหลักฐานการโอนเงิน
      </h3>

      {!preview ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group"
        >
          <div className="bg-slate-100 p-3 rounded-full mb-3 group-hover:bg-blue-100 transition-colors">
            <Upload size={24} className="text-slate-400 group-hover:text-blue-600" />
          </div>
          <p className="text-sm font-medium text-slate-600 group-hover:text-blue-700">คลิกเพื่ออัพโหลดสลิป</p>
          <p className="text-xs text-slate-400 mt-1">รองรับไฟล์ JPG, PNG</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <img src={preview} alt="Slip Preview" className="w-full max-h-64 object-contain" />
            <button 
              onClick={clearFile}
              className="absolute top-2 right-2 bg-black/50 hover:bg-red-500 text-white p-1.5 rounded-full backdrop-blur-sm transition-colors"
            >
              <X size={16} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-2">
                <p className="text-xs text-white truncate px-2">{fileName}</p>
            </div>
          </div>
          
          <button 
            onClick={handleSubmit}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-blue-600/20"
          >
            <Send size={18} />
            ยืนยันการชำระเงิน
          </button>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
};
