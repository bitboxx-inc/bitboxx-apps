<script lang="ts">
	import { page } from '$app/stores';
	import { base } from '$app/paths';

	$: notFound = $page.status === 404;
</script>

<svelte:head>
	<title>{notFound ? 'ページが見つかりません' : 'エラーが発生しました'} — bitboxx Apps</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="max-w-site mx-auto px-5 md:px-10 pt-14 md:pt-24 pb-24 md:pb-32">
	<p class="font-mono text-[12px] text-ink/55">{$page.status}</p>
	<h1 class="mt-4 jp-heading font-bold text-[clamp(2rem,5.5vw,4rem)] leading-[1.1] tracking-tightest">
		{notFound ? 'このページは見つかりませんでした' : 'ページを表示できませんでした'}<span class="text-sakura">.</span>
	</h1>
	<p class="mt-8 max-w-xl text-[15px] md:text-[16px] leading-[1.95] text-ink/75 text-pretty">
		{notFound
			? 'URL が正しいかご確認ください。配信中のアプリは一覧からご覧いただけます。'
			: '時間をおいて、もう一度お試しください。配信中のアプリは一覧からご覧いただけます。'}
	</p>
	<a
		href="{base}/"
		class="group mt-10 inline-flex items-center gap-3 h-12 px-6 rounded-full bg-ink text-cream-50 text-[15px] font-medium transition-colors hover:bg-ink/85"
	>
		アプリの一覧へ
		<svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"
			><path d="M5 12h14M13 5l7 7-7 7" /></svg
		>
	</a>
</section>
