// アプリのデータ。ページはすべてここから作る（一覧・アプリのページ・プライバシーポリシーの申告の表）。
//
// - id: App Store の ID。path: 公開済みの URL の末尾（あれば）。どちらも変えない（URL は凍結）。
// - targetAge / collectingData: アプリごとの申告。プライバシーポリシーの正本はこの申告で、
//   共通ページ（/privacy-policy）は章立てと体裁の骨格。値を変えるときは、ストアの申告と同時に直す。
// - 説明（description / summary / features）は、アプリごとに書く。共通の定型文で埋めない。
//   根拠は App Store の説明とスクリーンショット、アプリの repo（.work/ap04/design-notes.md の 3 章）。

export type Feature = { title: string; body: string };

export type Screenshot = { src: string; orientation: 'portrait' | 'landscape' };

export type App = {
	id: string;
	path?: string;
	name: string;
	/** 一覧と meta description に使う一文 */
	description: string;
	/** アプリのページの冒頭の段落 */
	summary: string;
	features: Feature[];
	icon: string;
	images: Screenshot[];
	category: string;
	minOs: string;
	devices: string;
	price: string;
	targetAge: 'ALL' | 'R13' | 'R18';
	collectingData: string;
	/** 申告を補う、このアプリに固有の事実（確かめたものだけ書く） */
	privacyNotes?: string[];
};

