import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PaymentCard } from './components/PaymentCard';
import { SlipUpload } from './components/SlipUpload';
import { PaymentForm } from './components/PaymentForm';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { VILLAGE_BANK_DETAILS, APP_CONFIG } from './constants';
import { ToastMessage, PaymentMethod, AppView, PaymentRecord, AppConfig, BankDetails } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qr');
  
  // App Configuration State
  const [appConfig, setAppConfig] = useState<AppConfig>(APP_CONFIG);
  const [bankDetails, setBankDetails] = useState<BankDetails>(VILLAGE_BANK_DETAILS);
  const [adminPin, setAdminPin] = useState('1234'); // Default PIN
  
  // Payment Records State
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  useEffect(() => {
    fetch('/api/payments')
      .then(res => res.json())
      .then(data => setPayments(data))
      .catch(err => console.error('Error fetching payments:', err));
  }, []);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handleFormSubmit = async (data: any) => {
    const newRecord: PaymentRecord = {
        id: Date.now().toString(),
        date: data.date || new Date().toISOString(),
        houseNo: data.houseNo,
        amount: parseFloat(data.amount),
        method: data.method,
        status: 'pending',
        bank: data.bank
    };

    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRecord)
      });
      if (res.ok) {
        setPayments([newRecord, ...payments]);
        addToast("บันทึกข้อมูลเรียบร้อยแล้ว", 'success');
      } else {
        addToast("เกิดข้อผิดพลาดในการบันทึกข้อมูล", 'error');
      }
    } catch (err) {
      addToast("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้", 'error');
    }
  };
  
  const handleUpdateSettings = (newConfig: AppConfig, newBankDetails: BankDetails) => {
    setAppConfig(newConfig);
    setBankDetails(newBankDetails);
  };

  // View Routing
  if (currentView === 'admin-login') {
      return (
          <div className="min-h-screen bg-slate-50">
              <Header villageName={appConfig.villageName} />
              <AdminLogin 
                correctPin={adminPin}
                onLogin={() => setCurrentView('admin-dashboard')} 
                onCancel={() => setCurrentView('home')} 
              />
          </div>
      );
  }

  if (currentView === 'admin-dashboard') {
      return (
          <div className="min-h-screen bg-slate-50">
              <Header villageName={appConfig.villageName} />
              <AdminDashboard 
                payments={payments}
                currentConfig={appConfig}
                currentBankDetails={bankDetails}
                currentPin={adminPin}
                onUpdateSettings={handleUpdateSettings}
                onUpdatePin={setAdminPin}
                onLogout={() => setCurrentView('home')}
              />
          </div>
      );
  }

  // Home View (User Payment)
  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      <Header 
        villageName={appConfig.villageName} 
        contactPhone={appConfig.contactPhone}
        onAdminClick={() => setCurrentView('admin-login')}
      />
      
      <main className="max-w-md mx-auto px-4 pt-8 space-y-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">แจ้งชำระเงิน</h2>
          <p className="text-slate-500 text-sm mt-2">
            {paymentMethod === 'card' 
              ? 'กรอกข้อมูลบัตรเครดิตเพื่อชำระเงิน' 
              : 'กรุณาตรวจสอบความถูกต้องก่อนโอนเงิน'}
          </p>
        </div>

        <div className="transition-all duration-300 transform">
          <PaymentCard 
            details={bankDetails} 
            config={appConfig}
            selectedMethod={paymentMethod}
            onMethodChange={setPaymentMethod}
            onCopy={(msg) => addToast(msg)}
          />
        </div>

        <div className="space-y-6">
          {(paymentMethod === 'bank' || paymentMethod === 'card') && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <PaymentForm method={paymentMethod} onSubmit={handleFormSubmit} />
            </div>
          )}

          {(paymentMethod === 'qr' || paymentMethod === 'bank') && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <SlipUpload onUpload={(file) => console.log('File uploaded:', file)} />
            </div>
          )}
        </div>

        <div className="text-center mt-12 py-8 border-t border-slate-200">
            <p className="text-sm text-slate-500 font-medium">
                หากมีข้อสงสัย กรุณาติดต่อสำนักงานนิติบุคคล
            </p>
            <p className="text-blue-600 font-bold mt-1 text-lg tracking-wide">
                โทร {appConfig.contactPhone || '02-XXX-XXXX'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
                (เวลาทำการ 09:00 - 18:00 น.)
            </p>
        </div>
      </main>

      {/* Toast Notification */}
      <div className="fixed bottom-6 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none z-50 px-4">
        {toasts.map(toast => (
          <div 
            key={toast.id}
            className={`
              pointer-events-auto px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in-up
              ${toast.type === 'success' ? 'bg-slate-800 text-white' : 'bg-red-500 text-white'}
            `}
          >
            {toast.type === 'success' && (
              <div className="bg-green-500 rounded-full p-0.5">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;