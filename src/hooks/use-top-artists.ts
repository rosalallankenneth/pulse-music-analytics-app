import { useQuery } from "@tanstack/react-query";
import { SpotifyService } from "@/services/spotify.service";
import { useSession } from "next-auth/react";

export function useTopArtists() {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["top-artists"],
    queryFn: async () => {
      if (!session?.accessToken) return [];

      const service = new SpotifyService(session.accessToken);
      return service.getTopArtists();
    },
    enabled: !!session?.accessToken,
  });
}