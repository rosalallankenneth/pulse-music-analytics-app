"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";

import { Sidebar } from "@/components/layout/sidebar";
import Image from "next/image";
import { SpotifyService } from "@/services/spotify.service";

export default function PlaylistPage() {
  const { data: session, status } = useSession();
  const params = useParams();
  const id = params.id as string;

  const [playlist, setPlaylist] = useState<SpotifyApi.PlaylistObjectFull | null>(null);
  const [tracks, setTracks] = useState<SpotifyApi.PlaylistTrackObject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!session?.accessToken || !id) return;

      const service = new SpotifyService(
        session.accessToken
      );

      setLoading(true);

      try {
        const [playlistData, trackData] =
          await Promise.all([
            service.getPlaylist(id),
            service.getPlaylistTracks(id),
          ]);

        setPlaylist(playlistData);
        setTracks(trackData);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [session?.accessToken, id]);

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

  if (loading) {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />
        <section className="flex-1 p-8">
          <p className="text-zinc-400">
            Loading playlist...
          </p>
        </section>
      </main>
    );
  }

  if (!playlist) {
    return (
      <main className="flex h-screen text-white">
        <Sidebar />
        <section className="flex-1 p-8">
          <p className="text-red-400">
            Playlist not found
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="flex h-screen text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        {/* HEADER */}
        <div className="flex items-center gap-6 mb-10">
          <Image
            src={playlist.images?.[0]?.url || ''}
            alt={playlist.name ?? 'Playlist cover'}
            width={160}
            height={160}
            className="w-40 h-40 rounded-3xl object-cover"
          />

          <div>
            <p className="text-zinc-400">
              PLAYLIST
            </p>

            <h1 className="text-5xl font-black">
              {playlist.name}
            </h1>

            <p className="text-zinc-400 mt-2">
              {playlist.owner?.display_name}
            </p>
          </div>
        </div>

        {/* TRACKS */}
        <div className="space-y-3">
          {tracks.map((item, i) => {
            const track = item.track;

            if (!track) return null;

            return (
              <a
                key={track.id}
                href={
                  track.external_urls
                    ?.spotify
                }
                target="_blank"
                className="glass p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition"
              >
                <div>
                  <p className="font-medium">
                    {track.name}
                  </p>

                  <p className="text-sm text-zinc-400">
                    {track.artists
                      ?.map(
                        (a: SpotifyApi.ArtistObjectSimplified) => a.name
                      )
                      .join(", ")}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-zinc-500 text-sm">
                    #{i + 1}
                  </p>

                  <p className="text-zinc-500 text-xs">
                    {Math.floor(
                      track.duration_ms /
                        60000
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
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}