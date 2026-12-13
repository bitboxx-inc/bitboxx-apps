<script lang="ts">
	import { apps, appSlug, SUPPORT_EMAIL } from '$lib/apps';
	import { base } from '$app/paths';

	// 並びは App Store の ID 順（古いものから）。通し番号は振らない。
	const appList = [...apps].sort((a, b) => a.id.localeCompare(b.id));
</script>

<svelte:head>
	<title>bitboxx Apps — アプリの紹介とサポート</title>
	<meta
		name="description"
		content="株式会社bitboxx が App Store で配信しているアプリの紹介と、サポートの窓口。利用規約とプライバシーポリシーもこちら。"
	/>
</svelte:head>

<section class="max-w-site mx-auto px-5 md:px-10 pt-14 md:pt-24 pb-12 md:pb-20">
	<div class="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 items-end">
		<h1
			class="md:col-span-8 jp-heading font-bold text-[clamp(2.5rem,7.2vw,5.75rem)] leading-[1.02] tracking-tightest"
		>
			bitboxx の<br />アプリ<span class="text-sakura">.</span>
		</h1>
		<div class="md:col-span-4 md:pb-3">
			<p class="text-[15px] md:text-[16px] leading-[1.9] text-ink/75 text-pretty">
				株式会社bitboxx が App Store で配信しているアプリの紹介と、サポートの窓口です。使い方の質問や不具合の連絡は、各アプリのページからどうぞ。
			</p>
			<p class="mt-5 font-mono text-[12px] text-ink/55">掲載 {apps.length} 件</p>
		</div>
	</div>
</section>

<section class="max-w-site mx-auto px-5 md:px-10" aria-label="アプリ一覧">
	<ul class="border-t border-ink">
		{#each appList as app}
			<li class="border-b border-ink/10">
				<a
					href="{base}/{appSlug(app)}"
					class="group grid grid-cols-[56px_1fr_auto] md:grid-cols-[88px_minmax(0,5fr)_minmax(0,4fr)_auto] gap-x-4 md:gap-x-8 items-center py-6 md:py-9"
				>
					<img
						src="{base}{app.icon}"
						alt=""
						width="88"
						height="88"
						class="app-icon w-14 h-14 md:w-[88px] md:h-[88px] border border-ink/10"
						loading="lazy"
					/>
					<div class="min-w-0">
						<h2
							class="jp-heading font-bold text-[20px] md:text-[30px] leading-[1.25] tracking-[-0.03em] transition-colors group-hover:text-sakura"
						>
							{app.name}
						</h2>
						<p class="mt-1.5 md:mt-2 font-mono text-[11px] md:text-[12px] text-ink/55">
							{#each [app.category, app.minOs, app.price] as item, i}{#if i}<span class="mx-2 text-ink/25">/</span>{/if}<span class="whitespace-nowrap">{item}</span>{/each}
						</p>
					</div>
					<p
						class="col-start-2 col-span-2 md:col-start-auto md:col-span-1 mt-3 md:mt-0 text-[14px] md:text-[15px] leading-[1.85] text-ink/70 text-pretty"
					>
						{app.description}
					</p>
					<span
						class="row-start-1 col-start-3 md:row-start-auto md:col-start-auto self-start md:self-center mt-1 md:mt-0 inline-flex w-9 h-9 md:w-11 md:h-11 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-cream-50"
						aria-hidden="true"
					>
						<svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
							><path d="M5 12h14M13 5l7 7-7 7" /></svg
						>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section class="max-w-site mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-20 md:pb-28">
	<div class="grid grid-cols-1 md:grid-cols-12 gap-y-5 md:gap-x-8">
		<h2 class="md:col-span-3 text-[14px] font-medium text-ink/60">ご利用にあたって</h2>
		<div class="md:col-span-7 text-[15px] leading-[1.95] text-ink/80 text-pretty">
			<p>
				どのアプリも、ダウンロードと使用をもって
				<a href="{base}/terms-of-service" class="underline underline-offset-4 decoration-ink/30 hover:text-sakura hover:decoration-sakura transition-colors">利用規約</a>
				と
				<a href="{base}/privacy-policy" class="underline underline-offset-4 decoration-ink/30 hover:text-sakura hover:decoration-sakura transition-colors">プライバシーポリシー</a>
				に同意したものとみなします。対象年齢とデータの収集は、アプリごとにそれぞれのページで申告しています。
			</p>
			<p class="mt-6 text-ink/65">
				お問い合わせ
				<a href="mailto:{SUPPORT_EMAIL}" class="ml-3 text-ink underline underline-offset-4 decoration-ink/30 hover:text-sakura hover:decoration-sakura transition-colors break-all"
					>{SUPPORT_EMAIL}</a
				>
			</p>
		</div>
	</div>
</section>
