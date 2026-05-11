"use client";

import {
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

interface Props {
  analytics: {
    danceability: number;
    energy: number;
    valence: number;
    acousticness: number;
    speechiness: number;
    instrumentalness: number;
  };
}

export function AudioRadarChart({
  analytics,
}: Props) {
  const data = [
    {
      subject: "Dance",
      value: analytics.danceability * 100,
    },
    {
      subject: "Energy",
      value: analytics.energy * 100,
    },
    {
      subject: "Mood",
      value: analytics.valence * 100,
    },
    {
      subject: "Acoustic",
      value: analytics.acousticness * 100,
    },
    {
      subject: "Speech",
      value: analytics.speechiness * 100,
    },
    {
      subject: "Instrumental",
      value:
        analytics.instrumentalness * 100,
    },
  ];

  return (
    <div className="glass rounded-3xl p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-black">
          Audio DNA
        </h2>

        <p className="text-zinc-400 text-sm">
          Average audio profile from your
          top tracks
        </p>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <RadarChart data={data}>
            <PolarGrid stroke="#333" />

            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: "#999",
                fontSize: 12,
              }}
            />

            <PolarRadiusAxis
              tick={false}
              axisLine={false}
            />

            <Radar
              dataKey="value"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}