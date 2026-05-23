"use client";

import {
  BarChart3,
  Music2,
  Users,
  Clock3,
  LogOut,
  Music,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Dashboard", icon: BarChart3, href: "/" },
  { label: "Tracks", icon: Music2, href: "/tracks" },
  { label: "Artists", icon: Users, href: "/artists" },
  { label: "Playlists", icon: Music, href: "/playlists" },
  { label: "Timeline", icon: Clock3, href: "/timeline" },
];

export function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`
        h-screen flex flex-col border-r border-white/10
        bg-gradient-to-b from-black/40 to-black/20 backdrop-blur-xl
        transition-all duration-300
        ${collapsed ? "w-20 p-3" : "w-72 p-6"}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles size={18} />
            </div>

            <h1 className="text-3xl font-black">
              Pulse
            </h1>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto p-2 rounded-xl hover:bg-white/10 transition"
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <div className="space-y-2 flex-1">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.label}
              href={link.href}
              className={`
                group relative flex items-center gap-3 rounded-2xl transition
                ${collapsed ? "justify-center p-3" : "p-4"}
                ${
                  isActive
                    ? "bg-white/10"
                    : "hover:bg-white/5"
                }
              `}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-violet-400 to-fuchsia-500" />
              )}

              <link.icon
                size={20}
                className={
                  isActive
                    ? "text-white"
                    : "text-zinc-400 group-hover:text-white"
                }
              />

              {!collapsed && (
                <span
                  className={
                    isActive
                      ? "text-white font-medium"
                      : "text-zinc-400 group-hover:text-white"
                  }
                >
                  {link.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 pt-4 mt-6">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              {session?.user?.image ? (
                <Image
                  src={session.user.image || ''}
                  width={40}
                  height={40}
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
          </>
        ) : (
          <button
            onClick={() => signOut()}
            className="w-full flex items-center justify-center p-3 rounded-xl hover:bg-white/10 text-red-400 transition"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  );
}