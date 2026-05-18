"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Music2, BarChart3, Headphones } from "lucide-react";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.replace("/");
    }
  }, [session, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black text-white">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.25),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(236,72,153,0.12),transparent_60%)]" />

      {/* Floating glow orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass rounded-3xl p-10 text-center backdrop-blur-2xl border border-white/10 shadow-2xl">
          {/* Icon cluster */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-violet-500/20 flex items-center justify-center">
              <Music2 size={20} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/20 flex items-center justify-center">
              <BarChart3 size={20} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
              <Headphones size={20} />
            </div>
          </div>

          {/* Brand */}
          <h1 className="text-6xl font-black tracking-tight">
            Pulse
          </h1>

          <p className="text-zinc-400 mt-3 mb-10">
            Visualize your listening identity across time,
            artists, and sound.
          </p>

          {/* CTA */}
          <button
            onClick={() =>
              signIn("spotify", { callbackUrl: "/" })
            }
            className="w-full relative group"
          >
            <div className="absolute inset-0 bg-green-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition" />

            <div className="relative bg-green-500 hover:bg-green-400 text-black font-semibold py-4 rounded-2xl transition">
              Continue with Spotify
            </div>
          </button>

          {/* Footer microtext */}
          <p className="text-xs text-zinc-500 mt-6">
            Powered by Spotify Web API
          </p>
        </div>
      </motion.div>
    </div>
  );
}