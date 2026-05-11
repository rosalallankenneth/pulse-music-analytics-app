"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

interface Props {
  data: {
    subject: string;
    value: number;
  }[];
}

export function AudioRadarChart({
  data,
}: Props) {
  return (
    <div className="glass rounded-3xl p-6 h-[400px]">
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />

          <Radar
            dataKey="value"
            fill="#8b5cf6"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}