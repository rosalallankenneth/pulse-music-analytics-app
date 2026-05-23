"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  artist: SpotifyApi.ArtistObjectFull;
  index: number;
}

export function ArtistCard({
  artist,
  index,
}: Props) {
  return (
    <Link href={`/artists/${artist.id}`}>
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: index * 0.04,
        }}
        className="glass rounded-3xl overflow-hidden group"
      >
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={
              artist.images?.[0]?.url || ""
            }
            alt={artist.name}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

          <div className="absolute bottom-4 left-4">
            <p className="text-sm text-zinc-300">
              #{index + 1}
            </p>

            <h2 className="text-2xl font-black">
              {artist.name}
            </h2>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}