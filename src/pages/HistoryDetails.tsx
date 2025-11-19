import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { historyService } from "../features/history/historyService";
import registry from "../assessments/registry";

export default function HistoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = historyService.getById(id!);

  if (!item) return <p>موردی یافت نشد.</p>;

  const test = registry.get(item.testId);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">جزئیات نتیجه آزمون</h1>

      <p>
        <b>عنوان آزمون:</b> {test?.name}
      </p>

      <p>
        <b>تاریخ:</b> {new Date(item.date).toLocaleString("fa-IR")}
      </p>

      <p>
        <b>امتیاز:</b> {item.score}
      </p>

      <div className="mt-3">
        <b>تفسیر:</b>
      </div>

      {typeof item.interpretation === "string" ? (
        <p>{item.interpretation}</p>
      ) : (
        <ul className="list-disc pr-6">
          {Object.entries(item.interpretation).map(([trait, obj]: any) => (
            <li key={trait}>
              <b>{trait}:</b> امتیاز {obj.score} — سطح {obj.level}
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={() => navigate(-1)}
        className="mt-6 bg-gray-700 text-white px-4 py-2 rounded"
      >
        بازگشت
      </button>
    </div>
  );
}
