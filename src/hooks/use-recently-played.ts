import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";

export function useRecentlyPlayed() {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["recently-played"],
    queryFn: async () => {
      if (!session?.accessToken) return [];

      const service = new SpotifyService(session.accessToken);
      return service.getRecentlyPlayed(50);
    },
    enabled: !!session?.accessToken,
  });
}