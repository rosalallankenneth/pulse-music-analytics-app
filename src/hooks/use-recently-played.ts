import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";

export function useRecentlyPlayed(limit: number = 50) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["recently-played"],
    queryFn: async () => {
      if (!session?.accessToken) return [];

      const service = new SpotifyService(session.accessToken);
      return service.getRecentlyPlayed(limit);
    },
    enabled: !!session?.accessToken,
  });
}