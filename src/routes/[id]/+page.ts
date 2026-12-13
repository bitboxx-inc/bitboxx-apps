import { error } from '@sveltejs/kit';
import { apps, appSlug, findApp } from '$lib/apps';
import type { EntryGenerator, PageLoad } from './$types';

// データにある全アプリのページを、リンクの有無に関係なく書き出す。
// URL は公開済みのもの（path があれば path、無ければ App Store の ID）で凍結する。
export const entries: EntryGenerator = () => apps.map((app) => ({ id: appSlug(app) }));

export const load: PageLoad = ({ params }) => {
	const app = findApp(params.id);
	if (!app) error(404, 'アプリが見つかりません');
	return { app };
};
