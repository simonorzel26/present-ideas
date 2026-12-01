import { parkedDomains } from "@/data/domains";

// One deployment serves every parked domain, so everything per domain is derived from the Host header.
export type Host =
	| {
			kind: "parked";
			name: string;
			origin: string;
			// False when the request came in on the other of apex and www.
			isCanonical: boolean;
			googleSiteVerification: string;
	  }
	// Any host not in the list (a vercel.app alias, localhost): shown, never indexed.
	| { kind: "unlisted"; name: string; origin: string };

const FALLBACK_NAME = "Parked domain";

const stripWww = (hostname: string): string =>
	hostname.startsWith("www.") ? hostname.slice("www.".length) : hostname;

export function resolveHost(hostHeader: string, proto: string | null): Host {
	const url = URL.canParse(`http://${hostHeader}`)
		? new URL(`http://${hostHeader}`)
		: null;
	const name = stripWww(url?.hostname ?? "");
	const parked = parkedDomains.find(
		(domain) => stripWww(new URL(domain.origin).hostname) === name,
	);
	if (parked) {
		return {
			kind: "parked",
			name,
			origin: parked.origin,
			isCanonical: url?.hostname === new URL(parked.origin).hostname,
			googleSiteVerification: parked.googleSiteVerification,
		};
	}
	const scheme = proto === "http" ? "http" : "https";
	return {
		kind: "unlisted",
		name: name === "" || name === "localhost" ? FALLBACK_NAME : name,
		origin: url ? `${scheme}://${url.host}` : "https://localhost",
	};
}
