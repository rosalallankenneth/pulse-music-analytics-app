"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import { Sidebar } from "@/components/layout/sidebar";
import Image from "next/image";
import { SpotifyService } from "@/services/spotify.service";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Props {
  id: string;
}

export default function ArtistPage({ id }: Props) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [artist, setArtist] = useState<SpotifyApi.ArtistObjectFull | null>(null);
  const [topTracks, setTopTracks] = useState<SpotifyApi.TrackObjectFull[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!session?.accessToken) return;
      const service = new SpotifyService(session.accessToken);

      try {
        setLoading(true);

        const [artistData, tracks] = await Promise.all([
          service.getArtist(id),
          service.getArtistTopTracks(id),
        ]);

        setArtist(artistData);
        setTopTracks(tracks);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, session?.accessToken]);

  if (status === "loading") {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />
        <section className="flex-1 p-8">
          <p className="text-zinc-400">
            Loading session...
          </p>
        </section>
      </main>
    );
  }
  
  if (status === "unauthenticated" || !session?.accessToken) {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />
        <section className="p-8">
          <p className="text-red-400">
            Missing Spotify session token
          </p>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />

        <section className="flex-1 p-8">
          <p className="text-zinc-400">
            Loading artist...
          </p>
        </section>
      </main>
    );
  }

  if (!artist) {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />

        <section className="flex-1 p-8">
          <p className="text-red-400">
            Artist not found
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex h-screen overflow-hidden text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* HERO */}
        <div className="flex items-center gap-6 mb-10">
          <Image
            src={artist.images?.[0]?.url || ''}
            alt={artist.name}
            width={160}
            height={160}
            className="w-40 h-40 rounded-3xl object-cover"
          />

          <div>
            <p className="text-zinc-400 mb-2">
              {artist.type.toUpperCase() || "ARTIST"}
            </p>

            <h1 className="text-5xl font-black">
              {artist.name}
            </h1>
          </div>
        </div>

        {/* TOP TRACKS */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">
              Top Tracks
            </h2>

            <span className="text-sm text-zinc-500">
              {topTracks.length} Tracks
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            {topTracks.map((track, i) => (
              <a
                key={track.id}
                href={
                  track.external_urls
                    ?.spotify
                }
                target="_blank"
                className="glass rounded-3xl p-5 hover:bg-white/10 transition group"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-zinc-500 text-sm">
                    #{i + 1}
                  </span>

                  <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-zinc-300">
                    Track
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold leading-tight line-clamp-2">
                      {track.name}
                    </h3>

                    <p className="text-sm text-zinc-400 mt-1">
                      Track #{track.track_number}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {track.artists?.map(
                      (artist: SpotifyApi.ArtistObjectSimplified) => (
                        <span
                          key={artist.id}
                          className="text-xs px-2 py-1 rounded-full bg-white/5 text-zinc-300"
                        >
                          {artist.name}
                        </span>
                      )
                    )}
                  </div>

                  <div className="pt-4">
                    <p className="text-xs text-zinc-500">
                      Duration
                    </p>

                    <p className="text-sm font-medium">
                      {Math.floor(
                        track.duration_ms / 60000
                      )}
                      :
                      {String(
                        Math.floor(
                          (track.duration_ms %
                            60000) /
                            1000
                        )
                      ).padStart(2, "0")}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* METADATA */}
        <div className="glass rounded-3xl p-6 space-y-4">
          <div>
            <p className="text-zinc-500 text-sm mb-1">
              Artist ID
            </p>

            <p className="break-all font-medium">
              {artist.id}
            </p>
          </div>

          <div>
            <p className="text-zinc-500 text-sm mb-1">
              Spotify Link
            </p>

            <a
              href={
                artist.external_urls
                  ?.spotify
              }
              target="_blank"
              className="text-green-400 hover:underline"
            >
              Open in Spotify
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}