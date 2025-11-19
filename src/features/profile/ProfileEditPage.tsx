import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "./hooks/useProfile";

export default function ProfileEditPage() {
  const { profile, updateProfile } = useProfile();
  const navigate = useNavigate();

  const [form, setForm] = useState(profile || {});

  const handleSave = () => {
    updateProfile(form);
    navigate("/dashboard");
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">ویرایش پروفایل</h2>

      <label className="block mb-2">نام:</label>
      <input
        className="border p-2 w-full mb-3"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <label className="block mb-2">سن:</label>
      <input
        className="border p-2 w-full mb-3"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <label className="block mb-2">جنسیت:</label>
      <select
        className="border p-2 w-full mb-3"
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">انتخاب کنید</option>
        <option value="male">مرد</option>
        <option value="female">زن</option>
        <option value="other">سایر</option>
      </select>

      <button
        onClick={handleSave}
        className="bg-green-600 text-white px-4 py-2 rounded mt-4"
      >
        ذخیره
      </button>
    </div>
  );
}
