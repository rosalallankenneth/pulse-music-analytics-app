"use client";

import { signIn, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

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
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-zinc-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.3),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md p-10 rounded-3xl text-center relative z-10"
      >
        <h1 className="text-5xl font-black mb-3">Pulse</h1>

        <p className="text-zinc-400 mb-10">
          Your music, visualized.
        </p>

        <button
          onClick={() =>
            signIn("spotify", { callbackUrl: "/" })
          }
          className="w-full bg-green-500 hover:bg-green-400 text-black font-semibold py-4 rounded-2xl transition"
        >
          Continue with Spotify
        </button>
      </motion.div>
    </div>
  );
}