interface Props {
  title: string;
  value: number;
}

export function AudioMetricCard({
  title,
  value,
}: Props) {
  return (
    <div className="glass rounded-3xl p-5">
      <p className="text-zinc-400 text-sm mb-2">
        {title}
      </p>

      <h3 className="text-3xl font-black">
        {Math.round(value * 100)}%
      </h3>

      <div className="mt-4 w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
          style={{
            width: `${value * 100}%`,
          }}
        />
      </div>
    </div>
  );
}