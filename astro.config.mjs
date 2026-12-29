// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://lefos13.github.io',
	base: '/portfolio-template',
	integrations: [mdx(), sitemap()],
	// Renamed project pages
	redirects: {
		'/projects/team-management': '/portfolio-template/projects/mgteam',
		'/projects/share-the-ride': '/portfolio-template/projects/ouride',
	},
});
