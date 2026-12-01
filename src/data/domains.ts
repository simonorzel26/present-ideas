export type ParkedDomain = {
	// The one URL search engines should index. Vercel serves present-ideas.com on www (the apex
	// redirects there); the others answer on both, and the apex is the one we keep.
	origin: `https://${string}`;
	// Content of the google-site-verification meta tag for this origin's URL-prefix property in
	// Search Console (Site Verification API, META method). Public by design: it is served in the page.
	googleSiteVerification: string;
};

export const parkedDomains = [
	{
		origin: "https://www.present-ideas.com",
		googleSiteVerification: "WkU6B0NHHRrFf8tlDrOCP4pMvB9dGyc1c4PIUm4ovT4",
	},
	{
		origin: "https://stielpreis.de",
		googleSiteVerification: "y1fHlQtYpLcJWwk5fDRZHtzISKDFqkibTuyno1dw8y8",
	},
	{
		origin: "https://autoformfillai.com",
		googleSiteVerification: "KdolNDWWsiTtfuztZLlZUB3fAMtaLSxsfh4xpTWwQwA",
	},
	{
		origin: "https://shiningparty.com",
		googleSiteVerification: "HMZ71DaCUmfOJZmx0AFHH1US2hU42QNDj4jxWx5UbUY",
	},
	{
		origin: "https://adfree-recipe.com",
		googleSiteVerification: "GSo1JoTZNyRWutmXVRtJJsqW-ZKJvUiLvhH3Xb5V46Y",
	},
] as const satisfies readonly ParkedDomain[];

// One IndexNow key for every domain, served at /<key>.txt on each. Public by design: Bing reads it
// to confirm that whoever submits URLs controls the host.
export const INDEXNOW_KEY = "244aae137b569b41c656880f533b552b";
