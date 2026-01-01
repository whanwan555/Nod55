import React, { useState } from 'react';

export const AdminLogin = ({ correctPin, onLogin, onCancel }: any) => {
  const [pin, setPin] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === correctPin) onLogin();
    else alert('PIN ไม่ถูกต้อง');
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">ผู้ดูแลระบบ</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="password" 
          placeholder="ใส่รหัส PIN"
          value={pin}
          onChange={e => setPin(e.target.value)}
          className="w-full text-center text-2xl tracking-widest p-4 border border-slate-200 rounded-xl"
        />
        <div className="grid grid-cols-2 gap-4">
          <button type="button" onClick={onCancel} className="py-3 bg-slate-100 rounded-xl">ยกเลิก</button>
          <button type="submit" className="py-3 bg-slate-800 text-white rounded-xl">เข้าสู่ระบบ</button>
        </div>
      </form>
    </div>
  );
};
