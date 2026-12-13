<script lang="ts">
	// 公式ページの星図（惑星が「!?」の周りを回る）の姉妹として、アプリを楕円軌道の衛星で描く。
	// 静的な SVG。動かさない。衛星は公開の順に、手前の弧の左から右へ並べる。
	// ラベルは HTML（文字を鮮明に保ち、リンクとして押せるようにする）。目次と同じリンクを図にも置く。
	import { base } from '$app/paths';
	import { appSlug, type App } from '$lib/apps';

	export let apps: App[];

	const W = 1200;
	const H = 440;
	const cx = 600;
	const cy = 190;
	const rx = 500;
	const ry = 150;

	// 手前の弧（下側）の 158°〜22° に均等に置く。1 件なら真下。
	$: points = apps.map((app, i) => {
		const n = apps.length;
		const deg = n === 1 ? 90 : 158 - (i * (158 - 22)) / (n - 1);
		const t = (deg * Math.PI) / 180;
		const x = cx + rx * Math.cos(t);
		const y = cy + ry * Math.sin(t);
		return { app, x, y, left: (x / W) * 100, top: (y / H) * 100 };
	});

	// 背景の星（インクの微細な点）。決まった値で置く（ビルドごとに変わらない）
	const stars = [
		[86, 62, 1.1], [212, 318, 0.8], [318, 44, 0.9], [452, 402, 0.7], [540, 70, 1],
		[702, 30, 0.8], [812, 396, 1], [930, 58, 0.7], [1046, 300, 0.9], [1130, 112, 1.1],
		[150, 180, 0.6], [1010, 196, 0.6], [384, 250, 0.6], [760, 268, 0.6]
	];
</script>

<div class="relative w-full" style="aspect-ratio: {W} / {H};">
	<svg viewBox="0 0 {W} {H}" class="absolute inset-0 w-full h-full" aria-hidden="true" fill="none">
		{#each stars as [x, y, r]}
			<circle cx={x} cy={y} r={r} class="fill-ink/25" />
		{/each}
		<!-- 遠い軌道（装飾）と、衛星の軌道 -->
		<ellipse cx={cx} cy={cy} rx={rx * 0.56} ry={ry * 0.5} class="stroke-ink/10" stroke-width="1" />
		<ellipse cx={cx} cy={cy} rx={rx} ry={ry} class="stroke-ink/25" stroke-width="1" />
		<path d="M {cx - rx - 70} {cy + 40} Q {cx} {cy - 260} {cx + rx + 70} {cy - 10}" class="stroke-ink/[0.07]" stroke-width="1" />

		<!-- 中心: 「!?」の立方体の線画（公式のブランドマークの見立て） -->
		<g transform="translate({cx - 20} {cy - 26})" class="stroke-ink/70" stroke-width="1">
			<rect x="10" y="-10" width="40" height="40" class="stroke-ink/30" />
			<path d="M 0 0 L 10 -10 M 40 0 L 50 -10 M 0 40 L 10 30 M 40 40 L 50 30" class="stroke-ink/30" />
			<rect x="0" y="0" width="40" height="40" class="fill-cream-50" />
			<text x="20" y="27" text-anchor="middle" class="fill-ink" font-size="19" font-weight="700" stroke="none" font-family="'Space Grotesk', sans-serif">!?</text>
		</g>

		{#each points as p}
			<line x1={p.x} y1={p.y} x2={cx} y2={cy} class="stroke-ink/[0.06]" stroke-width="1" />
			<circle cx={p.x} cy={p.y} r="9" class="fill-cream-50 stroke-ink" stroke-width="1" />
			<circle cx={p.x} cy={p.y} r="2.2" class="fill-ink" />
		{/each}
	</svg>

	{#each points as p}
		<a
			href="{base}/{appSlug(p.app)}"
			class="reticle-host group absolute -translate-x-1/2 -translate-y-1/2 w-[34px] h-[34px]"
			style="left: {p.left}%; top: {p.top}%;"
			aria-label={p.app.name}
		>
			<span class="reticle"></span>
			<span
				class="absolute left-1/2 -translate-x-1/2 top-[44px] whitespace-nowrap text-center"
			>
				<span class="block font-mono text-[10px] tracking-[0.12em] text-ink/50">{p.app.released}</span>
				<span class="mt-1 block text-[15px] lg:text-[17px] tracking-[0.06em] transition-colors group-hover:text-sakura">{p.app.name}</span>
			</span>
		</a>
	{/each}
</div>
