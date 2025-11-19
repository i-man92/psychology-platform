import React from "react";

export default function ProfileCard({ profile, onEdit }: any) {
  if (!profile) return null;

  return (
    <div className="bg-white shadow p-4 rounded border mb-4">
      <h3 className="text-xl font-bold mb-2">پروفایل کاربر</h3>

      <p><b>نام:</b> {profile.name || "—"}</p>
      <p><b>سن:</b> {profile.age || "—"}</p>
      <p><b>جنسیت:</b> {profile.gender || "—"}</p>
      <p><b>شماره موبایل:</b> {profile.phone}</p>

      <button
        onClick={onEdit}
        className="mt-3 bg-blue-600 text-white px-3 py-1 rounded"
      >
        ویرایش
      </button>
    </div>
  );
}
