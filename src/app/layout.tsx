import "./globals.css";

import { company } from "@/data/company";
import { getHost } from "@/lib/get-host";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";

// The company site's typeface, so the page reads as part of kardashevcatalyst.com.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export async function generateMetadata(): Promise<Metadata> {
	const host = await getHost();
	const title = `${host.name} · Parked by ${company.name}`;
	const description = `${host.name} is parked by ${company.legalName}, a small software company in Cologne. Here are the apps and sites it runs.`;
	// Next.js prints this root URL without the slash; for a root URL that is the same address the sitemap lists.
	const home = `${host.origin}/`;
	return {
		metadataBase: new URL(host.origin),
		title,
		description,
		alternates: { canonical: home },
		robots:
			host.kind === "parked"
				? { index: true, follow: true }
				: { index: false, follow: true },
		openGraph: {
			type: "website",
			url: home,
			siteName: host.name,
			title,
			description,
			locale: "en",
		},
		twitter: { card: "summary_large_image", title, description },
		verification:
			host.kind === "parked"
				? { google: host.googleSiteVerification }
				: undefined,
	};
}

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
};

// English on every domain, the German ones too: the page names the domain and links to sites in English.
export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={geist.variable}>
			<body>{children}</body>
		</html>
	);
}
