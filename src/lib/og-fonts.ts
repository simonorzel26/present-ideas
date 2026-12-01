import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Geist, as on the page; ImageResponse's built-in font has no bold. Files from Google Fonts (OFL).
export async function geistFonts() {
	const [regular, bold] = await Promise.all([
		readFile(join(process.cwd(), "src/assets/Geist-Regular.ttf")),
		readFile(join(process.cwd(), "src/assets/Geist-Bold.ttf")),
	]);
	return [
		{
			name: "Geist",
			data: regular,
			weight: 400 as const,
			style: "normal" as const,
		},
		{
			name: "Geist",
			data: bold,
			weight: 700 as const,
			style: "normal" as const,
		},
	];
}
