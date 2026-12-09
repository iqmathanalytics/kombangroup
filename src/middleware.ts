import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Force HTTPS in production only.
 * Skip on localhost / next dev so local HTTP works without ERR_SSL_PROTOCOL_ERROR.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? request.nextUrl.host;
  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");

  if (isLocal || process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const proto =
    request.headers.get("x-forwarded-proto") ??
    request.nextUrl.protocol.replace(":", "");

  if (proto === "http") {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except Next internals / static file extensions
     * that do not need a redirect check on every asset hop.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)",
  ],
};
