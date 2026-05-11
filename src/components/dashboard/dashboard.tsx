"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { Loader } from "@mantine/core";
import { useState } from "react";

import { SpotifyTimeRange } from "@/types/spotify";

import { useTopArtists } from "@/hooks/use-top-artists";
import { useTopTracks } from "@/hooks/use-top-tracks";

import { TimeRangeTabs } from "./time-range-tabs";
import { TopTracksList } from "./top-tracks-list";
import { TopArtistsList } from "./top-artists-list";

export default function Dashboard() {
  const [timeRange, setTimeRange] =
    useState<SpotifyTimeRange>(
      "medium_term"
    );

  const {
    data: tracks,
    isLoading: tracksLoading,
  } = useTopTracks(timeRange);

  const {
    data: artists,
    isLoading: artistsLoading,
  } = useTopArtists(timeRange);

  const loading =
    tracksLoading || artistsLoading;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader color="violet" size="lg" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen text-white">
      <Sidebar />

      <section className="flex-1 p-8 overflow-hidden">
        <div className="mb-10">
          <p className="text-zinc-400 mb-2">
            Analytics Dashboard
          </p>

          <h1 className="text-5xl font-black tracking-tight">
            Your Music Universe
          </h1>
        </div>

        <TimeRangeTabs
          value={timeRange}
          onChange={setTimeRange}
        />

        <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
          <TopTracksList
            tracks={tracks || []}
          />

          <TopArtistsList
            artists={artists || []}
          />
        </div>
      </section>
    </main>
  );
}