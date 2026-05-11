"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { useState } from "react";

import { SpotifyTimeRange } from "@/types/spotify";

import { useTopArtists } from "@/hooks/use-top-artists";
import { useTopTracks } from "@/hooks/use-top-tracks";

import { TimeRangeTabs } from "./time-range-tabs";
import { TopTracksList } from "./top-tracks-list";
import { TopArtistsList } from "./top-artists-list";

import { useAudioAnalytics } from "@/hooks/use-audio-analytics";
import { AudioRadarChart } from "@/components/charts/audio-radar-chart";
import { AudioMetricCard } from "./audio-metric-card";

import { TopTracksSkeleton } from "./top-tracks-skeleton";
import { TopArtistsSkeleton } from "./top-artists-skeleton";
import { AudioSidebarSkeleton } from "./audio-sidebar-skeleton";

import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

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

  const {
    data: analytics,
    isLoading: analyticsLoading,
  } = useAudioAnalytics(timeRange);

  console.log({analytics, analyticsLoading});

  return (
    <main className="flex min-h-screen text-white">
      <Sidebar />

      <section className="flex-1 p-8 overflow-hidden">
        <div className="mb-10">
          <p className="text-zinc-400 mb-2">
            Welcome back, {session?.user?.name?.split(" ")[0]}!
          </p>

          <h1 className="text-5xl font-black tracking-tight">
            Your Music Universe
          </h1>
        </div>

        <TimeRangeTabs
          value={timeRange}
          onChange={setTimeRange}
        />

        <div className="grid grid-cols-1 2xl:grid-cols-[1fr_420px] gap-6">
          <div className="space-y-6">
            {tracksLoading ? (
              <TopTracksSkeleton />
            ) : (
              <TopTracksList tracks={tracks || []} />
            )}

            {artistsLoading ? (
              <TopArtistsSkeleton />
            ) : (
              <TopArtistsList artists={artists || []} />
            )}
          </div>

          <div className="space-y-6">
            {analyticsLoading || !analytics ? (
              <AudioSidebarSkeleton />
            ) : (
              <>
                <AudioRadarChart
                  analytics={analytics}
                />

                <div className="grid grid-cols-2 gap-4">
                  <AudioMetricCard
                    title="Danceability"
                    value={analytics.danceability}
                  />

                  <AudioMetricCard
                    title="Energy"
                    value={analytics.energy}
                  />

                  <AudioMetricCard
                    title="Mood"
                    value={analytics.valence}
                  />

                  <AudioMetricCard
                    title="Acoustic"
                    value={analytics.acousticness}
                  />
                </div>

                <div className="glass rounded-3xl p-6">
                  <p className="text-zinc-400 text-sm mb-2">
                    Average Tempo
                  </p>

                  <h2 className="text-5xl font-black">
                    {Math.round(analytics.tempo)}
                  </h2>

                  <p className="text-zinc-500 mt-2">
                    BPM
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}