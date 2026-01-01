import React, { useState, useEffect } from 'react';
import { Lock, Delete, ChevronLeft } from 'lucide-react';

interface AdminLoginProps {
  correctPin: string;
  onLogin: () => void;
  onCancel: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ correctPin, onLogin, onCancel }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === correctPin) {
        onLogin();
      } else {
        setError(true);
        setTimeout(() => {
            setPin('');
            setError(false);
        }, 500);
      }
    }
  }, [pin, onLogin, correctPin]);

  const handleNumClick = (num: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${error ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-600'}`}>
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">เข้าสู่ระบบ</h2>
          <p className="text-slate-500 text-sm mt-1">กรุณากรอกรหัส PIN 4 หลัก</p>
        </div>

        {/* PIN Display Dots */}
        <div className="flex justify-center gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                i < pin.length
                  ? error 
                    ? 'bg-red-500 scale-110' 
                    : 'bg-blue-600 scale-110'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
        
        {error && (
            <p className="text-red-500 text-center text-sm mb-6 animate-pulse">รหัสผ่านไม่ถูกต้อง</p>
        )}

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-[280px] mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleNumClick(num.toString())}
              className="w-16 h-16 rounded-full bg-white shadow-sm border border-slate-200 text-2xl font-semibold text-slate-700 active:bg-slate-100 active:scale-95 transition-all flex items-center justify-center mx-auto"
            >
              {num}
            </button>
          ))}
          
          {/* Bottom Row */}
          <button
            onClick={onCancel}
            className="w-16 h-16 rounded-full text-slate-400 hover:text-slate-600 active:bg-slate-100 active:scale-95 transition-all flex items-center justify-center mx-auto"
            title="กลับหน้าหลัก"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={() => handleNumClick('0')}
            className="w-16 h-16 rounded-full bg-white shadow-sm border border-slate-200 text-2xl font-semibold text-slate-700 active:bg-slate-100 active:scale-95 transition-all flex items-center justify-center mx-auto"
          >
            0
          </button>
          
          <button
            onClick={handleDelete}
            className="w-16 h-16 rounded-full text-slate-400 hover:text-red-500 active:bg-red-50 active:scale-95 transition-all flex items-center justify-center mx-auto"
          >
            <Delete size={24} />
          </button>
        </div>

        <p className="text-center text-xs text-slate-400">
           กรุณาติดต่อผู้ดูแลระบบหากลืมรหัสผ่าน
        </p>
      </div>
    </div>
  );
};