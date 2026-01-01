import React, { useState } from 'react';
import { Calendar, Hash, DollarSign, ArrowRight, Home, Building2 } from 'lucide-react';
import { THAI_BANKS } from '../constants';

interface PaymentFormProps {
  method: 'bank' | 'card';
  onSubmit: (data: any) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ method, onSubmit }) => {
  const [houseNo, setHouseNo] = useState('');
  const [amount, setAmount] = useState('');
  const [refNo, setRefNo] = useState('');
  const [date, setDate] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ houseNo, amount, refNo, date, method, bank: selectedBank });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-fade-in-up">
      <h3 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">
        {method === 'bank' ? 'ระบุรายละเอียดการโอนเงิน' : 'ระบุยอดชำระเงิน'}
      </h3>

      <div className="space-y-4">
        {/* House Number Field */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            บ้านเลขที่ / แปลงที่
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Home size={18} />
            </div>
            <input
              type="text"
              required
              value={houseNo}
              onChange={(e) => setHouseNo(e.target.value)}
              placeholder="เช่น 99/123"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Bank Selection (Only for Bank Transfer) */}
        {method === 'bank' && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              โอนจากธนาคาร
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Building2 size={18} />
              </div>
              <select
                required
                value={selectedBank}
                onChange={(e) => setSelectedBank(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all appearance-none bg-white"
              >
                <option value="" disabled>เลือกธนาคารต้นทาง</option>
                {THAI_BANKS.map((bank) => (
                  <option key={bank.code} value={bank.code}>
                    {bank.name} ({bank.code})
                  </option>
                ))}
                <option value="OTHER">ธนาคารอื่น / Other</option>
              </select>
            </div>
          </div>
        )}

        {/* Amount Field */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            จำนวนเงิน (บาท)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <DollarSign size={18} />
            </div>
            <input
              type="number"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Reference Number Field */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {method === 'bank' ? 'เลขที่อ้างอิง (Ref No.)' : 'หมายเลขคำสั่งซื้อ / อ้างอิง'}
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Hash size={18} />
            </div>
            <input
              type="text"
              required
              value={refNo}
              onChange={(e) => setRefNo(e.target.value)}
              placeholder={method === 'bank' ? "เช่น 230910XXXXXX" : "REF-XXXX"}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Date Field */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            วัน-เวลา ที่ทำรายการ
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Calendar size={18} />
            </div>
            <input
              type="datetime-local"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-600"
            />
          </div>
        </div>
      </div>

      {method === 'card' && (
        <div className="mt-6">
             <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-blue-600/20"
          >
            <span>ดำเนินการชำระเงิน</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </form>
  );
};
