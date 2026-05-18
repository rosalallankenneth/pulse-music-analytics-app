import { TrackCard } from "./track-card";

interface Props {
  tracks: SpotifyApi.TrackObjectFull[];
}

export function TrackGrid({
  tracks,
}: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {tracks.map((track, index) => (
        <TrackCard
          key={track.id}
          track={track}
          index={index}
        />
      ))}
    </div>
  );
}