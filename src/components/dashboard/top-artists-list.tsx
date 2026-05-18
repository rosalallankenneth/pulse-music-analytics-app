"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface Props {
  artists: SpotifyApi.ArtistObjectFull[];
}

export function TopArtistsList({
  artists,
}: Props) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black">
          Top Artists
        </h2>

        <Link
          href="/artists"
          className="text-sm text-violet-400 hover:text-violet-300 transition"
        >
          See more
        </Link>
      </div>

      <div className="space-y-3">
        {artists.map((artist, index) => (
          <motion.div
            key={artist.id}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between bg-white/5 hover:bg-white/10 transition rounded-2xl p-4"
          >
            <div className="flex items-center gap-4">
              <div className="text-zinc-500 w-5">
                #{index + 1}
              </div>

              <img
                src={artist.images?.[0]?.url}
                alt={artist.name}
                className="w-16 h-16 rounded-xl object-cover"
              />

              <div>
                <h3 className="font-semibold">
                  {artist.name}
                </h3>

                <p className="text-sm text-zinc-400">
                  {artist.genres
                    ?.slice(0, 2)
                    .join(", ")}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm text-zinc-400">
                Popularity
              </p>

              <p className="font-semibold">
                {artist.popularity}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}