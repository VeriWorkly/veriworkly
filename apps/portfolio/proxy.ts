import { NextResponse, type NextRequest } from "next/server";

import { siteConfig } from "@/config/site";

const PLATFORM_HOST = "portfolio.veriworkly.com";
const publicPlatformPaths = [
  "/",
  "/pricing",
  "/portfolios",
  "/user",
  "/portfolio",
  "/templates",
  "/faq",
];

export const SESSION_COOKIE_NAMES = [
  "__Secure-veriworkly-auth.session_token",
  "veriworkly-auth.session_token",
];

const GUEST_COOKIE_NAME = "veriworkly-guest-mode";

function isPublicPlatformPath(path: string) {
  return publicPlatformPaths.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

function hasPortfolioSessionCookie(request: NextRequest) {
  return SESSION_COOKIE_NAMES.some((cookieName) => Boolean(request.cookies.get(cookieName)?.value));
}

function hasPortfolioGuestCookie(request: NextRequest) {
  return request.cookies.get(GUEST_COOKIE_NAME)?.value === "true";
}

// A precise "is this a static file request" check: only the final path
// segment ending in a dot-extension counts, so a route or username that
// merely contains a literal dot elsewhere (e.g. deeper in the path) doesn't
// get misclassified as a static asset and skip the auth gate below.
export function looksLikeStaticAssetPath(path: string) {
  const lastSegment = path.split("/").pop() ?? "";
  return /\.[a-zA-Z0-9]+$/.test(lastSegment);
}

/** Platform files a published site must not serve. */
export const PLATFORM_ONLY_FILES = new Set([
  "/llms.txt",
  "/llms-full.txt",
  "/pricing.md",
  "/.well-known/agent.json",
]);

/** The published site a host belongs to (alice.veriworkly.com is "alice"), or null. */
export function publishedSiteName(hostname: string) {
  if (hostname.endsWith(".veriworkly.com")) return hostname.replace(".veriworkly.com", "");
  if (hostname.endsWith(".localhost")) return hostname.replace(".localhost", "");

  return null;
}

export default function proxy(request: NextRequest) {
  const hostname = (request.headers.get("host") ?? "").split(":")[0];

  const path = request.nextUrl.pathname;
  const isPlatformHost =
    hostname === PLATFORM_HOST || hostname === "localhost" || hostname === "portfolio.localhost";

  if (
    isPlatformHost &&
    !isPublicPlatformPath(path) &&
    !path.startsWith("/api") &&
    !looksLikeStaticAssetPath(path)
  ) {
    const hasSession = hasPortfolioSessionCookie(request);
    const hasGuest = hasPortfolioGuestCookie(request);

    if (!hasSession && !hasGuest) {
      const loginUrl = `${siteConfig.links.app}/login`;

      return NextResponse.redirect(`${loginUrl}?callbackURL=${encodeURIComponent(request.url)}`);
    }
  }

  const username = isPlatformHost ? null : publishedSiteName(hostname);

  // A published site answers for itself: its own robots and sitemap, and none of the platform's
  // machine-readable files, which describe portfolio.veriworkly.com, not this person (T-4).
  if (username) {
    if (path === "/robots.txt" || path === "/sitemap.xml")
      return NextResponse.rewrite(new URL(`/portfolios/${username}${path}`, request.url));
    if (PLATFORM_ONLY_FILES.has(path)) return new NextResponse("Not found", { status: 404 });
  }

  if (path.startsWith("/_next") || path.startsWith("/api") || looksLikeStaticAssetPath(path))
    return NextResponse.next();

  if (isPlatformHost) {
    const match = path.match(/^\/(?:user|portfolio)\/([^/]+)(.*)$/);

    return match
      ? NextResponse.rewrite(new URL(`/portfolios/${match[1]}${match[2]}`, request.url))
      : NextResponse.next();
  }

  return username
    ? NextResponse.rewrite(new URL(`/portfolios/${username}${path}`, request.url))
    : NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
