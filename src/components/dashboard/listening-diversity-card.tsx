interface Props {
  artists: SpotifyApi.ArtistObjectFull[];
}

export function ListeningDiversityCard({
  artists,
}: Props) {
  const uniqueGenres = new Set(
    artists.flatMap((artist) => artist.genres)
  );

  const score = Math.min(
    100,
    uniqueGenres.size * 8
  );

  return (
    <div className="glass rounded-3xl p-6">
      <p className="text-zinc-400 text-sm mb-2">
        Listening Diversity
      </p>

      <h2 className="text-5xl font-black mb-4">
        {score}%
      </h2>

      <p className="text-sm text-zinc-500">
        Based on your genre spread and
        artist variety.
      </p>
    </div>
  );
}