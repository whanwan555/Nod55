import React from 'react';
import { Home, Lock } from 'lucide-react';

interface HeaderProps {
  villageName: string;
  contactPhone?: string;
  onAdminClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ villageName, contactPhone, onAdminClick }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-md mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200">
            <Home size={22} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 leading-tight tracking-tight">
              {villageName}
            </h1>
            <div className="flex items-center gap-2">
              <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Village Payment</p>
              {contactPhone && (
                <>
                  <span className="text-[10px] text-slate-300">|</span>
                  <p className="text-[10px] text-slate-500 font-medium">โทร: {contactPhone}</p>
                </>
              )}
            </div>
          </div>
        </div>
        
        {onAdminClick && (
          <button 
            onClick={onAdminClick}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"
            title="สำหรับเจ้าหน้าที่"
          >
            <Lock size={20} />
          </button>
        )}
      </div>
    </header>
  );
};
