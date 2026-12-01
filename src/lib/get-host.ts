import { headers } from "next/headers";
import { type Host, resolveHost } from "./host";

export async function getHost(): Promise<Host> {
	const requestHeaders = await headers();
	return resolveHost(
		requestHeaders.get("host") ?? "",
		requestHeaders.get("x-forwarded-proto"),
	);
}
