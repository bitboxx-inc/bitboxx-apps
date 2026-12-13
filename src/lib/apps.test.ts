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
