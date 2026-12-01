import { getHost } from "@/lib/get-host";
import type { MetadataRoute } from "next";

// Each domain has one page: its home. No lastModified, since nothing on it has a real date.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const host = await getHost();
	return host.kind === "parked"
		? [{ url: `${host.origin}/`, changeFrequency: "yearly", priority: 1 }]
		: [];
}
