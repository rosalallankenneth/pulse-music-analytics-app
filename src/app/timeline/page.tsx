"use client";

import { useMemo, useState } from "react";

import { Sidebar } from "@/components/layout/sidebar";
import Image from "next/image";
import { useRecentlyPlayed } from "@/hooks/use-recently-played";

/* ---------------- shared utils ---------------- */

function formatPlayedAt(dateString: string) {
  const date = new Date(dateString);

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDay(dateString: string) {
  const date = new Date(dateString);

  return date.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function getSessionLabel(hour: number) {
  if (hour < 6) return "Late Night Session";
  if (hour < 12) return "Morning Session";
  if (hour < 18) return "Afternoon Session";

  return "Night Session";
}

function minutesBetween(a: string, b: string) {
  return (
    Math.abs(
      new Date(a).getTime() -
        new Date(b).getTime()
    ) /
    1000 /
    60
  );
}

export default function TimelinePage() {
  const { data: tracks, isLoading } = useRecentlyPlayed(50);

  if (tracks && tracks.length < 50) {
    console.warn("Expected 50 tracks, got:", tracks.length);
  }

  const [view, setView] = useState<
    "timeline" | "sessions" | "heatmap"
  >("timeline");

  /* ---------------- Timeline 1 ---------------- */

  const groupedByDay = useMemo(() => {
    if (!tracks) return [];

    const groups: Record<string, SpotifyApi.PlayHistoryObject[]> = {};

    tracks.forEach((item) => {
      const key = formatDay(item.played_at);

      if (!groups[key]) {
        groups[key] = [];
      }

      groups[key].push(item);
    });

    return Object.entries(groups);
  }, [tracks]);

  /* ---------------- Sessions 2 ---------------- */

  const groupedTracks = useMemo(() => {
    if (!tracks) return [];

    const sessions: SpotifyApi.PlayHistoryObject[][] = [];

    let currentSession: SpotifyApi.PlayHistoryObject[] = [];

    tracks.forEach((item, index) => {
      if (index === 0) {
        currentSession.push(item);
        return;
      }

      const prev = tracks[index - 1];

      const diff = minutesBetween(
        prev.played_at,
        item.played_at
      );

      if (diff <= 45) {
        currentSession.push(item);
      } else {
        sessions.push(currentSession);
        currentSession = [item];
      }
    });

    if (currentSession.length) {
      sessions.push(currentSession);
    }

    return sessions.map((session) => {
      const first = session[0];

      const hour = new Date(
        first.played_at
      ).getHours();

      const artistCount: Record<
        string,
        number
      > = {};

      session.forEach((item: SpotifyApi.PlayHistoryObject) => {
        item.track.artists.forEach(
          (artist: SpotifyApi.ArtistObjectSimplified) => {
            artistCount[artist.name] =
              (artistCount[artist.name] ||
                0) + 1;
          }
        );
      });

      const topArtist =
        Object.entries(artistCount).sort(
          (a, b) =>
            Number(b[1]) - Number(a[1])
        )[0]?.[0];

      return {
        title: getSessionLabel(hour),
        playedAt: first.played_at,
        tracks: session,
        topArtist,
      };
    });
  }, [tracks]);

  /* ---------------- Heatmap 3 ---------------- */
  const heatmapData = useMemo(() => {
    if (!tracks) return [];

    const days = [
      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
    ];

    const matrix: Record<
      string,
      Record<number, number>
    > = {};

    days.forEach((day) => {
      matrix[day] = {};

      for (let hour = 0; hour < 24; hour++) {
        matrix[day][hour] = 0;
      }
    });

    tracks.forEach((item) => {
      const date = new Date(
        item.played_at
      );

      const day =
        days[date.getDay()];

      const hour =
        date.getHours();

      matrix[day][hour] += 1;
    });

    return days.map((day) => ({
      day,
      hours: matrix[day],
    }));
  }, [tracks]);

  const peakHour = useMemo(() => {
    if (!tracks?.length) return null;

    const hours: Record<number, number> =
      {};

    for (let i = 0; i < 24; i++) {
      hours[i] = 0;
    }

    tracks.forEach((item) => {
      const hour = new Date(
        item.played_at
      ).getHours();

      hours[hour]++;
    });

    const topHour = Object.entries(
      hours
    ).sort(
      (a, b) =>
        Number(b[1]) - Number(a[1])
    )[0];

    return topHour;
  }, [tracks]);

  /* ---------------- UI ---------------- */
  return (
    <main className="flex h-screen overflow-hidden text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        {/* HERO (shared) */}
        <div className="mb-8 relative overflow-hidden rounded-[2rem] glass p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.2),transparent_40%)]" />

          <div className="relative z-10">
            <p className="text-zinc-400 mb-3">
              Your musical journey in motion
            </p>

            <h1 className="text-5xl font-black tracking-tight mb-4">
              Listening Timeline
            </h1>

            <p className="text-zinc-500 max-w-2xl">
              Explore your listening history
              through different perspectives.
            </p>

            {/* TOGGLE */}
            <div className="mt-6 flex gap-2">
              <button
                onClick={() =>
                  setView("timeline")
                }
                className={`px-4 py-2 rounded-xl transition ${
                  view === "timeline"
                    ? "bg-white/15"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                Timeline
              </button>

              <button
                onClick={() =>
                  setView("sessions")
                }
                className={`px-4 py-2 rounded-xl transition ${
                  view === "sessions"
                    ? "bg-white/15"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                Sessions
              </button>

              <button
                onClick={() =>
                  setView("heatmap")
                }
                className={`px-4 py-2 rounded-xl transition ${
                  view === "heatmap"
                    ? "bg-white/15"
                    : "bg-white/5 hover:bg-white/10"
                }`}
              >
                Heatmap
              </button>
            </div>
          </div>
        </div>

        {/* LOADING */}
        {isLoading ? (
          view === "timeline" ? (
            <div className="space-y-6">
              {Array.from({
                length: 6,
              }).map((_, i) => (
                <div
                  key={i}
                  className="glass rounded-3xl p-6 h-28 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {Array.from({
                length: 5,
              }).map((_, i) => (
                <div
                  key={i}
                  className="glass rounded-3xl h-64 animate-pulse"
                />
              ))}
            </div>
          )
        ) : view === "timeline" ? (
          /* ---------------- PHASE 1 (UNCHANGED) ---------------- */
          <div className="space-y-12">
            {groupedByDay.map(
              ([day, items]) => (
                <div key={day}>
                  <div className="sticky top-0 z-10 mb-6">
                    <div className="inline-flex items-center gap-3 glass px-5 py-3 rounded-2xl border border-white/10">
                      <div className="w-3 h-3 rounded-full bg-violet-400" />
                      <h2 className="font-bold text-lg">
                        {day}
                      </h2>
                    </div>
                  </div>

                  <div className="relative ml-4">
                    <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-white/10 to-transparent" />

                    <div className="space-y-6">
                      {items.map(
                        (item, index) => {
                          const track =
                            item.track;

                          return (
                            <div
                              key={`${track.id}-${index}`}
                              className="relative flex gap-6"
                            >
                              <div className="relative z-10 flex items-start justify-center">
                                <div className="w-12 h-12 rounded-full glass border border-violet-500/30 flex items-center justify-center">
                                  <div className="w-3 h-3 rounded-full bg-violet-400" />
                                </div>
                              </div>

                              <div className="flex-1 glass rounded-3xl p-5 hover:bg-white/10 transition">
                                <div className="flex items-center justify-between gap-6">
                                  <div className="flex items-center gap-4 min-w-0">
                                    <Image
                                      src={
                                        track
                                          .album
                                          ?.images?.[0]
                                          ?.url || ''
                                      }
                                      alt={track.name}
                                      width={80}
                                      height={80}
                                      className="w-20 h-20 rounded-2xl object-cover"
                                    />

                                    <div className="min-w-0">
                                      <h3 className="font-bold text-lg truncate">
                                        {
                                          track.name
                                        }
                                      </h3>

                                      <p className="text-zinc-400 truncate">
                                        {track.artists
                                                                                  .map((a: SpotifyApi.ArtistObjectSimplified) => a.name)
                                          .join(
                                            ", "
                                          )}
                                      </p>

                                      <p className="text-sm text-zinc-500 mt-1 truncate">
                                        {
                                          track
                                            .album
                                            ?.name
                                        }
                                      </p>
                                    </div>
                                  </div>

                                  <div className="text-right shrink-0">
                                    <p className="text-sm text-zinc-500 mb-1">
                                      Played at
                                    </p>
                                    <p className="font-semibold">
                                      {formatPlayedAt(
                                        item.played_at
                                      )}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        ) : view === "sessions" ? (
          /* ---------------- PHASE 2 (UNCHANGED) ---------------- */
          <div className="space-y-10">
            {groupedTracks.map(
              (session, index) => (
                <div
                  key={index}
                  className="glass rounded-[2rem] overflow-hidden"
                >
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-sm text-violet-400 mb-2">
                          {formatDay(
                            session.playedAt
                          )}
                        </p>

                        <h2 className="text-3xl font-black mb-2">
                          {
                            session.title
                          }
                        </h2>

                        <p className="text-zinc-400">
                          {
                            session
                              .tracks
                              .length
                          }{" "}
                          tracks played
                        </p>
                      </div>

                      <div className="glass rounded-2xl px-5 py-4 min-w-[220px]">
                        <p className="text-sm text-zinc-500 mb-1">
                          Artist Streak
                        </p>

                        <h3 className="font-bold text-lg">
                          {
                            session.topArtist
                          }
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {session.tracks.map(
                       (item: SpotifyApi.PlayHistoryObject, i: number) => {
                          const track =
                            item.track;

                          return (
                            <div
                              key={`${track.id}-${i}`}
                              className="bg-white/5 hover:bg-white/10 transition rounded-3xl p-4"
                            >
                              <div className="flex items-center gap-4">
                                <Image
                                  src={
                                    track
                                      .album
                                      ?.images?.[0]
                                      ?.url || ''
                                  }
                                  alt={track.name}
                                  width={80}
                                  height={80}
                                  className="w-20 h-20 rounded-2xl object-cover"
                                />

                                <div className="min-w-0 flex-1">
                                  <h3 className="font-bold truncate">
                                    {
                                      track.name
                                    }
                                  </h3>

                                  <p className="text-zinc-400 text-sm truncate">
                                    {track.artists
                                      .map(
                                        (a: SpotifyApi.ArtistObjectSimplified) => a.name
                                      )
                                      .join(", ")}
                                  </p>

                                  <p className="text-zinc-500 text-sm truncate mt-1">
                                    {
                                      track
                                        .album
                                        ?.name
                                    }
                                  </p>
                                </div>

                                <div className="text-right shrink-0">
                                  <p className="text-xs text-zinc-500 mb-1">
                                    Played
                                  </p>

                                  <p className="font-medium text-sm">
                                    {formatPlayedAt(
                                      item.played_at
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* INSIGHTS */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="glass rounded-[2rem] p-6">
                <p className="text-zinc-500 mb-3">
                  Peak Listening Hour
                </p>

                <h2 className="text-5xl font-black">
                  {peakHour?.[0]}:00
                </h2>

                <p className="text-zinc-400 mt-3">
                  Your most active listening
                  hour recently.
                </p>
              </div>

              <div className="glass rounded-[2rem] p-6">
                <p className="text-zinc-500 mb-3">
                  Total Plays
                </p>

                <h2 className="text-5xl font-black">
                  {tracks?.length || 0}
                </h2>

                <p className="text-zinc-400 mt-3">
                  Recently played tracks
                  analyzed.
                </p>
              </div>

              <div className="glass rounded-[2rem] p-6">
                <p className="text-zinc-500 mb-3">
                  Timeline Density
                </p>

                <h2 className="text-5xl font-black">
                  High
                </h2>

                <p className="text-zinc-400 mt-3">
                  Your listening activity is
                  highly consistent.
                </p>
              </div>
            </div>

            {/* HEATMAP */}
            <div className="glass rounded-[2rem] p-8 overflow-x-auto">
              <div className="min-w-[1100px]">
                {/* HOURS */}
                <div className="grid grid-cols-[100px_repeat(24,minmax(0,1fr))] gap-2 mb-3">
                  <div />

                  {Array.from({
                    length: 24,
                  }).map((_, hour) => (
                    <div
                      key={hour}
                      className="text-center text-xs text-zinc-500"
                    >
                      {hour}
                    </div>
                  ))}
                </div>

                {/* GRID */}
                <div className="space-y-2">
                  {heatmapData.map((row) => (
                    <div
                      key={row.day}
                      className="grid grid-cols-[100px_repeat(24,minmax(0,1fr))] gap-2"
                    >
                      {/* DAY */}
                      <div className="flex items-center text-sm text-zinc-400">
                        {row.day}
                      </div>

                      {/* CELLS */}
                      {Object.entries(
                        row.hours
                      ).map(
                        ([hour, value]) => {
                          const intensity =
                            Number(value);

                          return (
                            <div
                              key={hour}
                              className={`
                                aspect-square rounded-lg border border-white/5 transition hover:scale-110
                                ${
                                  intensity === 0
                                    ? "bg-white/[0.03]"
                                    : intensity ===
                                      1
                                    ? "bg-violet-500/30"
                                    : intensity ===
                                      2
                                    ? "bg-violet-500/50"
                                    : intensity ===
                                      3
                                    ? "bg-violet-500/70"
                                    : "bg-violet-400"
                                }
                              `}
                            />
                          );
                        }
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}