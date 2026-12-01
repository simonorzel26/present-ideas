import { INDEXNOW_KEY } from "@/data/domains";
import { resolveHost } from "@/lib/host";
import { type NextRequest, NextResponse } from "next/server";

const INDEXNOW_KEY_PATH = `/${INDEXNOW_KEY}.txt`;

// What the park page serves. Every other path goes home, so links from a domain's past life
// still land on a real page.
const SERVED_PATHS = new Set([
	"/",
	"/robots.txt",
	"/sitemap.xml",
	"/opengraph-image",
	"/icon",
	"/apple-icon",
	INDEXNOW_KEY_PATH,
]);
const SERVED_PREFIXES = ["/_next/", "/icons/"] as const;

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;
	const host = resolveHost(
		request.headers.get("host") ?? "",
		request.headers.get("x-forwarded-proto"),
	);

	// The domain answers on apex and www; only the canonical one should collect links and crawls.
	if (host.kind === "parked" && !host.isCanonical) {
		return NextResponse.redirect(new URL(pathname, host.origin), 308);
	}
	if (pathname === INDEXNOW_KEY_PATH) {
		return new NextResponse(INDEXNOW_KEY, {
			headers: { "content-type": "text/plain; charset=utf-8" },
		});
	}
	// Browsers and some crawlers ask for /favicon.ico without reading the page's icon link.
	if (pathname === "/favicon.ico") {
		return NextResponse.rewrite(new URL("/icon", request.url));
	}
	if (
		SERVED_PATHS.has(pathname) ||
		SERVED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
	) {
		return NextResponse.next();
	}
	return NextResponse.redirect(new URL("/", request.url), 308);
}
