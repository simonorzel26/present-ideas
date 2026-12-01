import { company } from "@/data/company";
import { type Site, sites } from "@/data/sites";
import { getHost } from "@/lib/get-host";

function SiteIcon({ site }: { site: Site }) {
	return site.icon ? (
		<img className="card-icon" src={site.icon} alt="" width={44} height={44} />
	) : (
		<span className="card-icon card-monogram" aria-hidden="true">
			{site.name.charAt(0)}
		</span>
	);
}

// The title's link stretches over the card, so the whole card is the link (one link per card).
// The company's own card spans the row, so the six apps sit in even pairs below it.
function SiteCard({ site }: { site: Site }) {
	return (
		<li className={site.href === company.url ? "card card-wide" : "card"}>
			<SiteIcon site={site} />
			<div className="card-body">
				<a className="card-link" href={site.href}>
					{site.name}
				</a>
				<p className="card-line">{site.line}</p>
				<p className="card-host">{new URL(site.href).hostname}</p>
			</div>
			<svg
				className="card-chevron"
				viewBox="0 0 16 16"
				width="16"
				height="16"
				aria-hidden="true"
			>
				<path
					d="M6 3.5 10.5 8 6 12.5"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</li>
	);
}

export default async function Home() {
	const host = await getHost();
	const organizationId = `${company.url}/#organization`;
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": organizationId,
				name: company.legalName,
				alternateName: company.name,
				url: company.url,
				address: { "@type": "PostalAddress", ...company.address },
			},
			{
				"@type": "WebSite",
				"@id": `${host.origin}/#website`,
				url: `${host.origin}/`,
				name: host.name,
				inLanguage: "en",
				publisher: { "@id": organizationId },
			},
		],
	};

	return (
		<div className="page">
			<main>
				<header className="hero">
					<h1>{host.name}</h1>
					<p className="lead">This domain is parked.</p>
					<p className="note">
						Kardashev Catalyst UG, a small software company in Cologne, keeps it
						here. These are the sites we run.
					</p>
				</header>

				<section aria-labelledby="sites-heading">
					<h2 id="sites-heading" className="caption">
						Sites by {company.name}
					</h2>
					<ul className="cards">
						{sites.map((site) => (
							<SiteCard key={site.href} site={site} />
						))}
					</ul>
				</section>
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
