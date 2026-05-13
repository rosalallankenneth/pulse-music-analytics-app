import { ArtistCard } from "./artist-card";

interface Props {
  artists: SpotifyApi.ArtistObjectFull[];
}

export function ArtistGrid({
  artists,
}: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {artists.map((artist, index) => (
        <ArtistCard
          key={artist.id}
          artist={artist}
          index={index}
        />
      ))}
    </div>
  );
}