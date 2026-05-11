"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass p-10 rounded-3xl text-center max-w-md w-full">
        <h1 className="text-4xl font-bold mb-4">
          Pulse
        </h1>

        <p className="text-zinc-400 mb-8">
          Connect your Spotify account to view your music analytics
        </p>

        <button
          onClick={() => signIn("spotify", { callbackUrl: "/" })}
          className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-2xl transition"
        >
          Continue with Spotify
        </button>
      </div>
    </div>
  );
}