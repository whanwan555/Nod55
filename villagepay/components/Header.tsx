import React from 'react';
import { Home, Lock } from 'lucide-react';

interface HeaderProps {
  villageName: string;
  onAdminClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ villageName, onAdminClick }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-md">
            <Home size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">
              {villageName}
            </h1>
            <p className="text-xs text-slate-500 font-medium">ระบบรับชำระเงินออนไลน์</p>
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
