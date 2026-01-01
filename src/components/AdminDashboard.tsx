import React from 'react';

export const AdminDashboard = ({ payments, onLogout }: any) => (
  <div className="max-w-4xl mx-auto p-6">
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-2xl font-bold">แผงควบคุมระบบ</h2>
      <button onClick={onLogout} className="px-4 py-2 bg-slate-100 rounded-lg">ออกจากระบบ</button>
    </div>
    
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4">วันที่</th>
            <th className="px-6 py-4">บ้านเลขที่</th>
            <th className="px-6 py-4">ยอดเงิน</th>
            <th className="px-6 py-4">สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center text-slate-400">ยังไม่มีข้อมูลการแจ้งชำระ</td>
            </tr>
          ) : (
            payments.map((p: any) => (
              <tr key={p.id} className="border-b border-slate-100">
                <td className="px-6 py-4">{new Date(p.date).toLocaleDateString('th-TH')}</td>
                <td className="px-6 py-4">{p.houseNo}</td>
                <td className="px-6 py-4 font-semibold">{p.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">รอดำเนินการ</span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
