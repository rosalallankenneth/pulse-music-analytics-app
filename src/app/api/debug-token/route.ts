import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";

export async function GET() {
  const session = await getServerSession(authOptions);

  return Response.json({
    accessToken: session?.accessToken,
  });
}