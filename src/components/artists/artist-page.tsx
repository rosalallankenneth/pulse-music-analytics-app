"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import { Sidebar } from "@/components/layout/sidebar";
import { SpotifyService } from "@/services/spotify.service";

interface Props {
  id: string;
}

export default function ArtistPage({ id }: Props) {
  const { data: session } = useSession();

  if (!session?.accessToken) {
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

  const [artist, setArtist] = useState<any>(null);
  const [topTracks, setTopTracks] = useState<any[]>([]);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!session?.accessToken) return;
      const service = new SpotifyService(session.accessToken);

      try {
        setLoading(true);

        const [artistData, tracks, relatedArtists] =
          await Promise.all([
            service.getArtist(id),
            service.getArtistTopTracks(id),
            service.getRelatedArtists(id),
          ]);

        setArtist(artistData);
        setTopTracks(tracks);
        setRelated(relatedArtists);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, session?.accessToken]);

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
        {/* HERO */}
        <div className="flex items-end gap-6 mb-10">
          <img
            src={artist.images?.[0]?.url}
            className="w-40 h-40 rounded-3xl object-cover"
          />

          <div>
            <p className="text-zinc-400 mb-2">
              Artist Profile
            </p>

            <h1 className="text-5xl font-black">
              {artist.name}
            </h1>

            <p className="text-zinc-400 mt-2">
              {artist.followers?.total?.toLocaleString?.() ??
                "0"}{" "}
              followers
            </p>
          </div>
        </div>

        {/* TOP TRACKS */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Top Tracks
          </h2>

          <div className="space-y-3">
            {topTracks.map((track, i) => (
              <div
                key={track.id}
                className="glass p-4 rounded-2xl flex items-center justify-between"
              >
                <div>
                  <p className="font-medium">
                    {track.name}
                  </p>
                  <p className="text-sm text-zinc-400">
                    {track.album?.name}
                  </p>
                </div>

                <span className="text-zinc-500">
                  #{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RELATED ARTISTS */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Related Artists
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((a) => (
              <div
                key={a.id}
                className="glass p-4 rounded-2xl"
              >
                <img
                  src={a.images?.[0]?.url}
                  className="w-full aspect-square object-cover rounded-xl mb-3"
                />

                <p className="font-medium truncate">
                  {a.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}