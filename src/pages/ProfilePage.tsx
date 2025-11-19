import React from "react";
import { useProfile } from "../features/profile/hooks/useProfile";
import ProfileCard from "../features/profile/components/ProfileCard";
import EditProfileForm from "../features/profile/components/EditProfileForm";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const { profile, save } = useProfile();
  const nav = useNavigate();

  const onSave = (p: any) => {
    save(p);
    // بعد از ذخیره شاید بخواهی به داشبورد برگردی
    // nav("/dashboard");
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100 flex justify-center">
      <div className="max-w-3xl w-full">
        <div className="mb-6">
          <ProfileCard profile={profile} />
        </div>

        <div className="bg-white rounded shadow p-6">
          <h2 className="text-xl font-bold mb-4">ویرایش پروفایل</h2>
          <EditProfileForm initial={profile} onSave={onSave} />
        </div>
      </div>
    </div>
  );
}
