import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WWW_HOST = "www.kombangroup.com";
const APEX_HOST = "kombangroup.com";

/**
 * Production host hygiene for every page:
 * - Force HTTPS
 * - Force apex → www so the browser URL matches the www canonical
 *
 * Skip on localhost / next dev so local HTTP works without ERR_SSL_PROTOCOL_ERROR.
 */
export function middleware(request: NextRequest) {
  const hostHeader = request.headers.get("host") ?? request.nextUrl.host;
  const hostname = hostHeader.split(":")[0]?.toLowerCase() ?? "";
  const isLocal =
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]";

  if (isLocal || process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const proto =
    request.headers.get("x-forwarded-proto") ??
    request.nextUrl.protocol.replace(":", "");
  const needsHttps = proto === "http";
  const needsWww = hostname === APEX_HOST;

  if (needsHttps || needsWww) {
    const target = request.nextUrl.clone();
    target.protocol = "https:";
    target.hostname = WWW_HOST;
    target.port = "";
    return NextResponse.redirect(target, 301);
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
