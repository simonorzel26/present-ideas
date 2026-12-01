import { ImageResponse } from "next/og";
import { geistFonts } from "./og-fonts";

// The domain's first letter on a dark tile: the favicon matches the heading on every domain.
export async function monogram(name: string, size: number, rounded: boolean) {
	const letter = name.charAt(0).toUpperCase();
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				background: "#171717",
				color: "#fafafa",
				borderRadius: rounded ? size * 0.22 : 0,
				fontFamily: "Geist",
				fontSize: size * 0.6,
				fontWeight: 700,
			}}
		>
			{letter}
		</div>,
		{ width: size, height: size, fonts: await geistFonts() },
	);
}
