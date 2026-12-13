<script lang="ts">
	import '../app.css';
	import { base } from '$app/paths';
	import { page } from '$app/stores';
	import { SUPPORT_EMAIL } from '$lib/apps';

	// 公式ページの HUD に寄せる: 左にマーク、右に明朝の小さなリンクを「／」で区切る。
	// 3 つしかないので、モバイルでも畳まない（メニューボタンを持たない）。
	const navItems: Array<[string, string]> = [
		[`${base}/`, 'アプリ'],
		[`${base}/terms-of-service`, '利用規約'],
		[`${base}/privacy-policy`, 'プライバシーポリシー']
	];

	$: currentPath = $page.url.pathname.replace(/\/$/, '') || '/';
	$: isActive = (href: string) => {
		if ($page.status >= 400) return false;
		const h = href.replace(/\/$/, '') || '/';
		if (h === '/' || h === base) {
			return !['/terms-of-service', '/privacy-policy'].some((p) => currentPath.endsWith(p));
		}
		return currentPath === h;
	};
</script>

<div class="min-h-screen bg-cream-50 text-ink flex flex-col">
	<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-cream-50 focus:px-3 focus:py-2 text-sm"
		>本文へ移動</a
	>

	<header class="max-w-[1280px] w-full mx-auto px-5 md:px-9 pt-5 md:pt-8">
		<div class="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
			<a href="{base}/" class="flex items-center gap-3.5 shrink-0" aria-label="bitboxx Apps（アプリの目次へ）">
				<img src="{base}/black.svg" alt="bitboxx" class="h-[22px] md:h-[26px] w-auto" />
				<span class="font-techno text-[8px] md:text-[9px] tracking-label text-ink/55 pt-0.5">APPS</span>
			</a>
			<nav aria-label="サイト内" class="w-full sm:w-auto">
				<ul class="flex items-center gap-x-3.5 md:gap-x-5 text-[12px] md:text-[13px] text-ink/60">
					{#each navItems as [href, label], i}
						{#if i}<li class="text-ink/25" aria-hidden="true">／</li>{/if}
						<li>
							<a
								{href}
								aria-current={isActive(href) ? 'page' : undefined}
								class={`transition-colors hover:text-sakura ${isActive(href) ? 'text-ink' : ''}`}>{label}</a
							>
						</li>
					{/each}
				</ul>
			</nav>
		</div>
	</header>

	<main id="main" class="flex-1">
		<slot />
	</main>

	<footer class="max-w-[1280px] w-full mx-auto px-5 md:px-9 pb-8 md:pb-10">
		<div
			class="pt-6 border-t border-ink/15 flex flex-col md:flex-row md:items-baseline md:justify-between gap-y-3 gap-x-10 text-[12px] text-ink/60"
		>
			<p>
				運営 <a href="https://www.bitboxx.co.jp" class="ml-2 text-ink/80 text-link">株式会社bitboxx</a>
			</p>
			<p>
				お問い合わせ <a href="mailto:{SUPPORT_EMAIL}" class="ml-2 text-ink/80 text-link break-all">{SUPPORT_EMAIL}</a>
			</p>
			<p class="font-techno text-[8px] tracking-[0.28em] text-ink/45">© {new Date().getFullYear()} BITBOXX</p>
		</div>
	</footer>
</div>
