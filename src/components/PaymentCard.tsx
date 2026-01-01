import React from 'react';

export const PaymentCard = ({ details, selectedMethod, onMethodChange }: any) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
    <div className="flex gap-2 mb-6">
      {['qr', 'bank', 'card'].map(method => (
        <button
          key={method}
          onClick={() => onMethodChange(method)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedMethod === method ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          {method === 'qr' ? 'QR Code' : method === 'bank' ? 'Bank' : 'Card'}
        </button>
      ))}
    </div>
    {selectedMethod === 'bank' && (
      <div className="space-y-4">
        <div>
          <p className="text-xs text-slate-500 uppercase">ธนาคาร</p>
          <p className="font-semibold">{details.bankName}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase">ชื่อบัญชี</p>
          <p className="font-semibold">{details.accountName}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase">เลขบัญชี</p>
          <p className="font-semibold">{details.accountNumber}</p>
        </div>
      </div>
    )}
  </div>
);
