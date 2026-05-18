"use client";

import { useState } from "react";

import { Sidebar } from "@/components/layout/sidebar";

import { SpotifyTimeRange } from "@/types/spotify";

import { useTopTracks } from "@/hooks/use-top-tracks";

import { TimeRangeTabs } from "@/components/dashboard/time-range-tabs";

import { TrackGrid } from "./track-grid";
import { TracksGridSkeleton } from "./tracks-grid-skeleton";

export default function TracksPage() {
  const [timeRange, setTimeRange] =
    useState<SpotifyTimeRange>(
      "medium_term"
    );

  const {
    data: tracks,
    isLoading,
  } = useTopTracks(timeRange, 50);

  return (
    <main className="flex h-screen overflow-hidden text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        <div className="mb-10">
          <p className="text-zinc-400 mb-2">
            Discover the soundtrack of your life
          </p>

          <h1 className="text-5xl font-black tracking-tight">
            Top Tracks
          </h1>
        </div>

        <TimeRangeTabs
          value={timeRange}
          onChange={setTimeRange}
        />

        <div className="mt-8">
          {isLoading ? (
            <TracksGridSkeleton />
          ) : (
            <TrackGrid
              tracks={tracks || []}
            />
          )}
        </div>
      </section>
    </main>
  );
}