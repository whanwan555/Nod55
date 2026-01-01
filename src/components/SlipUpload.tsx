import React from 'react';

export const SlipUpload = ({ onUpload }: any) => (
  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center bg-white">
    <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
      <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
    </div>
    <p className="text-slate-600 font-medium">อัพโหลดสลิปการโอนเงิน</p>
    <p className="text-slate-400 text-sm mt-1">PNG, JPG สูงสุด 10MB</p>
    <input type="file" className="hidden" id="slip-upload" onChange={(e) => onUpload(e.target.files?.[0])} />
    <label htmlFor="slip-upload" className="mt-4 inline-block px-6 py-2 bg-slate-800 text-white rounded-lg cursor-pointer hover:bg-slate-700">
      เลือกไฟล์
    </label>
  </div>
);
