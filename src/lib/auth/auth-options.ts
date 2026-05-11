import { AuthOptions } from "next-auth";
import SpotifyProvider from "next-auth/providers/spotify";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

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
      if (account?.access_token) {
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
      }

      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken ?? undefined;
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  debug: true,
};