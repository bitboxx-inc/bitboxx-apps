<script lang="ts">
	import { page } from '$app/stores';
	import { base } from '$app/paths';

	$: notFound = $page.status === 404;
</script>

<svelte:head>
	<title>{notFound ? 'ページが見つかりません' : 'エラーが発生しました'} — bitboxx Apps</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="max-w-[1280px] mx-auto px-5 md:px-9 pt-16 md:pt-28 pb-24 md:pb-36">
	<p class="sec-label">ERROR {$page.status}</p>
	<h1 class="mt-8 jp-heading font-light text-[28px] md:text-[44px] leading-[1.4] tracking-[0.03em]">
		{notFound ? 'このページは見つかりませんでした。' : 'ページを表示できませんでした。'}
	</h1>
	<p class="mt-8 max-w-xl text-[15px] md:text-[16px] leading-[2.1] text-ink/75 text-pretty">
		{notFound
			? 'URL が正しいかご確認ください。配信中のアプリは一覧からご覧いただけます。'
			: '時間をおいて、もう一度お試しください。配信中のアプリは一覧からご覧いただけます。'}
	</p>
	<p class="mt-10">
		<a href="{base}/" class="text-link text-[15px]">アプリの目次へ戻る</a>
	</p>
</section>
