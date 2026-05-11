import { AuthOptions } from "next-auth";
import SpotifyProvider from "next-auth/providers/spotify";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import { prisma } from "@/lib/prisma";

import { refreshAccessToken } from "@/lib/spotify/refresh-token";

export const authOptions: AuthOptions = {
  // adapter: PrismaAdapter(prisma),

  providers: [
    SpotifyProvider({
      clientId: process.env.SPOTIFY_CLIENT_ID!,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
      // authorization: "https://accounts.spotify.com/authorize?scope=user-read-email user-read-private user-top-read user-read-recently-played playlist-read-private playlist-read-collaborative",
    
      authorization: {
        params: {
          scope:
            "user-read-email user-read-private user-top-read user-read-recently-played playlist-read-private playlist-read-collaborative",
        },
      },
      
      // profile(profile) {
      //   return {
      //     id: profile.id,
      //     name: profile.display_name,
      //     email: profile.email,
      //     image: profile.images?.[0]?.url,
      //   };
      // },
    }),
  ],
  
  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, account }) {
      // Initial login
      if (account) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        const expiresIn =
          typeof account.expires_in === "number"
            ? account.expires_in
            : 3600;

        token.expiresAt = Date.now() + expiresIn * 1000;

        return token;
      }

      // Check expiry
      if (Date.now() < (token.expiresAt as number)) {
        return token;
      }

      // Refresh token
      try {
        const refreshed = await refreshAccessToken(
          token.refreshToken as string
        );

        return {
          ...token,
          accessToken: refreshed.accessToken,
          refreshToken: refreshed.refreshToken,
          expiresAt: refreshed.expiresAt,
        };
      } catch (error) {
        console.error("Refresh token failed:", error);

        return {
          ...token,
          error: "RefreshAccessTokenError",
        };
      }
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      return session;
    }
  },

  pages: {
    signIn: "/login",
  },

  debug: true,
};