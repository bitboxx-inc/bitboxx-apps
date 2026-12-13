<script lang="ts">
	import AppInfoCard from '../../infras/AppInfoCard.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
	$: app = data.app;
</script>

<svelte:head>
	<title>{`${app.name} — bitboxx Apps`}</title>
	<meta name="description" content={app.description} />
</svelte:head>

<AppInfoCard {app} />
