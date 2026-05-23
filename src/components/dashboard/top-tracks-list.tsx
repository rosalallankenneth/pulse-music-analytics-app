"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface Props {
  tracks: SpotifyApi.TrackObjectFull[];
}

function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor(
    (ms % 60000) / 1000
  );

  return `${minutes}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

export function TopTracksList({
  tracks,
}: Props) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black">
          Top Tracks
        </h2>

        <Link
          href="/tracks"
          className="text-sm text-violet-400 hover:text-violet-300 transition"
        >
          See more
        </Link>
      </div>

      <div className="space-y-3">
        {tracks.map((track, index) => (
          <motion.div
            key={track.id}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between bg-white/5 hover:bg-white/10 transition rounded-2xl p-4"
          >
            <div className="flex items-center gap-4">
              <div className="text-zinc-500 w-5">
                #{index + 1}
              </div>

              <Image
                src={track.album.images?.[0]?.url || ''}
                alt={track.name}
                width={64}
                height={64}
                className="w-16 h-16 rounded-xl object-cover"
              />

              <div>
                <h3 className="font-semibold">
                  {track.name}
                </h3>

                <p className="text-sm text-zinc-400">
                  {track.artists
                    .map((a) => a.name)
                    .join(", ")}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm text-zinc-400">
                Duration
              </p>

              <p className="font-semibold">
                {formatDuration(
                  track.duration_ms
                )}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}