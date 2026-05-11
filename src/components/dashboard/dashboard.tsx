"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { StatCard } from "./stat-card";
import { AudioRadarChart } from "@/components/charts/audio-radar-chart";

const radarData = [
  { subject: "Energy", value: 92 },
  { subject: "Dance", value: 88 },
  { subject: "Valence", value: 74 },
  { subject: "Tempo", value: 81 },
  { subject: "Speech", value: 41 },
  { subject: "Acoustic", value: 22 },
];

export default function Dashboard() {
  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 p-8">
        <h1 className="text-5xl font-black mb-10">
          Your Music Universe
        </h1>

        <div className="grid grid-cols-4 gap-6 mb-10">
          <StatCard title="Top Artists" value="148" />
          <StatCard title="Tracks" value="2,493" />
          <StatCard title="Genres" value="42" />
          <StatCard title="Energy" value="87%" />
        </div>

        <AudioRadarChart data={radarData} />
      </section>
    </main>
  );
}