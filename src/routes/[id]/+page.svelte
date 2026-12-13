<script lang="ts">
	import AppInfoCard from '../../infras/AppInfoCard.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
	$: app = data.app;
</script>

<svelte:head>
	<title>{`${app.name} | bitboxx Apps`}</title>
	<meta name="description" content={app.description || `${app.name} の紹介ページ。`} />
</svelte:head>

<section class="relative pt-4 pb-8 md:pt-8 md:pb-12 paper-grain">
	<div class="max-w-[1400px] mx-auto px-6 md:px-10">
		<AppInfoCard {...app} />
	</div>
</section>
