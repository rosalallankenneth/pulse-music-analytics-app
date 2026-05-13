import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";

import { SpotifyService } from "@/services/spotify.service";

import { SpotifyTimeRange } from "@/types/spotify";

export function useTopArtists(
  timeRange: SpotifyTimeRange,
  limit = 5
) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: [
      "top-artists",
      timeRange,
      limit,
    ],

    queryFn: async () => {
      if (!session?.accessToken)
        return [];

      const service =
        new SpotifyService(
          session.accessToken
        );

      return service.getTopArtists(
        limit,
        timeRange
      );
    },

    enabled: !!session?.accessToken,
  });
}