import { headers } from "next/headers";

const FALLBACK = "Parked domain";

// The same deployment serves many domains, so the heading comes from the request.
export async function getDomain(): Promise<string> {
	const host = (await headers()).get("host") ?? "";
	const name =
		host
			.split(":")[0]
			?.toLowerCase()
			.replace(/^www\./, "") ?? "";
	return name === "" || name === "localhost" ? FALLBACK : name;
}
