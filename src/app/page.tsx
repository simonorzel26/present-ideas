import { getDomain } from "@/lib/domain";

const sites = [
	{
		name: "Kardashev Catalyst",
		line: "The company behind the apps.",
		href: "https://kardashevcatalyst.com",
	},
	{
		name: "Us2",
		line: "A daily question for couples.",
		href: "https://wirzwei.app/en",
	},
	{
		name: "Your Word",
		line: "A Bible verse each morning.",
		href: "https://your-word.app/en",
	},
	{
		name: "Klarer Kopf / Clear Head",
		line: "Drink less.",
		href: "https://klarerkopf.kardashevcatalyst.com/en",
	},
	{
		name: "Self Care",
		line: "A virtual pet for self-care.",
		href: "https://selfcare.kardashevcatalyst.com/en",
	},
	{
		name: "Mitts",
		line: "Hockey stickhandling drills for Meta Quest.",
		href: "https://mitts.kardashevcatalyst.com",
	},
	{
		name: "nisd2.eu",
		line: "NIS2 compliance for companies.",
		href: "https://nisd2.eu/en",
	},
] as const;

export default async function Home() {
	const domain = await getDomain();
	return (
		<main>
			<h1>{domain}</h1>
			<p className="lead">This domain is parked.</p>
			<h2>Other sites by Kardashev Catalyst</h2>
			<ul>
				{sites.map((site) => (
					<li key={site.href}>
						<a href={site.href}>{site.name}</a>
						<p>{site.line}</p>
					</li>
				))}
			</ul>
		</main>
	);
}
