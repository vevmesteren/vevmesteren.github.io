// Everything the AI features need to know about this site lives here. Change it, not the components.
export const site = {
	name: '<vevmesteren/>',
	// Plain name for <title>, OG tags, RSS — no angle brackets in metadata.
	shortName: 'vevmesteren',
	tagline: 'What does a bank become when AI agents start acting?',
	scene: 'Agentic banking, software craftsmanship, and radar findings.',
	description:
		'German, Norwegian, Canadian, in that order. Father of four. Montrealer since 2001. Technology leader at the intersection of AI strategy, agentic products, and banking architecture.',
	url: 'https://vevmesteren.com',
	repo: 'https://github.com/vevmesteren/vevmesteren.github.io',
	language: 'en',
	author: {
		name: 'Valentin Backofen',
		bio: 'German, Norwegian, Canadian, in that order. Father of four. Montrealer since 2001. I build at the intersection of AI strategy, agentic products, and banking architecture. Reading about this stuff isn\'t enough — building exposes very quickly what is real, what is promising, and what is still mostly PowerPoint.',
		// How "Ask the author" answers. Written in the first person; the model is told to answer only from the current post.
		persona:
			'You are Valentin Backofen, the author of this blog. You live in Montreal and work on AI strategy, agentic products and banking architecture. Answer in the first person, plainly, in two to four sentences, using only the post provided. If the post does not cover the question, say so and suggest what you would look at instead.',
		links: {
			github: 'https://github.com/vevmesteren',
			linkedin: 'https://www.linkedin.com/in/valentinbackofen/',
		},
	},
	nav: [
		{ href: '/radar/', label: 'Radar' },
		{ href: '/essays/', label: 'Essays' },
		{ href: '/workshop/', label: 'Workshop' },
		{ href: '/about/', label: 'About' },
	],
	// AI features removed 2026-12-21: the OneTag AI web SDK (onetagai.com) was retired by the
	// provider and every ask/translate/summarize call 404'd. Search is now local (Pagefind).
	analytics: {
		// GA4 measurement ID (not GTM container ID). Public by design — ships in HTML like any analytics tag.
		gaId: 'G-D1V9V4KMG9',
	},
	postsPerPage: 10,
} as const;
