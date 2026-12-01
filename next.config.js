/** @type {import("next").NextConfig} */
// Redirects (other paths to /, www to apex) live in src/middleware.ts, next to the host lookup.
const config = {
	poweredByHeader: false,
};

export default config;
