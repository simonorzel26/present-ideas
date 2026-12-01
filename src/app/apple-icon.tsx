import { getHost } from "@/lib/get-host";
import { monogram } from "@/lib/monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Square: iOS rounds the corners itself.
export default async function AppleIcon() {
	const host = await getHost();
	return monogram(host.name, size.width, false);
}
