<script lang="ts">
	/** 条番号など。本文の一部なので、渡された表記のまま出す */
	export let number = '';
	export let heading: string;
</script>

<section class="grid grid-cols-1 md:grid-cols-12 gap-y-4 md:gap-x-10 py-10 md:py-14 border-b border-ink/10">
	<div class="md:col-span-4 lg:col-span-3">
		{#if number}<p class="font-mono text-[11px] tracking-[0.2em] text-ink/50">{number}</p>{/if}
		<h2 class="mt-2 jp-heading text-[18px] md:text-[20px] font-normal leading-[1.6] tracking-[0.03em]">{heading}</h2>
	</div>
	<div class="md:col-span-8 lg:col-span-7 text-[15px] leading-[2.1] text-ink/80 text-pretty">
		<slot />
	</div>
</section>
