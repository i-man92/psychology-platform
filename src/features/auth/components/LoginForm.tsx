import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [phone, setPhone] = useState('');
  const a = useAuth();
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phone.replace(/\s+/g, '');
    a.sendOtp(clean);
    nav('/auth/verify', { state: { phone: clean } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <form onSubmit={submit} className="max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-3">ورود با شماره موبایل</h2>
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="+989..." className="w-full p-2 border rounded mb-3" />
        <button className="w-full p-2 bg-blue-600 text-white rounded">دریافت کد</button>
        <p className="text-xs text-gray-500 mt-2">کد در کنسول مرورگر نمایش داده می‌شود (شبیه‌سازی)</p>
      </form>
    </div>
  );
}
