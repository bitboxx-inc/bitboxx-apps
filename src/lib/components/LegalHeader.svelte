<script lang="ts">
	export let title: string;
	export let updated: string;
	export let scope: string;
</script>

<header class="max-w-site mx-auto px-5 md:px-10 pt-14 md:pt-24 pb-12 md:pb-16">
	<div class="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8 items-end">
		<h1 class="md:col-span-8 jp-heading font-bold text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tightest">
			{title}<span class="text-sakura">.</span>
		</h1>
		<dl class="md:col-span-4 md:pb-2 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[13px]">
			<dt class="text-ink/55">最終更新</dt>
			<dd class="font-mono text-ink/80">{updated}</dd>
			<dt class="text-ink/55">適用対象</dt>
			<dd class="text-ink/80">{scope}</dd>
		</dl>
	</div>
</header>
