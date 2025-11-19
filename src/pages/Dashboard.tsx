import React from "react";
import { Link } from "react-router-dom";
import { testsList } from "../data/tests";
import ProfileCard from "../features/profile/components/ProfileCard";
import { useProfile } from "../features/profile/hooks/useProfile";
import { historyService } from "../features/history/historyService";

export default function Dashboard() {
  const { profile } = useProfile();
  const history = historyService.list(); // گرفتن تاریخچه کامل

  const totalTests = history.length;
  const lastTest = history[history.length - 1];

  return (
    <div className="p-6">

      {/* پروفایل */}
      <div className="mb-6">
        <ProfileCard profile={profile} />
      </div>

      {/* آمار کلی */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow p-4 rounded text-center">
          <p className="text-gray-600 text-sm">تعداد آزمون‌های انجام‌شده</p>
          <p className="text-2xl font-bold">{totalTests}</p>
        </div>

        <div className="bg-white shadow p-4 rounded text-center">
          <p className="text-gray-600 text-sm">آخرین آزمون</p>
          {lastTest ? (
            <p className="text-lg font-semibold">{lastTest.testName}</p>
          ) : (
            <p className="text-gray-400">--</p>
          )}
        </div>

        <div className="bg-white shadow p-4 rounded text-center">
          <Link
            to="/history"
            className="text-blue-600 font-semibold hover:underline"
          >
            مشاهده تاریخچه
          </Link>
        </div>
      </div>

      {/* لیست آزمون‌ها */}
      <h1 className="text-2xl font-bold mb-4">آزمون‌ها</h1>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {testsList.map((t) => (
          <Link
            key={t.id}
            to={`/test/${t.id}`}
            className="p-4 bg-white rounded shadow hover:shadow-md transition"
          >
            <h3 className="font-semibold">{t.name}</h3>
            <p className="text-sm text-gray-500">{t.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
