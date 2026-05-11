import SpotifyWebApi from "spotify-web-api-node";

export async function refreshAccessToken(
  refreshToken: string
) {
  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID!,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
    refreshToken,
  });

  const res = await spotifyApi.refreshAccessToken();

  return {
    accessToken: res.body.access_token,
    expiresAt: Date.now() + res.body.expires_in * 1000,
    refreshToken:
      res.body.refresh_token ?? refreshToken,
  };
}