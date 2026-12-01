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
		'SPOKES3D: fully kinetic 3D simulations of the rotating ionization zones (spokes) in magnetron discharges.',
	nav: [
		{ label: 'News', link: '/news/' },
		{ label: 'Background', link: '/background/spokes/' },
		{ label: 'Code', link: '/code/' },
		{ label: 'Publications', link: '/publications/' },
		{ label: 'Gallery', link: 'https://spokes3d.github.io/gallery/' },
	],
	sidebar: [
		{ label: 'Overview', link: '/' },
		{ label: 'News', slug: 'news' },
		{ label: 'Background', items: [{ autogenerate: { directory: 'background' } }] },
		{ label: 'Code', slug: 'code' },
		{ label: 'Publications', slug: 'publications' },
		{ label: 'Gallery', link: 'https://spokes3d.github.io/gallery/' },
	],
	starlight: {
		social: [{ icon: 'github', label: 'GitHub', href: github }],
		editLink: { baseUrl: `${github}/spokes3d.github.io/edit/main/` },
	},
	astro: {
		base: '/',
	},
});
