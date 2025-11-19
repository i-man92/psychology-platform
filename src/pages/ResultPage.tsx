import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import registry from "../assessments/registry";
import { historyService } from "../features/history/historyService";
import { v4 as uuid } from "uuid";

export default function ResultPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state?.score;
  const assessment = registry.get(id!);

  if (!assessment) return <div>Test not found</div>;

  const interpretation = assessment.interpret(score);
  const charts = assessment.getCharts ? assessment.getCharts(score) : null;

  // 🔥 ذخیره نتیجه در تاریخچه — فقط یک بار
  if (!location.state?.saved) {
    historyService.add({
      id: uuid(),
      testId: id!,
      testName: assessment.name,
      date: new Date().toISOString(),
      score,
      interpretation,
    });

    // جلوگیری از ذخیره دوباره در رفرش
    location.state.saved = true;
  }

  return (
    <div className="min-h-screen p-6 flex flex-col items-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow max-w-2xl w-full">

        <h2 className="text-2xl font-bold mb-4">
          {assessment.name} — نتیجه آزمون
        </h2>

        {/* نمایش امتیاز کلی */}
        {typeof score === "number" && (
          <p className="text-lg mb-4">
            امتیاز شما: <b>{score}</b>
          </p>
        )}

        {/* تفسیر */}
        <div className="mb-6">
          <h3 className="text-xl font-bold mb-2">تفسیر نتایج:</h3>

          {typeof interpretation === "string" ? (
            <p>{interpretation}</p>
          ) : (
            <ul className="list-disc pr-6">
              {Object.entries(interpretation).map(([trait, obj]: any) => (
                <li key={trait}>
                  <b>{trait}</b> — امتیاز: {obj.score} — سطح:{" "}
                  <span className="font-semibold">{obj.level}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* نمودار */}
        {charts && charts.component && (
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-3">نمودار شخصیت</h3>
            <charts.component data={charts.data} />
          </div>
        )}

        <button
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          onClick={() => navigate("/dashboard")}
        >
          بازگشت به داشبورد
        </button>
      </div>
    </div>
  );
}
