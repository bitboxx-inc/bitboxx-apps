<script lang="ts">
	import { apps, appSlug } from '$lib/apps';
	import { base } from '$app/paths';
	import OrbitMap from '$lib/components/OrbitMap.svelte';

	// 公開の順（古いものから）。目次の左の列は公開日で、通し番号は振らない。
	const appList = [...apps].sort((a, b) => a.released.localeCompare(b.released));
</script>

<svelte:head>
	<title>bitboxx Apps — アプリの紹介とサポートの窓口</title>
	<meta
		name="description"
		content="株式会社bitboxx が App Store で配信しているアプリの紹介と、サポートの窓口。利用規約とプライバシーポリシーもこちら。"
	/>
</svelte:head>

<section class="max-w-[1280px] mx-auto px-5 md:px-9 pt-16 md:pt-24">
	<p class="sec-label">アプリと窓口</p>
	<h1 class="mt-7 md:mt-9 max-w-3xl jp-heading font-light text-[26px] md:text-[38px] leading-[1.6] tracking-[0.02em]">
		bitboxx が配信しているアプリの、紹介とサポートの窓口です。
	</h1>
	<p class="mt-5 md:mt-6 max-w-2xl text-[14px] md:text-[15px] leading-[2.1] text-ink/65 text-pretty">
		使い方の質問や不具合の連絡は、それぞれのアプリのページから受け付けています。
	</p>
</section>

<!-- 軌道図: デスクトップはラベル付きのリンク、モバイルは図だけ（目次が同じ役を持つ） -->
<section class="max-w-[1280px] mx-auto px-5 md:px-9 mt-10 md:mt-6" aria-label="アプリの軌道図">
	<div class="hidden md:block pb-14">
		<OrbitMap apps={appList} />
	</div>
	<svg viewBox="0 0 360 120" class="md:hidden w-full h-auto" aria-hidden="true" fill="none">
		<ellipse cx="180" cy="56" rx="168" ry="40" class="stroke-ink/25" />
		<ellipse cx="180" cy="56" rx="92" ry="20" class="stroke-ink/10" />
		<rect x="170" y="44" width="20" height="20" class="fill-cream-50 stroke-ink/70" />
		<text x="180" y="59" text-anchor="middle" font-size="10" font-weight="700" class="fill-ink" font-family="'Space Grotesk', sans-serif">!?</text>
		{#each appList as _, i}
			{@const n = appList.length}
			{@const t = ((n === 1 ? 90 : 158 - (i * 136) / (n - 1)) * Math.PI) / 180}
			<circle cx={180 + 168 * Math.cos(t)} cy={56 + 40 * Math.sin(t)} r="4.5" class="fill-cream-50 stroke-ink" />
			<circle cx={180 + 168 * Math.cos(t)} cy={56 + 40 * Math.sin(t)} r="1.3" class="fill-ink" />
		{/each}
	</svg>
</section>

<!-- 目次 -->
<section class="max-w-[1280px] mx-auto px-5 md:px-9 mt-12 md:mt-4" aria-labelledby="toc">
	<div class="flex items-end justify-between gap-6">
		<h2 id="toc" class="sec-label is-quiet">目次</h2>
		<p class="font-mincho text-[12px] md:text-[13px] text-ink/50">公開日<span class="mx-3 text-ink/30">／</span>アプリ<span class="mx-3 text-ink/30">／</span>ひとこと</p>
	</div>
	<ol class="mt-6 md:mt-8">
		{#each appList as app}
			<li>
				<a
					href="{base}/{appSlug(app)}"
					class="group grid grid-cols-1 md:grid-cols-12 gap-y-3 md:gap-x-10 py-8 md:py-11 border-t border-ink/15"
				>
					<p class="md:col-span-2 font-mono text-[11px] tracking-[0.12em] text-ink/50 md:pt-2.5">
						<time datetime={app.released.replaceAll('.', '-')}>{app.released}</time>
					</p>
					<div class="md:col-span-5">
						<h3
							class="jp-heading text-[22px] md:text-[28px] leading-[1.45] tracking-[0.03em] underline decoration-transparent underline-offset-[0.3em] decoration-1 transition-colors group-hover:decoration-ink/60"
						>
							{app.name}
						</h3>
						<p class="mt-2 font-mono text-[11px] text-ink/50">
							{app.category}<span class="mx-2 text-ink/25">·</span>{app.minOs}<span class="mx-2 text-ink/25">·</span>{app.price}
						</p>
					</div>
					<p
						class="md:col-span-5 md:pl-7 md:border-l md:border-ink/15 font-display italic text-[16px] md:text-[19px] leading-[1.75] text-ink/85 text-pretty"
					>
						{app.description}
					</p>
				</a>
			</li>
		{/each}
	</ol>
</section>

<section class="max-w-[1280px] mx-auto px-5 md:px-9 mt-6 pb-20 md:pb-28">
	<div class="grid grid-cols-1 md:grid-cols-12 gap-y-5 md:gap-x-10 pt-10 md:pt-12 border-t border-ink/15">
		<h2 class="md:col-span-2 sec-label is-quiet !text-[9px]">利用にあたって</h2>
		<p class="md:col-span-7 md:col-start-3 text-[14px] md:text-[15px] leading-[2.1] text-ink/70 text-pretty">
			どのアプリも、ダウンロードと使用をもって
			<a href="{base}/terms-of-service" class="text-link text-ink">利用規約</a>
			と
			<a href="{base}/privacy-policy" class="text-link text-ink">プライバシーポリシー</a>
			に同意したものとみなします。対象年齢とデータの収集は、アプリごとにそれぞれのページで申告しています。
		</p>
	</div>
</section>