export const apps: App[] = [
	{
		id: '6740538794',
		path: 'odd-or-even', // 過去にリリースした際に設定したパスのため残しておく
		name: '奇数偶数どっち',
		description: '数字を入れて「判定する」を押すと、奇数か偶数かを大きな文字で表示します。',
		summary:
			'判定したい数字をテンキーで入力して「判定する」を押すと、その数が奇数か偶数かを、ふりがな付きの大きな文字で表示します。算数の答え合わせや、数字を使った占いの確認に。',
		features: [
			{
				title: 'テンキーだけの入力画面',
				body: '画面にあるのは 0〜9 のキーと「消す」、それに「判定する」のボタンだけです。押し間違えたら「消す」で直せます。'
			},
			{
				title: '結果は大きく、読みがな付きで',
				body: '入力した数字の下に「ぐうすう／偶数」「きすう／奇数」と、読みがな付きの大きな文字で表示します。'
			},
			{
				title: '「戻る」ですぐ次の数へ',
				body: '結果の画面の「戻る」を押すと入力画面に戻り、続けて別の数を確かめられます。'
			}
		],
		icon: '/app/odd-or-even/icon.png',
		images: [
			{ src: '/app/odd-or-even/1_0.png', orientation: 'portrait' },
			{ src: '/app/odd-or-even/2_0.png', orientation: 'portrait' },
			{ src: '/app/odd-or-even/3_0.png', orientation: 'portrait' }
		],
		category: 'ユーティリティ',
		minOs: 'iOS 13.4 以降',
		devices: 'iPhone',
		price: '無料',
		targetAge: 'ALL',
		collectingData: 'サードパーティによるデータ収集'
	},

	{
		id: '6749750301',
		name: '住所で郵便番号検索',
		description: '住所の一部から郵便番号を探せる、オフラインで動く郵便番号の辞書です。',
		summary:
			'「千代田区」のように住所の一部を入れると、当てはまる郵便番号を一覧で表示します。郵便番号から住所を調べることもできます。データは端末の中にあるので、電波の届かない場所でも検索できます。宛名書き、名簿や営業リストの作成、役所の書類、ネットショップの住所入力などに。',
		features: [
			{
				title: '住所の一部からでも探せる',
				body: '市区町村名や町名の一部を入れるだけで、当てはまる郵便番号をまとめて表示します。郵便番号を入れて住所を調べる、逆向きの検索にも対応しています。'
			},
			{
				title: 'オフラインで動く',
				body: '郵便番号のデータは端末に保存されています。地下や移動中など、インターネットにつながらない場所でもすべての機能が使えます。'
			},
			{
				title: 'ワンタップでコピー',
				body: '検索結果の郵便番号や住所は、タップするだけでコピーできます。ほかのアプリへ手で打ち直す必要がなく、打ち間違いを防げます。'
			},
			{
				title: 'データは自動で新しく',
				body: 'インターネットにつながったときに、日本郵便が公開している郵便番号データの更新を確かめ、新しいものに入れ替えます。'
			}
		],
		icon: '/app/postalcode/icon.png',
		images: [
			{ src: '/app/postalcode/shot1.webp', orientation: 'landscape' },
			{ src: '/app/postalcode/shot2.webp', orientation: 'landscape' },
			{ src: '/app/postalcode/shot3.webp', orientation: 'landscape' }
		],
		category: '辞書／辞典／その他',
		minOs: 'iOS 15.0 以降',
		devices: 'iPhone',
		price: '無料',
		targetAge: 'ALL',
		collectingData: 'サードパーティによるデータ収集',
		privacyNotes: [
			'広告の表示に Google AdMob を使います。端末の広告識別子は、App Tracking Transparency の確認で許可した場合にだけ使われます。',
			'郵便番号のデータは、日本郵便が公開している郵便番号データを端末に保存したものです。'
		]
	},

	{
		id: '6761150016',
		path: 'copypa-gohan',
		name: 'ごはんをコピペ',
		description: '子どもが食べたごはんのメニューを、育児記録アプリや園の連絡帳にコピペできます。',
		summary:
			'よく出すメニューを一度登録しておけば、その日に食べたものにチェックを付けるだけで、ごはんの記録がまとまります。まとめた記録はコピーして、育児記録アプリや園の連絡帳、メッセージにそのまま貼り付けられます。',
		features: [
			{
				title: 'メニューは一度書けば使い回せる',
				body: '主食・主菜などのカテゴリごとに、メニューと量（g）を登録しておけます。毎日の記録は、食べたものを選ぶだけです。'
			},
			{
				title: 'ほかのアプリへコピペ',
				body: '選んだメニューは、まとめてコピーできます。育児記録アプリや連絡帳アプリ、メッセージへ貼り付けて使えます。'
			},
			{
				title: '家族とメニューを共有',
				body: '登録したメニューは QR コードにして、家族の端末へ渡せます。家族の端末でも、同じメニューから選んで記録できます。'
			}
		],
		icon: '/app/copypa-gohan/icon.png',
		images: [
			{ src: '/app/copypa-gohan/shot1.webp', orientation: 'portrait' },
			{ src: '/app/copypa-gohan/shot2.webp', orientation: 'portrait' },
			{ src: '/app/copypa-gohan/shot3.webp', orientation: 'portrait' }
		],
		category: 'ライフスタイル',
		minOs: 'iOS 17.0 以降',
		devices: 'iPhone・iPad',
		price: '無料',
		targetAge: 'ALL',
		collectingData: 'サードパーティによるデータ収集'
	}
];

/** 公開済みの URL の末尾。path があれば path、無ければ App Store の ID。変えない。 */
export const appSlug = (app: { id: string; path?: string }) => app.path ?? app.id;

/** 公開済みの URL の末尾で引く。path を持つアプリを ID で引いても見つからない（公開していない URL を増やさない）。 */
export const findApp = (slug: string) => apps.find((app) => appSlug(app) === slug);

export const appStoreUrl = (app: { id: string }) => `https://apps.apple.com/jp/app/id${app.id}`;

export const SUPPORT_EMAIL = 'support-apps@bitboxx.co.jp';

export const supportMailto = (app: { name: string }) =>
	`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`【${app.name}】お問い合わせ`)}`;

export const AGE_LABEL: Record<App['targetAge'], string> = {
	ALL: 'すべての年齢',
	R13: '13 歳以上',
	R18: '18 歳以上'
};
