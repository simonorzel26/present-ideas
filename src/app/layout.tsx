import "./globals.css";

import type { Metadata, Viewport } from "next";
import Script from "next/script";

export const metadata: Metadata = {
	title: "Present Ideas",
	description:
		"Present Ideas is parked and no longer updated. Here are the other sites its owner runs.",
	alternates: { canonical: "https://present-ideas.com" },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body>
				{children}
				<Script
					defer
					data-domain="present-ideas.com"
					src="https://t.ngtly.com/js/script.js"
				/>
			</body>
		</html>
	);
}
