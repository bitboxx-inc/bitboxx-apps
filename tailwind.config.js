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
				// 公式ページ（bitboxx-hp）と同じ組: 本文と見出しは明朝、ラベルは Michroma、数字は mono、強調の一文は斜体
				mincho: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', 'ui-serif', 'serif'],
				display: ['"Fraunces"', 'ui-serif', 'Georgia', '"Hiragino Mincho ProN"', '"Noto Serif JP"', 'serif'],
				techno: ['Michroma', '"Space Grotesk"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
				mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace']
			},
			letterSpacing: {
				label: '0.34em'
			},
			maxWidth: {
				site: '1200px'
			}
		}
	},
	plugins: []
};
