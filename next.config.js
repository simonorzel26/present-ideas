/** @type {import("next").NextConfig} */
const config = {
	// The site is parked: every path except the home page goes to it.
	async redirects() {
		return [
			{
				source: "/:path((?!_next/|favicon\\.ico$).+)",
				destination: "/",
				permanent: true,
			},
		];
	},
};

export default config;
