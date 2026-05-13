"use client";

import { useState } from "react";

import { Sidebar } from "@/components/layout/sidebar";

import { SpotifyTimeRange } from "@/types/spotify";

import { useTopArtists } from "@/hooks/use-top-artists";

import { TimeRangeTabs } from "@/components/dashboard/time-range-tabs";

import { ArtistGrid } from "./artist-grid";
import { ArtistsGridSkeleton } from "./artists-grid-skeleton";

export default function ArtistsPage() {
  const [timeRange, setTimeRange] =
    useState<SpotifyTimeRange>(
      "medium_term"
    );

  const {
    data: artists,
    isLoading,
  } = useTopArtists(timeRange, 24);

  console.log({artists})

  return (
    <main className="flex h-screen overflow-hidden text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        <div className="mb-10">
          <p className="text-zinc-400 mb-2">
            Explore your listening identity
          </p>

          <h1 className="text-5xl font-black tracking-tight">
            Top Artists
          </h1>
        </div>

        <TimeRangeTabs
          value={timeRange}
          onChange={setTimeRange}
        />

        <div className="mt-8">
          {isLoading ? (
            <ArtistsGridSkeleton />
          ) : (
            <ArtistGrid
              artists={artists || []}
            />
          )}
        </div>
      </section>
    </main>
  );
}