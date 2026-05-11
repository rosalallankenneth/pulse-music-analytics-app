"use client";

import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

import { Sidebar } from "@/components/layout/sidebar";
import { StatCard } from "@/components/dashboard/stat-card";
import { AudioRadarChart } from "@/components/charts/audio-radar-chart";

import { useTopArtists } from "@/hooks/use-top-artists";
import { useTopTracks } from "@/hooks/use-top-tracks";
import { useRecentlyPlayed } from "@/hooks/use-recently-played";

export default function HomePage() {
  const { data: artists, isLoading: artistsLoading } = useTopArtists();
  const { data: tracks, isLoading: tracksLoading } = useTopTracks();
  const { data: recent, isLoading: recentLoading } = useRecentlyPlayed();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      signIn("spotify");
    }
  }, [status]);

  const radarData = [
    { subject: "Energy", value: 0 },
    { subject: "Dance", value: 0 },
    { subject: "Valence", value: 0 },
    { subject: "Tempo", value: 0 },
    { subject: "Speech", value: 0 },
    { subject: "Acoustic", value: 0 },
  ];

  const isLoading = artistsLoading || tracksLoading || recentLoading;

  if (status === "loading") {
    return <div className="p-10 text-white">Loading...</div>;
  }

  return (
    <main className="flex min-h-screen text-white">
      <Sidebar />

      <section className="flex-1 p-8 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-zinc-400 mb-2">
              Welcome back
            </p>

            <h1 className="text-5xl font-black tracking-tight">
              Your Music Universe
            </h1>
          </div>

          <div className="glass rounded-2xl px-5 py-3">
            <p className="text-sm text-zinc-400">
              Listening Stats
            </p>

            <h3 className="text-2xl font-bold">
              {tracks?.length ?? 0} Tracks
            </h3>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Top Artists"
            value={artists?.length?.toString() ?? "0"}
          />

          <StatCard
            title="Top Tracks"
            value={tracks?.length?.toString() ?? "0"}
          />

          <StatCard
            title="Recently Played"
            value={recent?.length?.toString() ?? "0"}
          />

          <StatCard
            title="Data Status"
            value={isLoading ? "Loading" : "Live"}
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Radar Chart */}
          <div className="xl:col-span-2">
            <AudioRadarChart data={radarData} />
          </div>

          {/* Top Artists */}
          <div className="glass rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-6">
              Top Artists
            </h2>

            {artistsLoading ? (
              <p className="text-zinc-400">
                Loading artists...
              </p>
            ) : (
              <div className="space-y-4">
                {artists?.slice(0, 5).map((artist, i) => (
                  <div
                    key={artist.id}
                    className="flex items-center justify-between bg-white/5 rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${artist.images?.[0]?.url})`,
                        }}
                      />

                      <div>
                        <p className="font-semibold">
                          {artist.name}
                        </p>

                        <p className="text-sm text-zinc-400">
                          Popularity {artist.popularity}
                        </p>
                      </div>
                    </div>

                    <p className="text-zinc-500">
                      #{i + 1}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recently Played */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-6">
              Recently Played
            </h2>

            {recentLoading ? (
              <p className="text-zinc-400">
                Loading history...
              </p>
            ) : (
              <div className="space-y-4">
                {recent?.slice(0, 6).map((item) => {
                  const track = item.track;

                  return (
                    <div
                      key={item.played_at}
                      className="flex items-center justify-between bg-white/5 rounded-2xl p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-14 h-14 rounded-xl bg-cover"
                          style={{
                            backgroundImage: `url(${track.album.images?.[0]?.url})`,
                          }}
                        />

                        <div>
                          <p className="font-semibold">
                            {track.name}
                          </p>

                          <p className="text-sm text-zinc-400">
                            {track.artists
                              .map((a) => a.name)
                              .join(", ")}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-zinc-500">
                        {new Date(
                          item.played_at
                        ).toLocaleTimeString()}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Genre placeholder (will improve in next phase) */}
          <div className="glass rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-6">
              Genre Distribution
            </h2>

            <p className="text-zinc-400">
              Genre analytics will be generated in Phase 19 using audio feature clustering.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}