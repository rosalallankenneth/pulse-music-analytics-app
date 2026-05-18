"use client";

import {
  BarChart3,
  Music2,
  Users,
  Clock3,
  LogOut,
  Music,
  Sparkles,
} from "lucide-react";

import { signOut, useSession } from "next-auth/react";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    label: "Dashboard",
    icon: BarChart3,
    href: "/",
  },
  {
    label: "Tracks",
    icon: Music2,
    href: "/tracks",
  },
  {
    label: "Artists",
    icon: Users,
    href: "/artists",
  },
  {
    label: "Playlists",
    icon: Music,
    href: "/playlists",
  },
  {
    label: "Timeline",
    icon: Clock3,
    href: "/timeline",
  },
];

export function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <aside className="w-72 h-screen flex flex-col border-r border-white/10 bg-gradient-to-b from-black/40 to-black/20 backdrop-blur-xl p-6">
      {/* Logo */}
      <div className="mb-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Sparkles size={18} />
          </div>

          <h1 className="text-3xl font-black tracking-tight">
            Pulse
          </h1>
        </div>

        <p className="text-xs text-zinc-500 mt-2">
          Your listening universe
        </p>
      </div>

      {/* Navigation */}
      <div className="space-y-2 flex-1">
        {links.map((link) => {
          const isActive =
            pathname === link.href;

          return (
            <Link
              key={link.label}
              href={link.href}
              className={`
                group relative flex items-center gap-3 p-4 rounded-2xl transition
                ${
                  isActive
                    ? "bg-white/10"
                    : "hover:bg-white/5"
                }
              `}
            >
              {/* Active indicator bar */}
              <div
                className={`
                  absolute left-0 top-2 bottom-2 w-1 rounded-full transition
                  ${
                    isActive
                      ? "bg-gradient-to-b from-violet-400 to-fuchsia-500"
                      : "bg-transparent"
                  }
                `}
              />

              {/* Icon */}
              <div
                className={`
                  transition
                  ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 group-hover:text-white"
                  }
                `}
              >
                <link.icon size={20} />
              </div>

              {/* Label */}
              <span
                className={`
                  font-medium transition
                  ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 group-hover:text-white"
                  }
                `}
              >
                {link.label}
              </span>

              {/* Glow effect */}
              {isActive && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 blur-xl opacity-60" />
              )}
            </Link>
          );
        })}
      </div>

      {/* User Footer */}
      <div className="border-t border-white/10 pt-4 mt-6">
        <div className="flex items-center gap-3 mb-4">
          {session?.user?.image ? (
            <img
              src={session.user.image}
              className="w-10 h-10 rounded-full ring-2 ring-white/10"
              alt="User"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-white/10" />
          )}

          <div className="min-w-0">
            <p className="text-sm font-medium truncate">
              {session?.user?.name}
            </p>
            <p className="text-xs text-zinc-500 truncate">
              {session?.user?.email}
            </p>
          </div>
        </div>

        <button
          onClick={() => signOut()}
          className="w-full flex items-center justify-center gap-2 text-sm text-red-400 hover:text-red-300 transition bg-white/5 hover:bg-white/10 rounded-xl py-2"
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </aside>
  );
}