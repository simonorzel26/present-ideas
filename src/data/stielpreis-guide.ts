// The one page of stielpreis.de's past life that stays up next to the park page: it ranked in
// Google for "mwst blumen" (Search Console, 4 Nov to 1 Dec 2026). Text from the old app's guide
// (stielpreis repo, content/ratgeber/umsatzsteuer-hochzeitsfloristik.md); the body is in src/content.
export const stielpreisGuide = {
	// Only this host serves the guide; every other host redirects the path home.
	hostName: "stielpreis.de",
	path: "/ratgeber/umsatzsteuer-hochzeitsfloristik",
	title:
		"Mehrwertsteuer auf Blumen: 7 oder 19 Prozent in der Hochzeitsfloristik",
	// The old app's <title>.
	metaTitle: "Mehrwertsteuer auf Blumen: 7 oder 19 %",
	description:
		"Mehrwertsteuer auf Blumen in der Hochzeitsfloristik: frische Sträuße 7 %, Trockenblumen, Dekorieren, Aufbau und Verleih 19 %. Mit Tabelle und Beispielrechnung.",
	published: "2026-10-29",
	modified: "2026-10-29",
	faq: [
		{
			q: "Wie hoch ist die Mehrwertsteuer auf Blumen?",
			a: "Auf frische Schnittblumen, frisches Grün und daraus gebundene Sträuße sind es 7 % (§ 12 Abs. 2 Nr. 1 UStG mit Anlage 2 Nr. 8 und 9). Trockenblumen-Sträuße, Dekorieren, Aufbau und Verleih laufen mit 19 %.",
		},
		{
			q: "Welcher Steuersatz gilt für einen Brautstrauß?",
			a: "Ein Brautstrauß aus frischen Blumen und frischem Grün, als fertiges Stück übergeben, ist eine Lieferung zu 7 % (§ 12 Abs. 2 Nr. 1 UStG mit Anlage 2 Nr. 8 und 9). Die Zeit fürs Binden gehört dazu.",
		},
		{
			q: "Gelten 7 % auch für Trockenblumen?",
			a: "Nein. Anlage 2 Nr. 8 und 9 nennen Blumen und Grün nur, wenn sie frisch sind. Ein Strauß nur aus getrockneten, gebleichten oder gefärbten Blumen kostet nach dieser Lesart des Wortlauts 19 %.",
		},
		{
			q: "Welcher Satz gilt für Dekorieren und Aufbau vor Ort?",
			a: "19 %. Dekorieren und Aufbau sind sonstige Leistungen, und der ermäßigte Satz gilt nur für die in § 12 Abs. 2 genannten Umsätze. Wo bei Deko, die erst vor Ort entsteht, die Grenze liegt, klärst du mit deiner Steuerberatung.",
		},
		{
			q: "Gelten für Verleih von Vasen und Bögen 7 oder 19 %?",
			a: "19 %. Die Vermietung ist nur ermäßigt, wenn der gemietete Gegenstand in Anlage 2 steht. Vasen, Ständer und Bögen stehen dort nicht.",
		},
		{
			q: "Hängt der Steuersatz von der Größe meines Betriebs ab?",
			a: "Nein. Die Größe entscheidet nur, ob du Umsatzsteuer überhaupt berechnest: Kleinunternehmerinnen nach § 19 UStG tun das nicht. Wer Steuer berechnet, wendet dieselben 7 und 19 %.",
		},
	],
} as const;
