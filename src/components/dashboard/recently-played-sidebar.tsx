import Link from "next/link";
import Image from "next/image";

interface Props {
  tracks: SpotifyApi.PlayHistoryObject[];
}

export function RecentlyPlayedSidebar({
  tracks,
}: Props) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black">
          Recently Played
        </h2>

        <Link
          href="/timeline"
          className="text-sm text-violet-400 hover:text-violet-300 transition"
        >
          See more
        </Link>
      </div>

      <div className="space-y-4">
        {tracks.slice(0, 10).map((item) => {
          const track = item.track;

          if (!track || track.type !== "track") {
            return null;
          }

          return (
            <div
              key={`${track.id}-${item.played_at}`}
              className="flex items-center gap-4"
            >
              <Image
                src={
                  track.album.images?.[0]?.url || ''
                }
                alt={track.name}
                width={56}
                height={56}
                className="w-14 h-14 rounded-xl object-cover"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-medium truncate">
                  {track.name}
                </h3>

                <p className="text-sm text-zinc-400 truncate">
                  {track.artists
                    .map((a) => a.name)
                    .join(", ")}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}