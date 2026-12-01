export type Site = {
	name: string;
	line: string;
	href: string;
	// The site's own app icon, copied into public/icons. Null where the site has none of its own:
	// the card shows the initial.
	icon: `/icons/${string}.png` | null;
};

export const sites = [
	{
		name: "Kardashev Catalyst",
		line: "The company behind the apps.",
		href: "https://kardashevcatalyst.com",
		icon: "/icons/kardashev.png",
	},
	{
		name: "Us2",
		line: "A daily question for couples.",
		href: "https://wirzwei.app/en",
		icon: "/icons/us2.png",
	},
	{
		name: "Your Word",
		line: "A Bible verse each morning.",
		href: "https://your-word.app/en",
		icon: "/icons/yourword.png",
	},
	{
		name: "Klarer Kopf / Clear Head",
		line: "Drink less.",
		href: "https://klarerkopf.kardashevcatalyst.com/en",
		icon: "/icons/klarerkopf.png",
	},
	{
		name: "Self Care",
		line: "A virtual pet for self-care.",
		href: "https://selfcare.kardashevcatalyst.com/en",
		icon: "/icons/selfcare.png",
	},
	{
		name: "Mitts",
		line: "Hockey stickhandling drills for Meta Quest.",
		href: "https://mitts.kardashevcatalyst.com",
		icon: "/icons/mitts.png",
	},
	{
		name: "nisd2.eu",
		line: "NIS2 compliance for companies.",
		href: "https://nisd2.eu/en",
		icon: "/icons/nisd2.png",
	},
	{
		name: "Wie viel Regen",
		line: "Rain gauge for garden and field, in German only.",
		href: "https://wievielregen.kardashevcatalyst.com",
		icon: "/icons/wievielregen.png",
	},
] as const satisfies readonly Site[];
