import React from 'react';

export const Header = ({ villageName, onAdminClick }: any) => (
  <header className="bg-white border-b border-slate-200 px-4 py-4 flex justify-between items-center">
    <h1 className="text-xl font-bold text-slate-800">{villageName}</h1>
    {onAdminClick && (
      <button onClick={onAdminClick} className="text-slate-500 hover:text-slate-800 transition-colors">
        Admin
      </button>
    )}
  </header>
);
