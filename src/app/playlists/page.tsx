"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Sidebar } from "@/components/layout/sidebar";
import { SpotifyService } from "@/services/spotify.service";
import Link from "next/link";
import Image from "next/image";

export default function PlaylistsPage() {
  const { data: session, status } = useSession();

  const [playlists, setPlaylists] = useState<SpotifyApi.PlaylistObjectSimplified[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!session?.accessToken) return;

      const service = new SpotifyService(
        session.accessToken
      );

      setLoading(true);

      try {
        const data =
          await service.getUserPlaylists(20);

        setPlaylists(data);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [session?.accessToken]);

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

  return (
    <main className="flex h-screen text-white">
      <Sidebar />

      <section className="flex-1 overflow-y-auto p-8">
        <h1 className="text-4xl font-black mb-8">
          Your Playlists
        </h1>

        {loading ? (
          <p className="text-zinc-400">
            Loading playlists...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {playlists.map((playlist) => (
              <Link
                key={playlist.id}
                href={`/playlists/${playlist.id}`}
                className="glass rounded-3xl p-5 hover:bg-white/10 transition block"
              >
                <Image
                  src={
                    playlist.images?.[0]?.url || ''
                  }
                  alt={playlist.name}
                  width={320}
                  height={320}
                  className="w-full aspect-square object-cover rounded-2xl mb-4"
                />

                <h2 className="font-bold text-lg">
                  {playlist.name}
                </h2>

                <p className="text-sm text-zinc-400">
                  {playlist.items?.total ?? 0} tracks
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}