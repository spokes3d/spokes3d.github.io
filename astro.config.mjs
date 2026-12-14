// @ts-check
// The shared max-models setup (@max-models/starlight-theme), adapted to an organisation site: served
// at the root of spokes3d.github.io instead of under /<repo>/, from main, with edit links to the
// repository root (the theme assumes a docs/ folder).
import { defineDocs } from '@max-models/starlight-theme';

const github = 'https://github.com/spokes3d';

export default defineDocs({
	owner: 'spokes3d',
	repo: 'spokes3d.github.io',
	branch: 'main',
	title: 'spokes3d',
	description:
		'SPOKES3D: Simulations of Plasma spOKEs and inStabilities in 3D.',
	nav: [],
	sidebar: [
		{ label: 'Overview', link: '/' },
		{ label: 'Communications', link: '/communications/' },
	],
	starlight: {
		social: [{ icon: 'github', label: 'GitHub', href: github }],
		editLink: { baseUrl: `${github}/spokes3d.github.io/edit/main/` },
	},
	astro: {
		base: '/',
	},
});
