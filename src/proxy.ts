import { NextResponse, type NextRequest } from "next/server";
import { INDEXABLE_ROUTES, isPreviewEnvironment, PRODUCTION_HOST, SITE_ORIGIN } from "@/lib/seo";

const pagePaths = new Set<string>(INDEXABLE_ROUTES.map(({ href }) => href));

function canonicalPagePath(pathname: string) {
  let decoded: string;
  try {
    decoded = decodeURI(pathname);
  } catch {
    return undefined;
  }

  const path = decoded.toLowerCase()
    .replace(/\/+$/, "")
    .replace(/\/index(?:\.(?:html?|php|aspx?))?$/, "");
  const candidate = `${path}/`;

  // Only redirect aliases of real pages. Missing paths can return a direct 404.
  return pagePaths.has(candidate) ? candidate : undefined;
}

export function proxy(request: NextRequest) {
  const { pathname, search, protocol, hostname } = request.nextUrl;
  const host = (request.headers.get("host") ?? hostname).toLowerCase();
  const productionHost = host === PRODUCTION_HOST || host === `www.${PRODUCTION_HOST}`;
  const preview = isPreviewEnvironment() || !productionHost;
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
  const secure = (forwardedProtocol || protocol.slice(0, -1)) === "https";
  const canonicalPath = canonicalPagePath(pathname);
  const changeOrigin = !preview && (host !== PRODUCTION_HOST || !secure);

  if (changeOrigin || (canonicalPath && canonicalPath !== pathname)) {
    // Keep the query for attribution and application behaviour. HTML canonicals omit it.
    const destination = new URL(SITE_ORIGIN);
    if (preview) {
      // Only interpret the incoming host as an authority, never as a URL or path.
      if (!/^[a-z0-9.:[\]-]+$/i.test(host)) {
        return new NextResponse(null, { status: 400 });
      }
      try {
        destination.href = `${secure ? "https" : "http"}://${host}`;
      } catch {
        return new NextResponse(null, { status: 400 });
      }
    }
    destination.pathname = canonicalPath ?? pathname;
    destination.search = search;
    return NextResponse.redirect(destination, 308);
  }

  const response = NextResponse.next();
  if (preview) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
