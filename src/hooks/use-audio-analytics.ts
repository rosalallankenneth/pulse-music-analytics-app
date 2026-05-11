import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

import { SpotifyService } from "@/services/spotify.service";
import { SpotifyTimeRange } from "@/types/spotify";

export function useAudioAnalytics(
  timeRange: SpotifyTimeRange
) {
  const { data: session } = useSession();

  return useQuery({
    queryKey: ["audio-analytics", timeRange],

    retry: false,

    queryFn: async () => {
      try {
        if (!session?.accessToken) {
          return null;
        }

        const service = new SpotifyService(
          session.accessToken
        );

        const data =
          await service.getTopTracksWithAudioFeatures(
            timeRange
          );

        console.log("AUDIO DATA", data);

        const validFeatures = data
          .map((item) => item.features)
          .filter(Boolean);

        const average = (
          key: keyof SpotifyApi.AudioFeaturesObject
        ) => {
          const values = validFeatures
            .map((f) => Number(f[key]))
            .filter((v) => !isNaN(v));

          if (!values.length) return 0;

          return (
            values.reduce((a, b) => a + b, 0) /
            values.length
          );
        };

        return {
          danceability: average("danceability"),
          energy: average("energy"),
          valence: average("valence"),
          acousticness: average("acousticness"),
          speechiness: average("speechiness"),
          instrumentalness: average(
            "instrumentalness"
          ),
          tempo: average("tempo"),
        };
      } catch (error) {
        console.error(
          "Audio analytics error:",
          error
        );

        return null;
      }
    },

    enabled: !!session?.accessToken,
  });
}