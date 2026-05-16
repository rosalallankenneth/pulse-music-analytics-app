import { createSpotifyClient } from "@/lib/spotify/client";

export class SpotifyService {
  private spotify;

  constructor(accessToken: string) {
    this.spotify = createSpotifyClient(accessToken);
  }

  async getTopArtists(limit = 10, timeRange: "short_term" | "medium_term" | "long_term" = "medium_term") {
    const res = await this.spotify.getMyTopArtists({ limit, time_range: timeRange });

    return res.body.items;
  }

  async getTopTracks(limit = 10, timeRange: "short_term" | "medium_term" | "long_term" = "medium_term") {
    const res = await this.spotify.getMyTopTracks({ limit, time_range: timeRange });

    return res.body.items;
  }

  async getRecentlyPlayed(limit = 10) {
    const res =
      await this.spotify.getMyRecentlyPlayedTracks({
        limit: 50,
      });

    const items = res.body.items || [];
    const seen = new Set<string>();
    const unique = [];

    for (const item of items) {
      const id = item.track?.id;
      if (!id) continue;

      if (seen.has(id)) continue;

      seen.add(id);
      unique.push(item);

      if (unique.length === limit) {
        break;
      }
    }

    return unique;
  }

  async getUserProfile() {
    const res = await this.spotify.getMe();

    return res.body;
  }

  async getPlaylist(playlistId: string) {
    const res = await this.spotify.getPlaylist(playlistId);

    return res.body;
  }

  async getPlaylistTracks(playlistId: string) {
    const res = await this.spotify.getPlaylistTracks(playlistId);

    return res.body.items;
  }

  async getAudioFeatures(trackIds: string[]) {
    try {
      console.log("TRACK IDS", trackIds);

      const res =
        await this.spotify.getAudioFeaturesForTracks(
          trackIds
        );

      console.log(
        "AUDIO FEATURES RESPONSE",
        res.body
      );

      return res.body.audio_features;
    } catch (error) {
      console.error(
        "GET AUDIO FEATURES ERROR",
        error
      );

      return [];
    }
  }

  async getArtist(id: string) {
    const res = await this.spotify.getArtist(id);

    return res.body;
  }

  async getArtistTopTracks(artistId: string, limit = 10) {
    const token = this.spotify.getAccessToken();

    // 1. Get artist albums
    const albumsRes = await fetch(
      `https://api.spotify.com/v1/artists/${artistId}/albums?include_groups=album,single&limit=5`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    if (!albumsRes.ok) return [];

    const albumsData = await albumsRes.json();

    const albumIds = (albumsData.items || []).map((a: any) => a.id);

    if (albumIds.length === 0) return [];

    // 2. Get tracks per album
    const tracks = await Promise.all(
      albumIds.map(async (albumId: string) => {
        const res = await fetch(
          `https://api.spotify.com/v1/albums/${albumId}/tracks`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        if (!res.ok) return [];

        const data = await res.json();
        return data.items || [];
      })
    );

    // 3. Flatten + deduplicate
    const flat = tracks.flat();

    const seen = new Set<string>();
    const unique = [];

    for (const t of flat) {
      if (!t.id || seen.has(t.id)) continue;
      seen.add(t.id);
      unique.push(t);
      if (unique.length === limit) break;
    }

    return unique;
  }

  async getRelatedArtists(
    currentArtistId: string,
    timeRange:
      | "short_term"
      | "medium_term"
      | "long_term" = "medium_term"
  ) {
    const topArtists =
      await this.getTopArtists(
        50,
        timeRange
      );

    const currentArtist =
      topArtists.find(
        (artist) =>
          artist.id === currentArtistId
      );

    if (!currentArtist) {
      return [];
    }

    const currentGenres =
      currentArtist.genres || [];

    const related = topArtists
      .filter(
        (artist) =>
          artist.id !== currentArtistId
      )
      .map((artist) => {
        const sharedGenres =
          artist.genres?.filter((genre) =>
            currentGenres.includes(genre)
          )?.length;

        return {
          artist,
          score: sharedGenres,
        };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((item) => item.artist);

    return related;
  }

  async getTopTracksWithAudioFeatures(
    timeRange: "short_term" | "medium_term" | "long_term" = "medium_term"
  ) {
    const tracks = await this.getTopTracks(
      10,
      timeRange
    );

    const trackIds = tracks
      .map((track) => track.id)
      .filter(Boolean);

    const features =
      await this.getAudioFeatures(trackIds);

    return tracks.map((track, index) => ({
      track,
      features: features[index],
    }));
  }
}