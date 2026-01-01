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
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white text-center">
        <h2 className="text-xl font-bold mb-1">{config.paymentTitle}</h2>
        <p className="text-blue-100 text-sm opacity-90">เลือกช่องทางการชำระเงิน</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => onMethodChange('qr')}
          className={`flex-1 py-4 text-sm font-semibold flex flex-col items-center gap-1 transition-colors ${
            selectedMethod === 'qr' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <QrCode size={20} />
          <span>QR Code</span>
        </button>
        <button
          onClick={() => onMethodChange('bank')}
          className={`flex-1 py-4 text-sm font-semibold flex flex-col items-center gap-1 transition-colors ${
            selectedMethod === 'bank' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Landmark size={20} />
          <span>โอนเงิน</span>
        </button>
        <button
          onClick={() => onMethodChange('card')}
          className={`flex-1 py-4 text-sm font-semibold flex flex-col items-center gap-1 transition-colors ${
            selectedMethod === 'card' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <CreditCard size={20} />
          <span>บัตรเครดิต</span>
        </button>
      </div>

      <div className="p-6 min-h-[300px] flex flex-col justify-center">
        {/* QR Code Tab Content */}
        {selectedMethod === 'qr' && (
          <div className="flex flex-col items-center animate-[fadeIn_0.3s_ease-in-out]">
            <div className="relative bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-4 max-w-[280px]">
              <div className="flex justify-center mb-4">
                  <div className="bg-[#003d7c] text-white px-3 py-1 text-xs font-bold rounded-sm flex items-center gap-1">
                      Prompt<span className="bg-[#1cb3db] text-white px-1 ml-0.5 rounded-sm">Pay</span>
                  </div>
              </div>
              
              <div className="flex justify-center mb-4">
                  <img
                    src={config.qrPlaceholder}
                    alt="Payment QR Code"
                    className="w-48 h-48 object-cover mix-blend-multiply"
                  />
              </div>

              <div className="text-center space-y-1 pt-2 border-t border-dashed border-slate-300">
                  <p className="text-[#1cb3db] font-bold text-sm">สแกน QR เพื่อโอนเข้าบัญชี</p>
                  <p className="text-slate-700 text-sm font-semibold px-2 leading-tight min-h-[40px] flex items-center justify-center">
                    {config.promptPayName}
                  </p>
                  <p className="text-slate-500 text-xs hidden">{config.villageName}</p>
                  <p className="text-slate-800 font-mono text-sm mt-1">
                     บัญชี: {config.promptPayID}
                  </p>
                  <p className="text-slate-400 text-[10px] mt-2">
                     เลขที่อ้างอิง: {config.refNoExample}
                  </p>
              </div>
            </div>
          </div>
        )}

        {/* Bank Transfer Tab Content */}
        {selectedMethod === 'bank' && (
          <div className="space-y-4 animate-[fadeIn_0.3s_ease-in-out]">
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="bg-white p-2 rounded-full shadow-sm text-green-600">
                <Landmark size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wide">ธนาคารปลายทาง</p>
                <p className="font-semibold text-slate-800">{details.bankName}</p>
                {details.branch && <p className="text-xs text-slate-500 mt-0.5">{details.branch}</p>}
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
               <div className="bg-white p-2 rounded-full shadow-sm text-blue-600">
                <div className="w-5 h-5 flex items-center justify-center font-bold text-xs border border-blue-600 rounded-full">
                  A
                </div>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 mb-1 uppercase tracking-wide">ชื่อบัญชี</p>
                <p className="font-semibold text-slate-800">{details.accountName}</p>
              </div>
            </div>

            <div className="mt-2 pt-2">
              <p className="text-center text-sm text-slate-500 mb-3">แตะเพื่อคัดลอกเลขบัญชี</p>
              <button
                onClick={handleCopy}
                className="w-full relative group bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all active:scale-[0.98] shadow-lg shadow-slate-900/10"
              >
                <span className="text-2xl font-mono font-bold tracking-wider">{details.accountNumber}</span>
                <div className="absolute right-4 text-slate-400 group-hover:text-white transition-colors">
                  {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Credit Card Tab Content */}
        {selectedMethod === 'card' && (
          <div className="flex flex-col items-center animate-[fadeIn_0.3s_ease-in-out] py-2">
            <div className="w-full bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl p-6 text-white shadow-lg mb-6 relative overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <CreditCard size={100} />
               </div>
               <div className="flex justify-between items-start mb-8">
                  <div className="text-xs uppercase tracking-widest opacity-70">Credit Card</div>
                  <div className="flex gap-2">
                     <div className="w-8 h-5 bg-red-500/80 rounded-sm"></div>
                     <div className="w-8 h-5 bg-yellow-500/80 rounded-sm"></div>
                  </div>
               </div>
               <div className="text-xl tracking-widest font-mono mb-4 text-shadow-sm">•••• •••• •••• ••••</div>
               <div className="flex justify-between items-end">
                  <div className="text-xs opacity-70">CARD HOLDER</div>
                  <div className="text-xs opacity-70">MM/YY</div>
               </div>
            </div>

            <p className="text-sm text-slate-500 text-center px-4">
              รองรับบัตรเครดิต/เดบิต VISA, Mastercard <br/>
              <span className="text-xs text-slate-400">(มีค่าธรรมเนียม 2.5%)</span>
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
