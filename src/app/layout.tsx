import "./globals.css";

import { getDomain } from "@/lib/domain";
import type { Metadata, Viewport } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const domain = await getDomain();
	return {
		title: domain,
		description:
			"This domain is parked. Here are the sites run by Kardashev Catalyst.",
	};
}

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
			<body>{children}</body>
		</html>
	);
}
