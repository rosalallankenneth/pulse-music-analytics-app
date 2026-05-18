export const runtime = "nodejs";

import ArtistPage from "@/components/artists/artist-page";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ArtistPage id={id} />;
}