import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readPage = (path) => readFile(new URL(`../dist/${path === '/' ? '' : `${path.slice(1)}/`}index.html`, import.meta.url), 'utf8');
const sitemap = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const pages = new Map(await Promise.all(paths.map(async (path) => [path, await readPage(path)])));
const converters = paths.filter((path) => path.startsWith('/convert/'));
assert.equal(converters.length, 100);

for (const path of converters) {
	const [, , from, to] = path.split('/');
	assert.ok(pages.get(`/time/${from}`).includes(`href="${path}"`), `Source city must link to ${path}`);
	assert.ok(pages.get(path).includes(`href="/time/${from}"`));
	assert.ok(pages.get(path).includes(`href="/time/${to}"`));
	assert.ok(pages.get(path).includes(`href="/convert/${to}/${from}"`), `${path} must link to its reverse`);
}

for (const [path, html] of pages) {
	if (path === '/' || path === '/meeting-planner' || path === '/time-zones' || path.startsWith('/time/') || path.startsWith('/convert/')) {
		assert.ok(!html.includes('&quot;initialNow&quot;'), `${path} must not embed a build-time current timestamp`);
		assert.ok(html.includes('Loading') || html.includes('--:--'), `${path} needs an honest live-time loading state`);
	}
}
assert.equal((pages.get('/').match(/href="\/time\//g) ?? []).length, 57, 'All 51 city links and 6 featured links remain server-rendered');

const historyPaths = paths.filter((path) => path.startsWith('/history-of-time/'));
if (historyPaths.length) {
	const historyIndex = pages.get('/history-of-time');
	assert.ok(historyIndex, 'History chapters must have an index');
	for (const path of historyPaths) {
		const html = pages.get(path);
		assert.ok(historyIndex.includes(`href="${path}"`), `History index must link to ${path}`);
		assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
		assert.ok(html.includes('application/ld+json'));
		const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
		for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]), `${path} links to missing anchor ${match[1]}`);
		for (const match of html.matchAll(/<a\b[^>]*href="(\/[^"#]*)(?:#[^"]*)?"/g)) assert.ok(pages.has(match[1]), `${path} has a broken page link ${match[1]}`);
		const image = html.match(/property="og:image" content="([^"]+)"/);
		assert.ok(image, `${path} needs a social image`);
		await readFile(new URL(`../dist${new URL(image[1]).pathname}`, import.meta.url));
	}
	console.log(`Verified ${historyPaths.length} history chapters, index links, source/section anchors and generated social images.`);
}
console.log(`Verified ${pages.size} pages: all 100 converters linked from source cities and back to city/reverse routes; current-time HTML has no build-time timestamp.`);
