import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { historyService } from "../features/history/historyService";
import registry from "../assessments/registry";

export default function HistoryPage() {
  const navigate = useNavigate();
  const groups = historyService.groupByTest();

  const groupedTests = Object.entries(groups);

  if (groupedTests.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">تاریخچه آزمون‌ها</h1>
        <p>هیچ نتیجه‌ای ثبت نشده است.</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-4 bg-gray-700 text-white px-4 py-2 rounded"
        >
          بازگشت به داشبورد
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🕒 تاریخچه آزمون‌ها</h1>

      {groupedTests.map(([testId, items]: any) => {
        const testInfo = registry.get(testId);
        const sorted = items.sort(
          (a: any, b: any) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        return (
          <div key={testId} className="mb-6 p-4 bg-white rounded shadow">
            <h2 className="text-xl font-semibold mb-2">
              {testInfo?.name || testId}
            </h2>

            <p className="text-gray-600 text-sm mb-3">
              تعداد attempts: {sorted.length}
            </p>

            {sorted.map((item: any) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-2"
              >
                <Link
                  to={`/history/${item.id}`}
                  className="text-blue-600 hover:underline"
                >
                  مشاهده نتیجه — {new Date(item.date).toLocaleString("fa-IR")}
                </Link>

                <button
                  onClick={() => {
                    historyService.remove(item.id);
                    window.location.reload();
                  }}
                  className="text-red-600 text-sm"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        );
      })}

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-6 bg-gray-700 text-white px-4 py-2 rounded"
      >
        بازگشت به داشبورد
      </button>
    </div>
  );
}
