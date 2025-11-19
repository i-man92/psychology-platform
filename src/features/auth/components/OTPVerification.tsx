import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();

  const phone = location.state?.phone || "";

  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (otp.length !== 4) return alert("کد صحیح نیست");

    // 🔥 ذخیره شماره موبایل به عنوان userId
    localStorage.setItem("userId", phone);

    navigate("/dashboard");
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4">تأیید کد</h2>

      <p className="text-gray-600 mb-4">
        کد ارسال‌شده به شماره <b>{phone}</b> را وارد کنید.
      </p>

      <input
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        maxLength={4}
        className="border p-2 w-full mb-4 rounded"
        placeholder="----"
      />

      <button
        onClick={handleVerify}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
      >
        تأیید
      </button>
    </div>
  );
}
