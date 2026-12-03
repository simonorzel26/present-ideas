import { readFile } from "node:fs/promises";
import path from "node:path";
import { company } from "@/data/company";
import { stielpreisGuide as guide } from "@/data/stielpreis-guide";
import { getHost } from "@/lib/get-host";
import { marked } from "marked";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// The middleware only lets stielpreis.de through; this keeps the page from rendering anywhere else.
async function getGuideHost() {
	const host = await getHost();
	return host.kind === "parked" && host.name === guide.hostName ? host : null;
}

const formatDay = (isoDay: string) =>
	new Intl.DateTimeFormat("de-DE", {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(new Date(isoDay));

export async function generateMetadata(): Promise<Metadata> {
	const host = await getGuideHost();
	if (!host) return {};
	const url = `${host.origin}${guide.path}`;
	return {
		title: guide.metaTitle,
		description: guide.description,
		alternates: { canonical: url },
		robots: { index: true, follow: true },
		openGraph: {
			type: "article",
			url,
			siteName: host.name,
			title: guide.title,
			description: guide.description,
			locale: "de_DE",
			publishedTime: guide.published,
			modifiedTime: guide.modified,
		},
		twitter: {
			card: "summary_large_image",
			title: guide.title,
			description: guide.description,
		},
	};
}

export default async function Guide() {
	const host = await getGuideHost();
	if (!host) notFound();

	const markdown = await readFile(
		path.join(process.cwd(), "src/content/umsatzsteuer-hochzeitsfloristik.md"),
		"utf8",
	);
	const html = await marked.parse(markdown, { gfm: true });
	const url = `${host.origin}${guide.path}`;
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Article",
				headline: guide.title,
				description: guide.description,
				datePublished: guide.published,
				dateModified: guide.modified,
				inLanguage: "de-DE",
				mainEntityOfPage: url,
				publisher: { "@type": "Organization", name: company.legalName },
			},
			{
				"@type": "FAQPage",
				mainEntity: guide.faq.map(({ q, a }) => ({
					"@type": "Question",
					name: q,
					acceptedAnswer: { "@type": "Answer", text: a },
				})),
			},
		],
	};

	return (
		<div className="page">
			<main>
				<article lang="de" className="article">
					<header className="hero">
						<h1>{guide.title}</h1>
						<p className="lead">{guide.description}</p>
						<p className="note">Stand {formatDay(guide.modified)}</p>
					</header>

					<div
						className="prose"
						// biome-ignore lint/security/noDangerouslySetInnerHtml: our own markdown file, parsed at request time
						dangerouslySetInnerHTML={{ __html: html }}
					/>

					<section className="prose" aria-labelledby="faq-heading">
						<h2 id="faq-heading">Häufige Fragen</h2>
						<dl>
							{guide.faq.map(({ q, a }) => (
								<div key={q}>
									<dt>{q}</dt>
									<dd>{a}</dd>
								</div>
							))}
						</dl>
					</section>

					<p className="back">
						<a href="/">{host.name}</a>
					</p>
				</article>
			</main>

			<footer className="footer">
				<span>
					© {new Date().getFullYear()} {company.legalName}
				</span>
				<nav aria-label="Company">
					<a href={company.url}>{new URL(company.url).hostname}</a>
					<a href={company.imprint} lang="de">
						Impressum
					</a>
				</nav>
			</footer>

			<script
				type="application/ld+json"
				// Escape "<" so no value can close the script tag early.
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD from our own constants
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
				}}
			/>
		</div>
	);
}
