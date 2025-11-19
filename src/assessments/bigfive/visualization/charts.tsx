import React from "react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from "recharts";

export function BigFiveChart({ data }: { data: any }) {
  const chartData = [
    { trait: "O", score: data.O },
    { trait: "C", score: data.C },
    { trait: "E", score: data.E },
    { trait: "A", score: data.A },
    { trait: "N", score: data.N }
  ];

  return (
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer>
        <RadarChart data={chartData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="trait" />
          <PolarRadiusAxis angle={30} domain={[0, 20]} />
          <Radar
            name="شخصیت"
            dataKey="score"
            fill="#3b82f6"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
