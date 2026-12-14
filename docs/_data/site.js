// Site facts for the layouts, read from package.json & project.json when Eleventy runs.

import path from "node:path";

import {
	accentHex,
	buildSite,
	npmRelease,
} from "@allons-y/webc-patterns/project";
import { host } from "@allons-y/webc-oss-site";

export default async () => {
	const site = buildSite({
		packagePath: path.resolve(import.meta.dirname, "../../package.json"),
		projectPath: path.join(import.meta.dirname, "project.json"),
		host,
	});
	// The footer shows npm badges once the package has a release.
	return {
		...site,
		// The product's name as a wordmark, not the package's lowercase name: the hero, the logo's alt text & the page title use it.
		name: "Envoy",
		npmRelease: await npmRelease(site.packageName),
		badgeColor: accentHex(
			path.join(
				import.meta.dirname,
				"../content/assets/styles/project.css",
			),
		),
	};
};
