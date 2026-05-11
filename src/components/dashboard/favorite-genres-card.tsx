interface Props {
  artists: SpotifyApi.ArtistObjectFull[];
}

export function FavoriteGenresCard({
  artists,
}: Props) {
  const genres = artists
    .flatMap((artist) => artist.genres)
    .reduce<Record<string, number>>(
      (acc, genre) => {
        acc[genre] = (acc[genre] || 0) + 1;
        return acc;
      },
      {}
    );

  const topGenres = Object.entries(genres)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="glass rounded-3xl p-6">
      <h2 className="text-xl font-black mb-6">
        Favorite Genres
      </h2>

      <div className="space-y-4">
        {topGenres.map(([genre, count]) => (
          <div key={genre}>
            <div className="flex justify-between mb-2">
              <p className="capitalize text-sm">
                {genre}
              </p>

              <p className="text-zinc-400 text-sm">
                {count}
              </p>
            </div>

            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                style={{
                  width: `${count * 20}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}