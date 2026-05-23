import type { NextRequest } from "next/server";
import nextAuthMiddleware from "next-auth/middleware";

export function middleware(request: NextRequest) {
  return nextAuthMiddleware(request);
}

export const config = {
  matcher: ["/((?!login|api|_next/static|_next/image|favicon.ico).*)"],
};