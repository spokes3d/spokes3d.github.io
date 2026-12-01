// Writes src/data/gallery.json: the public studies of the SPOKES3D gallery (spokes3d/gallery), as
// cards for the theme's GalleryGrid, newest first. Read from the gallery repository and the
// deployed gallery site; run before every build (deploy.yml) and daily, so new studies show up
// without editing this site. Without network access the committed file is kept.
import { readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const REPO = 'https://raw.githubusercontent.com/spokes3d/gallery/devel';
const SITE = 'https://spokes3d.github.io';
const BASE = '/gallery';
const OUT = new URL('../src/data/gallery.json', import.meta.url);
// gallery-tools' KINDS
const KINDS = {
	verification: 'Verification',
	method: 'Method',
	example: 'Example',
	benchmark: 'Benchmark',
	result: 'Result',
};

async function get(path) {
	const response = await fetch(`${REPO}/${path}`);
	if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
	return response.text();
}

/** The title and summary of a study, as gallery-tools reads them (study.py's docstring, study.yml). */
function describe(meta, code) {
	const docstring = code.match(/^\s*(?:[rR]?"""([\s\S]*?)"""|[rR]?'''([\s\S]*?)''')/);
	const text = (docstring?.[1] ?? docstring?.[2] ?? '').trim();
	const [first, ...rest] = text.split('\n');
	const title = String(meta.title || first.trim().replace(/\.$/, ''));
	let summary = meta.summary ? String(meta.summary) : '';
	if (!summary) {
		const lead = rest.join('\n').trim().split('\n\n')[0].replace(/\n/g, ' ');
		summary = lead ? lead.split('. ')[0] : title;
	}
	return { title, summary: summary.trim() };
}

/** The front figure of a study on the deployed gallery: the web figure, else its picture. */
async function thumbnail(slug, figure) {
	for (const [name, kind] of [
		[`plot-${figure}.plotly.json`, 'plotly'],
		[`plot-${figure}.png`, 'png'],
	]) {
		const src = `${BASE}/studies/${slug}/${name}`;
		try {
			const response = await fetch(`${SITE}${src}`, { method: 'HEAD' });
			if (response.ok) return { kind, src };
		} catch {
			return { kind: 'plotly', src }; // site not reachable: the gallery writes web figures
		}
	}
	return null;
}

async function study(stem) {
	const [meta, code] = await Promise.all([
		get(`studies/${stem}/study.yml`).then((t) => parse(t) ?? {}),
		get(`studies/${stem}/study.py`),
	]);
	const match = stem.match(/^(\d+)[_-](.*)$/);
	const slug = (match ? match[2] : stem).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
	const front = Number.isInteger(meta.front_figure) ? meta.front_figure : 1;
	const { title, summary } = describe(meta, code);
	return {
		order: match ? Number(match[1]) : 0,
		title,
		summary: `${KINDS[meta.kind] ?? meta.kind ?? 'Study'}. ${summary}`,
		href: `${BASE}/studies/${slug}/`,
		group: '',
		kind: String(meta.kind ?? ''),
		thumbnail: meta.stub ? null : await thumbnail(slug, front),
		placeholder: meta.stub ? 'in development' : 'no figure',
	};
}

try {
	const { studies } = JSON.parse(await get('.gallery-export.json'));
	const items = (await Promise.all(studies.map(study))).sort((a, b) => b.order - a.order);
	await writeFile(OUT, `${JSON.stringify(items, null, '\t')}\n`);
	console.log(`[gallery] ${items.length} public studies -> src/data/gallery.json`);
} catch (error) {
	const kept = await readFile(OUT, 'utf8').then(() => 'kept the committed file', () => 'no file');
	console.warn(`[gallery] could not read the gallery (${error.message}); ${kept}`);
}
