<script lang="ts">
	import '../app.css';
	import { base } from '$app/paths';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	import { SUPPORT_EMAIL } from '$lib/apps';

	let isMenuOpen = false;
	let scrolled = false;

	const closeMenu = () => (isMenuOpen = false);

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	$: if (typeof document !== 'undefined') {
		document.body.style.overflow = isMenuOpen ? 'hidden' : '';
	}

	const navItems: Array<[string, string]> = [
		[`${base}/`, 'アプリ'],
		[`${base}/terms-of-service`, '利用規約'],
		[`${base}/privacy-policy`, 'プライバシーポリシー']
	];

	$: currentPath = $page.url.pathname.replace(/\/$/, '') || '/';
	// 「アプリ」はトップとアプリのページで現在地にする
	$: isActive = (href: string) => {
		if ($page.status >= 400) return false;
		const h = href.replace(/\/$/, '') || '/';
		if (h === (base || '/') || h === '/') {
			return !['/terms-of-service', '/privacy-policy'].some((p) => currentPath.endsWith(p));
		}
		return currentPath === h;
	};
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && closeMenu()} />

<div class="min-h-screen bg-cream-50 text-ink flex flex-col">
	<a
		href="#main"
		class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-cream-50 focus:px-3 focus:py-2 text-sm"
		>本文へ移動</a
	>

	<header
		class={`sticky top-0 z-[70] bg-cream-50 transition-[border-color] duration-300 border-b ${
			scrolled || isMenuOpen ? 'border-ink/10' : 'border-transparent'
		}`}
	>
		<div class="max-w-site mx-auto h-16 md:h-[72px] px-5 md:px-10 flex items-center justify-between gap-6">
			<a href="{base}/" class="flex items-center gap-3 shrink-0" aria-label="bitboxx Apps トップ" on:click={closeMenu}>
				<img src="{base}/black.svg" alt="bitboxx" class="h-[22px] md:h-6 w-auto" />
				<span class="text-[13px] font-medium tracking-[0.02em] text-ink/60">Apps</span>
			</a>

			<nav class="hidden md:flex items-center gap-8 text-[14px]" aria-label="サイト内">
				{#each navItems as [href, label]}
					{@const active = isActive(href)}
					<a
						{href}
						aria-current={active ? 'page' : undefined}
						class={`relative py-1 transition-colors hover:text-ink ${active ? 'text-ink font-medium' : 'text-ink/60'}`}
					>
						{label}
						{#if active}
							<span class="absolute left-0 right-0 -bottom-[3px] h-[2px] bg-ink" aria-hidden="true"></span>
						{/if}
					</a>
				{/each}
			</nav>

			<button
				class="md:hidden -mr-2 h-10 px-2 inline-flex items-center gap-2 text-[14px] font-medium"
				on:click={() => (isMenuOpen = !isMenuOpen)}
				aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
				aria-expanded={isMenuOpen}
				aria-controls="mobile-menu"
			>
				<span>{isMenuOpen ? '閉じる' : 'メニュー'}</span>
				<span class="relative block w-5 h-3" aria-hidden="true">
					<span
						class={`absolute left-0 w-5 h-[1.5px] bg-ink transition-transform duration-300 ${isMenuOpen ? 'top-[5px] rotate-45' : 'top-0'}`}
					></span>
					<span
						class={`absolute left-0 w-5 h-[1.5px] bg-ink transition-transform duration-300 ${isMenuOpen ? 'top-[5px] -rotate-45' : 'top-[10px]'}`}
					></span>
				</span>
			</button>
		</div>
	</header>

	{#if isMenuOpen}
		<div
			id="mobile-menu"
			transition:fade={{ duration: 150 }}
			class="md:hidden fixed inset-x-0 top-16 bottom-0 z-[60] bg-cream-50 px-5 pt-6 pb-10 overflow-y-auto"
		>
			<nav class="flex flex-col border-t border-ink/10" aria-label="サイト内">
				{#each navItems as [href, label]}
					<a
						{href}
						on:click={closeMenu}
						aria-current={isActive(href) ? 'page' : undefined}
						class="flex items-center justify-between py-5 border-b border-ink/10 text-[22px] font-bold tracking-[-0.02em]"
					>
						{label}
						<svg class="w-4 h-4 text-ink/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"
							><path d="M5 12h14M13 5l7 7-7 7" /></svg
						>
					</a>
				{/each}
			</nav>
			<p class="mt-8 text-[13px] text-ink/60">お問い合わせ</p>
			<a href="mailto:{SUPPORT_EMAIL}" class="mt-1 inline-block text-[15px] underline underline-offset-4 decoration-ink/25"
				>{SUPPORT_EMAIL}</a
			>
		</div>
	{/if}

	<main id="main" class="flex-1">
		<slot />
	</main>

	<footer class="border-t border-ink/10">
		<div class="max-w-site mx-auto px-5 md:px-10 py-12 md:py-16">
			<div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
				<div class="md:col-span-5">
					<img src="{base}/black.svg" alt="bitboxx" class="h-5 w-auto" />
					<p class="mt-5 max-w-sm text-[13px] leading-[1.9] text-ink/65">
						株式会社bitboxx が配信しているアプリの紹介と、サポートの窓口です。
					</p>
				</div>
				<nav class="md:col-span-3" aria-label="フッター">
					<p class="text-[12px] text-ink/55">このサイト</p>
					<ul class="mt-4 space-y-2.5 text-[14px]">
						<li><a href="{base}/" class="hover:text-sakura transition-colors">アプリ</a></li>
						<li><a href="{base}/terms-of-service" class="hover:text-sakura transition-colors">利用規約</a></li>
						<li><a href="{base}/privacy-policy" class="hover:text-sakura transition-colors">プライバシーポリシー</a></li>
					</ul>
				</nav>
				<div class="md:col-span-4">
					<p class="text-[12px] text-ink/55">お問い合わせ</p>
					<a href="mailto:{SUPPORT_EMAIL}" class="mt-4 inline-block text-[14px] break-all hover:text-sakura transition-colors"
						>{SUPPORT_EMAIL}</a
					>
					<p class="mt-6 text-[12px] text-ink/55">運営</p>
					<a href="https://www.bitboxx.co.jp" class="mt-4 inline-flex items-center gap-1.5 text-[14px] hover:text-sakura transition-colors">
						株式会社bitboxx
						<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"
							><path d="M7 17L17 7M9 7h8v8" /></svg
						>
					</a>
				</div>
			</div>
			<p class="mt-14 font-mono text-[11px] text-ink/50">© {new Date().getFullYear()} bitboxx Inc.</p>
		</div>
	</footer>
</div>
