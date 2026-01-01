import React from 'react';
import { Copy, Check } from 'lucide-react';

export const PaymentCard = ({ details, config, selectedMethod, onMethodChange, onCopy }: any) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    onCopy?.('คัดลอกเลขบัญชีแล้ว');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex gap-2 mb-6 bg-slate-50 p-1 rounded-xl">
        {['qr', 'bank', 'card'].map(method => (
          <button
            key={method}
            onClick={() => onMethodChange(method)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              selectedMethod === method 
                ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {method === 'qr' ? 'PromptPay' : method === 'bank' ? 'โอนเงิน' : 'บัตรเครดิต'}
          </button>
        ))}
      </div>

      {selectedMethod === 'qr' && (
        <div className="space-y-4 text-center">
          <div className="bg-white p-4 border border-slate-100 rounded-2xl inline-block mx-auto">
            <img src={config.qrPlaceholder} alt="QR Code" className="w-48 h-48 mx-auto" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-slate-500">พร้อมเพย์</p>
            <p className="font-bold text-lg text-slate-800">{config.promptPayName}</p>
            <p className="text-blue-600 font-mono font-medium">{config.promptPayID}</p>
          </div>
        </div>
      )}

      {selectedMethod === 'bank' && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="p-4 bg-slate-50 rounded-xl space-y-3">
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">ธนาคาร</p>
              <p className="font-bold text-slate-800">{details.bankName}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">ชื่อบัญชี</p>
              <p className="font-bold text-slate-800">{details.accountName}</p>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">เลขที่บัญชี</p>
                <p className="font-mono font-bold text-lg text-slate-800">{details.accountNumber}</p>
              </div>
              <button 
                onClick={() => handleCopy(details.accountNumber)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
              </button>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 text-center">
            * กรุณาแนบสลิปหลังโอนเงินเพื่อความรวดเร็วในการตรวจสอบ
          </p>
        </div>
      )}

      {selectedMethod === 'card' && (
        <div className="py-10 text-center space-y-2">
          <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-slate-600">ระบบชำระผ่านบัตรปิดปรับปรุงชั่วคราว</p>
          <p className="text-xs text-slate-400">กรุณาใช้ช่องทางโอนเงินหรือ PromptPay</p>
        </div>
      )}
    </div>
  );
};
