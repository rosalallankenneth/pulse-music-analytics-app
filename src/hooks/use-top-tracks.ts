import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";
import { SpotifyTimeRange } from "@/types/spotify";

export function useTopTracks(
  timeRange: SpotifyTimeRange,
  limit: number = 5
) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["top-tracks", timeRange],

    queryFn: async () => {
      if (!session?.accessToken) {
        return [];
      }

      const service = new SpotifyService(
        session.accessToken
      );

      return service.getTopTracks(limit, timeRange);
    },

    enabled: !!session?.accessToken,
  });
}