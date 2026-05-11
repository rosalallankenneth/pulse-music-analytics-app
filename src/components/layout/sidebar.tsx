"use client";

import {
  BarChart3,
  Music2,
  Users,
  Clock3,
} from "lucide-react";

const links = [
  {
    label: "Dashboard",
    icon: BarChart3,
  },
  {
    label: "Artists",
    icon: Users,
  },
  {
    label: "Playlists",
    icon: Music2,
  },
  {
    label: "Timeline",
    icon: Clock3,
  },
];

export function Sidebar() {
  return (
    <aside className="w-72 border-r border-white/10 p-6">
      <h1 className="text-3xl font-bold mb-10">
        Pulse
      </h1>

      <div className="space-y-3">
        {links.map((link) => (
          <button
            key={link.label}
            className="glass w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-white/10 transition"
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}