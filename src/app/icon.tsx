import { getHost } from "@/lib/get-host";
import { monogram } from "@/lib/monogram";

// A multiple of 48 px, as Google asks for search-result favicons.
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default async function Icon() {
	const host = await getHost();
	return monogram(host.name, size.width, true);
}
