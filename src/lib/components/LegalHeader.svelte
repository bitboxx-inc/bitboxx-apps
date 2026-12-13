<script lang="ts">
	import { base } from '$app/paths';

	export let title: string;
	export let updated: string;
	export let scope: string;
	/** 節ラベルの欧文（例: PRIVACY POLICY） */
	export let en: string;
</script>

<header class="max-w-[1280px] mx-auto px-5 md:px-9">
	<div class="mt-8 md:mt-12 flex items-center justify-between gap-6 py-4 border-y border-ink/10">
		<a href="{base}/" class="font-techno text-[9px] md:text-[10px] tracking-[0.2em] text-ink/70 hover:text-ink transition-colors">← アプリの目次</a>
		<p class="panel-en">LEGAL</p>
	</div>
	<div class="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-10 pt-14 md:pt-20 pb-12 md:pb-16">
		<div class="md:col-span-8">
			<p class="sec-label">{en}</p>
			<h1 class="mt-7 jp-heading font-light text-[32px] md:text-[50px] leading-[1.3] tracking-[0.03em]">{title}</h1>
		</div>
		<dl class="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 self-end grid grid-cols-[5.5rem_1fr] gap-y-2.5 text-[13px]">
			<dt class="text-ink/50">最終更新</dt>
			<dd class="font-mono text-[12px] text-ink/80 pt-px">{updated}</dd>
			<dt class="text-ink/50">適用対象</dt>
			<dd class="text-ink/80">{scope}</dd>
		</dl>
	</div>
</header>
