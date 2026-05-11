import SpotifyWebApi from "spotify-web-api-node";

export function createSpotifyClient(accessToken: string) {
  const client = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID!,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
  });

  client.setAccessToken(accessToken);

  return client;
}