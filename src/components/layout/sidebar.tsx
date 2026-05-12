"use client";

import {
  BarChart3,
  Music2,
  Users,
  Clock3,
  LogOut,
} from "lucide-react";

import { signOut, useSession } from "next-auth/react";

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
  const { data: session } = useSession();

  return (
    <aside className="w-72 border-r border-white/10 p-6 h-screen flex flex-col">
      {/* Logo */}
      <h1 className="text-3xl font-bold mb-10">
        Pulse
      </h1>

      {/* Navigation */}
      <div className="space-y-3 flex-1">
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

      {/* User Footer */}
      <div className="border-t border-white/10 pt-4 mt-6">
        <div className="flex items-center gap-3 mb-3">
          {session?.user?.image ? (
            <img
              src={session.user.image}
              className="w-10 h-10 rounded-full"
              alt="User"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-white/10" />
          )}

          <div className="min-w-0">
            <p className="text-sm font-medium truncate">
              {session?.user?.name}
            </p>
            <p className="text-xs text-zinc-400 truncate">
              {session?.user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={() => signOut()}
          className="w-full flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );
}