import { getHost } from "@/lib/get-host";
import type { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
	const host = await getHost();
	return host.kind === "parked"
		? {
				rules: { userAgent: "*", allow: "/" },
				sitemap: `${host.origin}/sitemap.xml`,
			}
		: { rules: { userAgent: "*", disallow: "/" } };
}
