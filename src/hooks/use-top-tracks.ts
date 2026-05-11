import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";

export function useTopTracks() {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["top-tracks"],
    queryFn: async () => {
      if (!session?.accessToken) return [];

      const service = new SpotifyService(session.accessToken);
      return service.getTopTracks();
    },
    enabled: !!session?.accessToken,
  });
}