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

  async getArtistTopTracks(id: string) {
    const res = await this.spotify.getArtistTopTracks(id, "US");

    return res.body.tracks;
  }

  async getRelatedArtists(id: string) {
    const res = await this.spotify.getArtistRelatedArtists(id);

    return res.body.artists;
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