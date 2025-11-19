import React, { useState } from "react";
import { UserProfile } from "../types";

export default function EditProfileForm({
  initial,
  onSave,
}: {
  initial?: UserProfile | null;
  onSave: (p: UserProfile) => void;
}) {
  const [form, setForm] = useState<UserProfile>({
    fullName: initial?.fullName || "",
    familyName: initial?.familyName || "",
    birthDate: initial?.birthDate || "",
    gender: initial?.gender || "",
    phone: initial?.phone || "",
    education: initial?.education || "",
    occupation: initial?.occupation || "",
    maritalStatus: initial?.maritalStatus || "",
  });

  const change = (k: keyof UserProfile, v: any) => setForm({ ...form, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <input
          value={form.fullName}
          onChange={(e) => change("fullName", e.target.value)}
          placeholder="نام"
          className="p-2 border rounded w-full"
        />
        <input
          value={form.familyName}
          onChange={(e) => change("familyName", e.target.value)}
          placeholder="نام خانوادگی"
          className="p-2 border rounded w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="date"
          value={form.birthDate || ""}
          onChange={(e) => change("birthDate", e.target.value)}
          className="p-2 border rounded w-full"
        />
        <select
          value={form.gender || ""}
          onChange={(e) => change("gender", e.target.value as any)}
          className="p-2 border rounded w-full"
        >
          <option value="">جنسیت</option>
          <option value="male">مرد</option>
          <option value="female">زن</option>
          <option value="other">دیگر</option>
        </select>
      </div>

      <input
        value={form.phone || ""}
        onChange={(e) => change("phone", e.target.value)}
        placeholder="شماره موبایل (خواندنی/قابل ویرایش)"
        className="p-2 border rounded w-full"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          value={form.education || ""}
          onChange={(e) => change("education", e.target.value)}
          placeholder="تحصیلات"
          className="p-2 border rounded w-full"
        />
        <input
          value={form.occupation || ""}
          onChange={(e) => change("occupation", e.target.value)}
          placeholder="شغل"
          className="p-2 border rounded w-full"
        />
      </div>

      <input
        value={form.maritalStatus || ""}
        onChange={(e) => change("maritalStatus", e.target.value)}
        placeholder="وضعیت تأهل"
        className="p-2 border rounded w-full"
      />

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">ذخیره</button>
      </div>
    </form>
  );
}
