import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { SpotifyTimeRange } from "@/types/spotify";

export function useListeningAnalyticsData(
  timeRange: SpotifyTimeRange
) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["listening-analytics", timeRange],

    queryFn: async () => {
      if (!session?.accessToken) return null;

      const service = new SpotifyService(
        session.accessToken
      );

      const [tracks, artists, recent] =
        await Promise.all([
          service.getTopTracks(50, timeRange),
          service.getTopArtists(50, timeRange),
          service.getRecentlyPlayed(50),
        ]);

      return {
        tracks,
        artists,
        recent,
      };
    },

    enabled: !!session?.accessToken,
  });
}