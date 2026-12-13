<script lang="ts">
	import { page } from '$app/stores';
	import { base } from '$app/paths';

	$: notFound = $page.status === 404;
</script>

<svelte:head>
	<title>{notFound ? 'ページが見つかりません' : 'エラーが発生しました'} | bitboxx Apps</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="relative pt-4 pb-8 md:pt-8 md:pb-12 paper-grain">
	<div class="max-w-[1400px] mx-auto px-6 md:px-10">
		<div class="grid md:grid-cols-12 gap-3 md:gap-10 py-16 md:py-24 border-y border-ink/15">
			<p class="md:col-span-3 font-mincho text-sm tracking-[0.2em] text-ink/55">
				{notFound ? '該当なし' : 'エラー'}
			</p>
			<div class="md:col-span-9 max-w-2xl">
				<h1 class="font-display text-[32px] md:text-[44px] leading-[1.05] tracking-hyper">
					{notFound ? 'このページは見つかりませんでした' : 'ページを表示できませんでした'}<span class="text-sakura">.</span>
				</h1>
				<p class="mt-6 font-mincho text-[14px] md:text-[15px] leading-[2] text-ink/75">
					{#if notFound}
						URLが正しいかご確認ください。リリース済みのアプリは
					{:else}
						時間をおいて再度お試しください。リリース済みのアプリは
					{/if}
					<a href="{base}/" class="underline underline-offset-4 decoration-ink/30 hover:text-sakura transition-colors">一覧ページ</a>
					からご覧いただけます。
				</p>
				<p class="mt-8 font-mono text-[11px] tracking-[0.3em] text-ink/45">STATUS {$page.status}</p>
			</div>
		</div>
	</div>
</section>
