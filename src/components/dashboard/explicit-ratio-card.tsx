interface Props {
  tracks: SpotifyApi.TrackObjectFull[];
}

export function ExplicitRatioCard({
  tracks,
}: Props) {
  const explicitTracks = tracks.filter(
    (track) => track.explicit
  ).length;

  const ratio = Math.round(
    (explicitTracks / tracks.length) * 100
  );

  return (
    <div className="glass rounded-3xl p-6">
      <p className="text-zinc-400 text-sm mb-2">
        Explicit Ratio
      </p>

      <h2 className="text-5xl font-black mb-4">
        {ratio}%
      </h2>

      <p className="text-sm text-zinc-500">
        {explicitTracks} of {tracks.length} top
        tracks are marked explicit.
      </p>
    </div>
  );
}