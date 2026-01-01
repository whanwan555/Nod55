import React from 'react';
import { LogOut, Home, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';

export const AdminDashboard = ({ payments, onLogout }: any) => {
  const stats = {
    total: payments.reduce((acc: number, p: any) => acc + p.amount, 0),
    pending: payments.filter((p: any) => p.status === 'pending').length,
    approved: payments.filter((p: any) => p.status === 'approved').length,
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-slate-800 p-2 rounded-lg">
            <Home className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">แผงควบคุมระบบ</h2>
            <p className="text-xs text-slate-500">จัดการข้อมูลการแจ้งชำระเงิน</p>
          </div>
        </div>
        <button 
          onClick={onLogout} 
          className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors font-medium"
        >
          <LogOut className="w-4 h-4" />
          ออกจากระบบ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">ยอดรวมทั้งหมด</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">฿{stats.total.toLocaleString()}</p>
            </div>
            <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">รอดำเนินการ</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.pending} รายการ</p>
            </div>
            <div className="bg-yellow-50 p-2 rounded-lg text-yellow-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">อนุมัติแล้ว</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.approved} รายการ</p>
            </div>
            <div className="bg-green-50 p-2 rounded-lg text-green-600">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">รายการแจ้งชำระล่าสุด</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <th className="px-6 py-4 font-semibold">วันที่</th>
                <th className="px-6 py-4 font-semibold">บ้านเลขที่</th>
                <th className="px-6 py-4 font-semibold">ยอดเงิน</th>
                <th className="px-6 py-4 font-semibold">ช่องทาง</th>
                <th className="px-6 py-4 font-semibold">สถานะ</th>
                <th className="px-6 py-4 font-semibold text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Clock className="w-8 h-8 opacity-20" />
                      <p className="text-sm">ยังไม่มีข้อมูลการแจ้งชำระในขณะนี้</p>
                    </div>
                  </td>
                </tr>
              ) : (
                payments.map((p: any) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(p.date).toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: '2-digit' })}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">{p.houseNo}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">฿{p.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 uppercase">{p.method}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        p.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        p.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {p.status === 'pending' ? 'รอดำเนินการ' : p.status === 'approved' ? 'อนุมัติแล้ว' : 'ปฏิเสธ'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button title="อนุมัติ" className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button title="ปฏิเสธ" className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
