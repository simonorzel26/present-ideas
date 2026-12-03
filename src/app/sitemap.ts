import { stielpreisGuide } from "@/data/stielpreis-guide";
import { getHost } from "@/lib/get-host";
import type { MetadataRoute } from "next";

// Each domain has one page: its home. No lastModified, since nothing on it has a real date.
// stielpreis.de also keeps its VAT guide, which has a real date.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const host = await getHost();
	if (host.kind !== "parked") return [];
	const home = {
		url: `${host.origin}/`,
		changeFrequency: "yearly",
		priority: 1,
	} as const;
	return host.name === stielpreisGuide.hostName
		? [
				home,
				{
					url: `${host.origin}${stielpreisGuide.path}`,
					lastModified: stielpreisGuide.modified,
					changeFrequency: "yearly",
					priority: 0.5,
				},
			]
		: [home];
}
