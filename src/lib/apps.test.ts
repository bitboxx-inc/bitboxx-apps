import { describe, it, expect } from 'vitest';
import { apps, appSlug, findApp } from './apps';

// 予約済みのパス。アプリの slug と重なると、どちらかのページが書き出されない。
const RESERVED = ['privacy-policy', 'terms-of-service', 'app-ads.txt', '404', 'index'];

// 公開済みの URL。ストアやリダイレクト用リポジトリから参照されているので変えない（URL は凍結）。
const PUBLISHED = ['odd-or-even', '6749750301', 'copypa-gohan'];

describe('apps データ', () => {
	it('App Store の ID が重複していない', () => {
		const ids = apps.map((a) => a.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('slug が重複せず、予約済みのパスと重ならない', () => {
		const slugs = apps.map(appSlug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const s of slugs) expect(RESERVED).not.toContain(s);
	});

	it('公開済みの URL がすべて残っている', () => {
		const slugs = apps.map(appSlug);
		for (const p of PUBLISHED) expect(slugs).toContain(p);
	});

	it('slug で引ける。path を持つアプリは ID では引けない', () => {
		for (const a of apps) expect(findApp(appSlug(a))).toBe(a);
		expect(findApp('6740538794')).toBeUndefined();
		expect(findApp('no-such-app')).toBeUndefined();
	});
});

describe('アプリごとの説明', () => {
	it('説明・要約・本文が空でなく、ほかのアプリと同じ文を使っていない', () => {
		for (const a of apps) {
			expect(a.description.length).toBeGreaterThan(10);
			expect(a.summary.length).toBeGreaterThan(40);
			expect(a.story.length).toBeGreaterThanOrEqual(2);
		}
		const texts = apps.flatMap((a) => [a.description, a.summary, ...a.story]);
		expect(new Set(texts).size).toBe(texts.length);
	});

	it('公開日が YYYY.MM.DD で入っている', () => {
		for (const a of apps) expect(a.released).toMatch(/^\d{4}\.\d{2}\.\d{2}$/);
	});

	it('申告（対象年齢・データの収集）が埋まっている', () => {
		for (const a of apps) {
			expect(['ALL', 'R13', 'R18']).toContain(a.targetAge);
			expect(a.collectingData.length).toBeGreaterThan(0);
		}
	});

	it('アイコンとスクリーンショットのファイルがある', () => {
		const files = new Set(Object.keys(import.meta.glob('/static/app/**/*')));
		for (const a of apps) {
			expect(files).toContain(`/static${a.icon}`);
			for (const img of a.images) expect(files).toContain(`/static${img.src}`);
		}
	});
});
