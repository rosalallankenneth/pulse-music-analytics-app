import type { NextRequest } from "next/server";
import nextAuthMiddleware from "next-auth/middleware";

// next-auth expects a NextRequestWithAuth; cast to any to satisfy TS and proxy the call.
export function middleware(request: any) {
  return nextAuthMiddleware(request as any);
}

export const config = {
  matcher: ["/((?!login|api|_next/static|_next/image|favicon.ico).*)"],
};