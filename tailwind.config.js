/** @type {import('tailwindcss').Config} */
// 配色は bitboxx 公式ページ（bitboxx-hp/docs/brand-colors.md、2026-12-13 BH03）と同じ 4 色だけ。
// 灰はインクの透明度で作る（例: text-ink/65）。sakura は一点の強調とリンクのホバーだけで、面を塗らない。
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				cream: {
					50: '#FFFFFF',
					100: '#F6F6F4'
				},
				ink: {
					DEFAULT: 'rgb(var(--ink-rgb) / <alpha-value>)'
				},
				sakura: {
					DEFAULT: '#FF2630'
				}
			},
			fontFamily: {
				sans: [
					'"Space Grotesk"',
					'-apple-system',
					'BlinkMacSystemFont',
					'"Helvetica Neue"',
					'"Noto Sans JP"',
					'"Hiragino Kaku Gothic ProN"',
					'system-ui',
					'sans-serif'
				],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace']
			},
			letterSpacing: {
				tightest: '-0.045em'
			},
			maxWidth: {
				site: '1200px'
			}
		}
	},
	plugins: []
};
