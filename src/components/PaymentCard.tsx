import React, { useState } from 'react';
import { Copy, Check, QrCode, CreditCard, Landmark } from 'lucide-react';
import { BankDetails, PaymentMethod, AppConfig } from '../types';

interface PaymentCardProps {
  details: BankDetails;
  config: AppConfig;
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  onCopy: (text: string) => void;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ details, config, selectedMethod, onMethodChange, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(details.accountNumber.replace(/-/g, ''));
    onCopy("คัดลอกเลขบัญชีเรียบร้อยแล้ว");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/60 overflow-hidden border border-slate-100 transition-all duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        <h2 className="text-2xl font-black mb-1 relative z-10 tracking-tight">{config.paymentTitle}</h2>
        <p className="text-slate-400 text-xs font-medium uppercase tracking-[0.2em] relative z-10">Select Payment Method</p>
      </div>

      {/* Tabs */}
      <div className="flex p-2 gap-1 bg-slate-50/50">
        <button
          onClick={() => onMethodChange('qr')}
          className={`flex-1 py-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all duration-200 ${
            selectedMethod === 'qr' 
              ? 'text-blue-600 bg-white shadow-sm ring-1 ring-slate-200' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <QrCode size={18} strokeWidth={2.5} />
          <span>QR CODE</span>
        </button>
        <button
          onClick={() => onMethodChange('bank')}
          className={`flex-1 py-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all duration-200 ${
            selectedMethod === 'bank' 
              ? 'text-blue-600 bg-white shadow-sm ring-1 ring-slate-200' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Landmark size={18} strokeWidth={2.5} />
          <span>TRANSFER</span>
        </button>
        <button
          onClick={() => onMethodChange('card')}
          className={`flex-1 py-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1.5 transition-all duration-200 ${
            selectedMethod === 'card' 
              ? 'text-blue-600 bg-white shadow-sm ring-1 ring-slate-200' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <CreditCard size={18} strokeWidth={2.5} />
          <span>CARD</span>
        </button>
      </div>

      <div className="p-8 min-h-[340px] flex flex-col justify-center bg-white">
        {/* QR Code Tab Content */}
        {selectedMethod === 'qr' && (
          <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
            <div className="relative bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-100 border border-slate-100 mb-6 max-w-[280px]">
              <div className="flex justify-center mb-6">
                  <div className="bg-[#003d7c] text-white px-4 py-1.5 text-[10px] font-black rounded-lg flex items-center gap-1.5 tracking-wider">
                      PROMPT <span className="bg-[#1cb3db] px-1.5 rounded-md text-white">PAY</span>
                  </div>
              </div>
              
              <div className="flex justify-center mb-6 px-2">
                  <img
                    src={config.qrPlaceholder}
                    alt="Payment QR Code"
                    className="w-44 h-44 object-contain"
                  />
              </div>

              <div className="text-center space-y-2 pt-4 border-t border-dashed border-slate-200">
                  <p className="text-slate-900 font-extrabold text-base leading-tight">
                    {config.promptPayName}
                  </p>
                  <div className="inline-flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                    <p className="text-slate-600 font-mono text-xs font-bold">
                       {config.promptPayID}
                    </p>
                  </div>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-[0.15em]">Scan to pay instantly</p>
          </div>
        )}

        {/* Bank Transfer Tab Content */}
        {selectedMethod === 'bank' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="group flex items-center gap-4 p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-200">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-blue-600 ring-1 ring-slate-100">
                <Landmark size={22} strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Bank</p>
                <p className="font-bold text-slate-900">{details.bankName}</p>
                {details.branch && <p className="text-[10px] text-slate-500 font-medium">{details.branch}</p>}
              </div>
            </div>

            <div className="group flex items-center gap-4 p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-200">
               <div className="bg-white p-3 rounded-2xl shadow-sm text-indigo-600 ring-1 ring-slate-100">
                <div className="w-5.5 h-5.5 flex items-center justify-center font-black text-xs">
                  ID
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Account Name</p>
                <p className="font-bold text-slate-900">{details.accountName}</p>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={handleCopy}
                className="w-full relative group bg-blue-600 hover:bg-blue-700 text-white py-5 px-6 rounded-[1.5rem] flex flex-col items-center justify-center gap-1 transition-all duration-300 active:scale-[0.97] shadow-xl shadow-blue-200"
              >
                <span className="text-[10px] text-blue-100 font-bold uppercase tracking-widest opacity-80">Tap to copy number</span>
                <span className="text-2xl font-mono font-black tracking-widest leading-none mt-1">{details.accountNumber}</span>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 group-hover:text-white transition-colors">
                  {copied ? <Check size={20} className="text-white" strokeWidth={3} /> : <Copy size={20} strokeWidth={2.5} />}
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Credit Card Tab Content */}
        {selectedMethod === 'card' && (
          <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300 py-2">
            <div className="w-full bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-[2rem] p-8 text-white shadow-2xl mb-8 relative overflow-hidden ring-1 ring-white/10">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <CreditCard size={120} strokeWidth={1} />
               </div>
               <div className="flex justify-between items-start mb-10 relative z-10">
                  <div className="text-[10px] uppercase tracking-[0.3em] font-black text-white/40">Gold Access</div>
                  <div className="flex gap-2.5">
                     <div className="w-10 h-6 bg-red-500/90 rounded-md"></div>
                     <div className="w-10 h-6 bg-yellow-500/90 rounded-md"></div>
                  </div>
               </div>
               <div className="text-2xl tracking-[0.25em] font-mono mb-6 text-white/90 relative z-10">•••• •••• •••• ••••</div>
               <div className="flex justify-between items-end relative z-10">
                  <div>
                    <div className="text-[9px] text-white/40 font-black uppercase tracking-widest mb-1">Card Holder</div>
                    <div className="text-xs font-bold tracking-widest text-white/80">YOUR NAME HERE</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 font-black uppercase tracking-widest mb-1">Expires</div>
                    <div className="text-xs font-bold tracking-widest text-white/80">MM/YY</div>
                  </div>
               </div>
            </div>

            <div className="text-center px-4 space-y-2">
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Secure Payments</p>
              <p className="text-[11px] text-slate-400 font-medium">
                Supporting VISA & Mastercard <br/>
                <span className="text-blue-600 font-bold">(Processing fee 2.5%)</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
