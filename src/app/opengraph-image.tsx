import { company } from "@/data/company";
import { getHost } from "@/lib/get-host";
import { geistFonts } from "@/lib/og-fonts";
import { ImageResponse } from "next/og";

export const alt = "The domain name, parked by Kardashev Catalyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
	const host = await getHost();
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: 88,
				background: "#fafafa",
				color: "#171717",
				fontFamily: "Geist",
			}}
		>
			<div
				style={{
					display: "flex",
					fontSize: 28,
					letterSpacing: 4,
					textTransform: "uppercase",
					color: "#737373",
				}}
			>
				Parked domain
			</div>
			<div
				style={{
					display: "flex",
					fontSize: host.name.length > 16 ? 92 : 108,
					fontWeight: 700,
					letterSpacing: -3,
				}}
			>
				{host.name}
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					fontSize: 30,
					color: "#525252",
				}}
			>
				<span>{company.name}</span>
				<span>{new URL(company.url).hostname}</span>
			</div>
		</div>,
		{ ...size, fonts: await geistFonts() },
	);
}
