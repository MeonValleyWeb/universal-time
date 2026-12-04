import assert from 'node:assert/strict';
import test from 'node:test';
import { chapterSources, historyChapters, historyReadingMinutes, historySources, historyTimeline } from '../src/lib/time-history.ts';
import { timeGuides } from '../src/lib/guides.ts';

test('the connected history has valid chapter anchors, citations and chronological references', () => {
	const slugs = new Set(historyChapters.map((chapter) => chapter.slug));
	assert.equal(slugs.size, historyChapters.length);
	for (const chapter of historyChapters) {
		const anchors = new Set(chapter.sections.map((section) => section.id));
		assert.equal(anchors.size, chapter.sections.length);
		assert.ok(historyReadingMinutes(chapter) > 0);
		assert.ok(chapterSources(chapter).length > 0);
		for (const section of chapter.sections) {
			assert.match(section.id, /^[a-z0-9-]+$/);
			assert.ok(section.paragraphs.every((paragraph) => paragraph.trim().length));
			for (const id of section.sources) assert.ok(historySources[id], `Unknown source ${id}`);
		}
	}
	for (let index = 0; index < historyTimeline.length; index++) {
		assert.ok(slugs.has(historyTimeline[index].chapter));
		if (index) assert.ok(historyTimeline[index - 1].year <= historyTimeline[index].year);
	}
});

test('the new history preserves the existing short-guide entry points', () => {
	for (const slug of ['history-of-timekeeping', 'who-invented-time-zones', 'international-meridian-conference-1884', 'how-do-atomic-clocks-work']) {
		assert.ok(timeGuides.some((guide) => guide.slug === slug));
	}
	for (const source of Object.values(historySources)) assert.equal(new URL(source.url).protocol, 'https:');
});
