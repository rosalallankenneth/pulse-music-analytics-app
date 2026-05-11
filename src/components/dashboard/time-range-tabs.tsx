"use client";

import { SpotifyTimeRange } from "@/types/spotify";
import clsx from "clsx";

const ranges: {
  label: string;
  value: SpotifyTimeRange;
}[] = [
  {
    label: "Last Month",
    value: "short_term",
  },
  {
    label: "Last 6 Months",
    value: "medium_term",
  },
  {
    label: "All Time",
    value: "long_term",
  },
];

interface Props {
  value: SpotifyTimeRange;
  onChange: (value: SpotifyTimeRange) => void;
}

export function TimeRangeTabs({
  value,
  onChange,
}: Props) {
  return (
    <div className="flex gap-3 mb-8">
      {ranges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={clsx(
            "px-5 py-2 rounded-2xl transition font-medium",
            value === range.value
              ? "bg-white text-black"
              : "bg-white/5 hover:bg-white/10 text-zinc-300"
          )}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}