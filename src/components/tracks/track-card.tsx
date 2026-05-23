"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Props {
  track: SpotifyApi.TrackObjectFull;
  index: number;
}

function formatDuration(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor(
    (ms % 60000) / 1000
  );

  return `${minutes}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

export function TrackCard({
  track,
  index,
}: Props) {
  return (
    <motion.a
      href={
        track.external_urls?.spotify
      }
      target="_blank"
      rel="noreferrer"
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: index * 0.03,
      }}
      className="glass rounded-3xl overflow-hidden group block"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={
            track.album?.images?.[0]
              ?.url || ""
          }
          alt={track.name}
          width={400}
          height={400}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute top-4 left-4">
          <span className="bg-black/50 backdrop-blur px-3 py-1 rounded-full text-sm">
            #{index + 1}
          </span>
        </div>

        {track.explicit && (
          <div className="absolute top-4 right-4">
            <span className="bg-red-500/80 backdrop-blur px-2 py-1 rounded-full text-xs font-bold">
              EXPLICIT
            </span>
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-xl font-black line-clamp-1">
            {track.name}
          </h2>

          <p className="text-zinc-300 text-sm line-clamp-1">
            {track.artists
              ?.map((artist) => artist.name)
              .join(", ")}
          </p>

          <div className="flex items-center justify-between mt-3 text-xs text-zinc-400">
            <span className="line-clamp-1">
              {track.album?.name}
            </span>

            <span>
              {formatDuration(
                track.duration_ms
              )}
            </span>
          </div>
        </div>
      </div>
    </motion.a>
  );
}