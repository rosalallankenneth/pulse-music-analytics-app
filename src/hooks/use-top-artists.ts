import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";
import { SpotifyTimeRange } from "@/types/spotify";

export function useTopArtists(
  timeRange: SpotifyTimeRange
) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["top-artists", timeRange],

    queryFn: async () => {
      if (!session?.accessToken) {
        return [];
      }

      const service = new SpotifyService(
        session.accessToken
      );

      return service.getTopArtists(10, timeRange);
    },

    enabled: !!session?.accessToken,
  });
}