import React, { useState } from 'react';

export const PaymentForm = ({ method, onSubmit }: any) => {
  const [formData, setFormData] = useState({ houseNo: '', amount: '', date: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, method });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200">
      <div>
        <label className="block text-sm font-medium text-slate-700">เลขที่บ้าน</label>
        <input 
          type="text" 
          value={formData.houseNo}
          onChange={e => setFormData({...formData, houseNo: e.target.value})}
          className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg" 
          required 
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">จำนวนเงิน</label>
        <input 
          type="number" 
          value={formData.amount}
          onChange={e => setFormData({...formData, amount: e.target.value})}
          className="mt-1 block w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg" 
          required 
        />
      </div>
      <button type="submit" className="w-full bg-slate-800 text-white py-3 rounded-xl font-semibold hover:bg-slate-700">
        แจ้งชำระเงิน
      </button>
    </form>
  );
};
