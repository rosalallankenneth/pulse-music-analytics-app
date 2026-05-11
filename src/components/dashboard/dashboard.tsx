"use client";

import { useSession } from "next-auth/react";

import { Sidebar } from "@/components/layout/sidebar";
import { useState } from "react";

import { SpotifyTimeRange } from "@/types/spotify";

import { useTopArtists } from "@/hooks/use-top-artists";
import { useTopTracks } from "@/hooks/use-top-tracks";
import { useListeningAnalyticsData } from "@/hooks/use-listening-analytics-data";

import { TimeRangeTabs } from "./time-range-tabs";
import { TopTracksList } from "./top-tracks-list";
import { TopArtistsList } from "./top-artists-list";
import { TopTracksSkeleton } from "./top-tracks-skeleton";
import { TopArtistsSkeleton } from "./top-artists-skeleton";

import { RecentlyPlayedSidebar } from "./recently-played-sidebar";
import { FavoriteGenresCard } from "./favorite-genres-card";
import { ListeningDiversityCard } from "./listening-diversity-card";
import { ExplicitRatioCard } from "./explicit-ratio-card";
import { UserCard } from "./user-card";
import { AudioSidebarSkeleton } from "./audio-sidebar-skeleton";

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
    data: analyticsData,
    isLoading: analyticsLoading,
  } = useListeningAnalyticsData(timeRange);

  const sidebarTracks = analyticsData?.tracks || [];
  const sidebarArtists = analyticsData?.artists || [];
  const sidebarRecent = analyticsData?.recent || [];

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
            {analyticsLoading ? (
              <AudioSidebarSkeleton />
            ) : (
              <>
                <RecentlyPlayedSidebar
                  tracks={sidebarRecent}
                />

                <FavoriteGenresCard
                  artists={sidebarArtists}
                />

                <ListeningDiversityCard
                  artists={sidebarArtists}
                />

                <ExplicitRatioCard
                  tracks={sidebarTracks}
                />

                <UserCard user={session?.user} />
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}