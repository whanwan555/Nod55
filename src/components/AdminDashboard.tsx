import React, { useState, useRef } from 'react';
import { PaymentRecord, BankOption, AppConfig, BankDetails } from '../types';
import { THAI_BANKS } from '../constants';
import { CheckCircle, XCircle, Clock, Eye, LogOut, Settings, List, Save, ShieldCheck, Key, Upload } from 'lucide-react';

interface AdminDashboardProps {
  payments: PaymentRecord[];
  currentConfig: AppConfig;
  currentBankDetails: BankDetails;
  currentPin: string;
  onUpdateSettings: (config: AppConfig, bankDetails: BankDetails) => void;
  onUpdatePin: (newPin: string) => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  payments, 
  currentConfig, 
  currentBankDetails,
  currentPin, 
  onUpdateSettings,
  onUpdatePin,
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'transactions' | 'settings'>('transactions');
  
  // Settings State
  const [configForm, setConfigForm] = useState<AppConfig>(currentConfig);
  const [bankForm, setBankForm] = useState<BankDetails>(currentBankDetails);
  
  // Password Change State
  const [pinForm, setPinForm] = useState({ old: '', new: '', confirm: '' });

  // File Input Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getBankColor = (bankCode?: string) => {
    const bank = THAI_BANKS.find(b => b.code === bankCode);
    return bank ? bank.color : '#64748b';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-xs font-bold"><CheckCircle size={12} /> อนุมัติแล้ว</span>;
      case 'rejected':
        return <span className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded-full text-xs font-bold"><XCircle size={12} /> ปฏิเสธ</span>;
      default:
        return <span className="flex items-center gap-1 text-orange-600 bg-orange-50 px-2 py-1 rounded-full text-xs font-bold"><Clock size={12} /> รอตรวจสอบ</span>;
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
      e.preventDefault();
      onUpdateSettings(configForm, bankForm);
      alert('บันทึกการตั้งค่าระบบเรียบร้อยแล้ว');
  };

  const handleChangePin = (e: React.FormEvent) => {
      e.preventDefault();
      if (pinForm.old !== currentPin) {
          alert('รหัสผ่านเดิมไม่ถูกต้อง');
          return;
      }
      if (pinForm.new.length !== 4 || isNaN(Number(pinForm.new))) {
          alert('รหัสผ่านใหม่ต้องเป็นตัวเลข 4 หลัก');
          return;
      }
      if (pinForm.new !== pinForm.confirm) {
          alert('รหัสผ่านใหม่ไม่ตรงกัน');
          return;
      }
      
      onUpdatePin(pinForm.new);
      setPinForm({ old: '', new: '', confirm: '' });
      alert('เปลี่ยนรหัสผ่านเรียบร้อยแล้ว');
  };

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setConfigForm(prev => ({ ...prev, qrPlaceholder: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6 pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">แผงควบคุมผู้ดูแล</h2>
           <p className="text-slate-500 text-sm">จัดการข้อมูลและการตั้งค่า</p>
        </div>
        <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-slate-500 hover:text-red-600 transition-colors bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm"
        >
            <LogOut size={16} />
            <span className="text-sm">ออกจากระบบ</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-white p-1 rounded-xl border border-slate-200">
        <button 
          onClick={() => setActiveTab('transactions')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'transactions' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <List size={18} />
          รายการแจ้งชำระ
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'settings' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <Settings size={18} />
          ตั้งค่าระบบ
        </button>
      </div>

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="space-y-4 animate-fade-in-up">
          {payments.map((record) => (
            <div key={record.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-start md:items-center">
              {/* Date Box */}
              <div className="bg-slate-50 rounded-lg p-2 text-center min-w-[70px] border border-slate-100">
                <div className="text-xs text-slate-500 uppercase">{new Date(record.date).toLocaleDateString('th-TH', { month: 'short' })}</div>
                <div className="text-xl font-bold text-slate-800">{new Date(record.date).getDate()}</div>
              </div>

              {/* Info */}
              <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-lg text-slate-800">฿{record.amount.toLocaleString()}</span>
                      {getStatusBadge(record.status)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="font-semibold bg-slate-100 px-2 rounded">บ้านเลขที่ {record.houseNo}</span>
                      <span>•</span>
                      <span>{record.method === 'bank' ? 'โอนเงิน' : record.method === 'qr' ? 'QR Code' : 'บัตรเครดิต'}</span>
                  </div>
                  {record.bank && (
                      <div className="mt-1 text-xs flex items-center gap-1 text-slate-500">
                          จาก: <span style={{ color: getBankColor(record.bank) }} className="font-bold">{record.bank}</span>
                      </div>
                  )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-1 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                      <Eye size={16} />
                      <span>ดูสลิป</span>
                  </button>
              </div>
            </div>
          ))}
          
          {payments.length === 0 && (
              <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-dashed border-slate-300">
                  <p>ยังไม่มีรายการแจ้งชำระเงิน</p>
              </div>
          )}
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6 animate-fade-in-up">
        <form onSubmit={handleSaveSettings} className="space-y-6">
          {/* Bank Details Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Settings size={18} className="text-blue-600" />
              ข้อมูลบัญชีรับโอน (Bank Transfer)
            </h3>
            <div className="space-y-4">
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">ชื่อธนาคาร</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={bankForm.bankName} onChange={e => setBankForm({...bankForm, bankName: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">ชื่อบัญชี</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={bankForm.accountName} onChange={e => setBankForm({...bankForm, accountName: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">เลขที่บัญชี</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={bankForm.accountNumber} onChange={e => setBankForm({...bankForm, accountNumber: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">สาขา</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={bankForm.branch} onChange={e => setBankForm({...bankForm, branch: e.target.value})} />
               </div>
            </div>
          </div>

          {/* PromptPay / QR Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <Settings size={18} className="text-blue-600" />
              ข้อมูลพร้อมเพย์ (QR Code)
            </h3>
             <div className="space-y-4">
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">PromptPay Name (ชื่อที่แสดงใน QR)</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={configForm.promptPayName} onChange={e => setConfigForm({...configForm, promptPayName: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">PromptPay ID</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={configForm.promptPayID} onChange={e => setConfigForm({...configForm, promptPayID: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">เบอร์โทรศัพท์ติดต่อ</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={configForm.contactPhone || ''} onChange={e => setConfigForm({...configForm, contactPhone: e.target.value})} placeholder="เช่น 02-xxx-xxxx" />
               </div>
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">ตัวอย่างเลขที่อ้างอิง (Ref No. Example)</label>
                  <input type="text" className="w-full border rounded-lg p-2" value={configForm.refNoExample} onChange={e => setConfigForm({...configForm, refNoExample: e.target.value})} />
                  <p className="text-[10px] text-slate-400 mt-1">แสดงใต้ QR Code เพื่อเป็นตัวอย่างให้ลูกบ้าน (เช่น 004999228110382)</p>
               </div>
               
               {/* Updated QR Image Upload Section */}
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-2">รูปภาพ QR Code</label>
                  <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50">
                      {configForm.qrPlaceholder ? (
                        <div className="relative group">
                            <div className="w-24 h-24 rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm">
                                <img src={configForm.qrPlaceholder} alt="QR Preview" className="w-full h-full object-contain" />
                            </div>
                        </div>
                      ) : (
                        <div className="w-24 h-24 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center bg-slate-100">
                             <Settings size={24} className="text-slate-400" />
                        </div>
                      )}
                      
                      <div className="flex-1">
                        <input 
                            type="file" 
                            ref={fileInputRef}
                            onChange={handleQrUpload}
                            accept="image/*"
                            className="hidden"
                        />
                        <button 
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 hover:border-blue-300 transition-all flex items-center gap-2 shadow-sm"
                        >
                            <Upload size={16} />
                            เลือกรูปภาพใหม่
                        </button>
                        <p className="text-[10px] text-slate-400 mt-2">
                            อัพโหลดไฟล์รูปภาพ QR Code (JPG, PNG)<br/>
                            ขนาดแนะนำ 300x300 พิกเซล
                        </p>
                      </div>
                  </div>
               </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-95">
             <Save size={20} />
             บันทึกการตั้งค่าข้อมูล
          </button>
        </form>

        {/* Change Password Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-orange-400">
            <h3 className="font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <ShieldCheck size={18} className="text-orange-500" />
              เปลี่ยนรหัสผ่าน (PIN)
            </h3>
            <form onSubmit={handleChangePin} className="space-y-4">
               <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">รหัสผ่านเดิม</label>
                  <div className="relative">
                     <Key size={14} className="absolute top-3 left-3 text-slate-400" />
                     <input type="password" maxLength={4} className="w-full border rounded-lg p-2 pl-9" value={pinForm.old} onChange={e => setPinForm({...pinForm, old: e.target.value})} placeholder="••••" />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">รหัสผ่านใหม่ (4 หลัก)</label>
                      <input type="password" maxLength={4} className="w-full border rounded-lg p-2" value={pinForm.new} onChange={e => setPinForm({...pinForm, new: e.target.value})} placeholder="••••" />
                   </div>
                   <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">ยืนยันรหัสผ่านใหม่</label>
                      <input type="password" maxLength={4} className="w-full border rounded-lg p-2" value={pinForm.confirm} onChange={e => setPinForm({...pinForm, confirm: e.target.value})} placeholder="••••" />
                   </div>
               </div>
               <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95">
                 บันทึกรหัสผ่านใหม่
               </button>
            </form>
        </div>
        </div>
      )}
    </div>
  );
};