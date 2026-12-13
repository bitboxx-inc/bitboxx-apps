<script lang="ts">
	import { base } from '$app/paths';
	import { AGE_LABEL, SUPPORT_EMAIL, appStoreUrl, supportMailto, type App } from '$lib/apps';

	export let app: App;

	const linkClass =
		'underline underline-offset-4 decoration-ink/30 hover:text-sakura hover:decoration-sakura transition-colors';
</script>

<article>
	<!-- 冒頭: アイコン・名前・要約・入手 -->
	<header class="max-w-site mx-auto px-5 md:px-10 pt-8 md:pt-14 pb-14 md:pb-20">
		<nav class="text-[13px] text-ink/55" aria-label="パンくず">
			<a href="{base}/" class="hover:text-ink transition-colors">アプリ</a>
			<span class="mx-2 text-ink/30" aria-hidden="true">/</span>
			<span class="text-ink/75" aria-current="page">{app.name}</span>
		</nav>

		<div class="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-8">
			<div class="md:col-span-2">
				<img
					src="{base}{app.icon}"
					alt="{app.name} のアイコン"
					width="128"
					height="128"
					class="app-icon w-24 h-24 md:w-32 md:h-32 border border-ink/10"
				/>
			</div>
			<div class="md:col-span-10 lg:col-span-9">
				<h1 class="jp-heading font-bold text-[clamp(2.25rem,6vw,4.75rem)] leading-[1.05] tracking-tightest">
					{app.name}<span class="text-sakura">.</span>
				</h1>
				<p class="mt-6 md:mt-8 max-w-3xl text-[16px] md:text-[19px] leading-[1.9] text-ink/80 text-pretty">
					{app.summary}
				</p>
				<div class="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
					<a
						href={appStoreUrl(app)}
						target="_blank"
						rel="noreferrer"
						class="inline-block transition-opacity hover:opacity-80"
						aria-label="{app.name} を App Store で入手"
					>
						<img
							class="h-12 w-auto"
							src="{base}/JP/Download_on_App_Store/Black_lockup/SVG/Download_on_the_App_Store_Badge_JP_RGB_blk_100317.svg"
							alt="App Store からダウンロード"
						/>
					</a>
					<p class="font-mono text-[12px] text-ink/55">
						{#each [app.price, app.devices, app.minOs] as item, i}{#if i}<span class="mx-2 text-ink/25">/</span>{/if}<span class="whitespace-nowrap">{item}</span>{/each}
					</p>
				</div>
			</div>
		</div>
	</header>

	<!-- スクリーンショット -->
	{#if app.images.length > 0}
		<section aria-label="スクリーンショット" class="border-y border-ink/10 bg-cream-100">
			<div class="scroll-strip overflow-x-auto">
				<ul class="flex gap-4 md:gap-6 w-max px-5 md:px-10 py-8 md:py-12 mx-auto">
					{#each app.images as image, i}
						<li class="shrink-0">
							<img
								src="{base}{image.src}"
								alt="{app.name} の画面 {i + 1}"
								loading="lazy"
								class={`block w-auto rounded-[14px] border border-ink/10 bg-cream-50 ${
									image.orientation === 'landscape' ? 'h-[180px] md:h-[300px]' : 'h-[400px] md:h-[560px]'
								}`}
							/>
						</li>
					{/each}
				</ul>
			</div>
		</section>
	{/if}

	<div class="max-w-site mx-auto px-5 md:px-10 pb-20 md:pb-28">
		<!-- できること -->
		<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 pt-14 md:pt-20" aria-labelledby="features">
			<h2 id="features" class="md:col-span-3 text-[14px] font-medium text-ink/60">できること</h2>
			<dl class="md:col-span-9 border-t border-ink">
				{#each app.features as feature}
					<div class="grid grid-cols-1 lg:grid-cols-9 gap-y-2 lg:gap-x-8 py-6 md:py-8 border-b border-ink/10">
						<dt class="lg:col-span-3 jp-heading text-[18px] md:text-[20px] font-bold leading-[1.45] tracking-[-0.02em]">
							{feature.title}
						</dt>
						<dd class="lg:col-span-6 text-[15px] leading-[1.95] text-ink/75 text-pretty">{feature.body}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<!-- 動作環境 -->
		<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 pt-16 md:pt-24" aria-labelledby="spec">
			<h2 id="spec" class="md:col-span-3 text-[14px] font-medium text-ink/60">動作環境</h2>
			<dl class="md:col-span-9 grid grid-cols-2 lg:grid-cols-4 border-t border-ink">
				{#each [['対応 OS', app.minOs], ['端末', app.devices], ['カテゴリ', app.category], ['価格', app.price]] as [label, value]}
					<div class="py-5 pr-4 border-b border-ink/10">
						<dt class="text-[12px] text-ink/55">{label}</dt>
						<dd class="mt-1.5 text-[15px] md:text-[16px] font-medium">{value}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<!-- プライバシー（このアプリの申告） -->
		<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 pt-16 md:pt-24" aria-labelledby="privacy">
			<h2 id="privacy" class="md:col-span-3 text-[14px] font-medium text-ink/60">プライバシー</h2>
			<div class="md:col-span-9">
				<dl class="border-t border-ink">
					<div class="grid grid-cols-1 sm:grid-cols-9 gap-y-1 sm:gap-x-8 py-5 border-b border-ink/10">
						<dt class="sm:col-span-3 text-[14px] text-ink/60">対象年齢</dt>
						<dd class="sm:col-span-6 text-[15px] font-medium">
							{AGE_LABEL[app.targetAge]}<span class="ml-2 font-mono text-[12px] font-normal text-ink/55">{app.targetAge}</span>
						</dd>
					</div>
					<div class="grid grid-cols-1 sm:grid-cols-9 gap-y-1 sm:gap-x-8 py-5 border-b border-ink/10">
						<dt class="sm:col-span-3 text-[14px] text-ink/60">データの収集</dt>
						<dd class="sm:col-span-6 text-[15px] font-medium">{app.collectingData}</dd>
					</div>
					{#if app.privacyNotes?.length}
						<div class="grid grid-cols-1 sm:grid-cols-9 gap-y-1 sm:gap-x-8 py-5 border-b border-ink/10">
							<dt class="sm:col-span-3 text-[14px] text-ink/60">このアプリについて</dt>
							<dd class="sm:col-span-6 space-y-2 text-[15px] leading-[1.9] text-ink/80 text-pretty">
								{#each app.privacyNotes as note}<p>{note}</p>{/each}
							</dd>
						</div>
					{/if}
				</dl>
				<p class="mt-5 text-[14px] leading-[1.9] text-ink/65 text-pretty">
					上がこのアプリの申告です。情報の利用目的や取り扱いの決まりは
					<a href="{base}/privacy-policy" class={linkClass}>プライバシーポリシー</a>
					に、利用の条件は
					<a href="{base}/terms-of-service" class={linkClass}>利用規約</a>
					にあります。ダウンロードと使用をもって、これらに同意したものとみなします。
				</p>
			</div>
		</section>

		<!-- サポート -->
		<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8 pt-16 md:pt-24" aria-labelledby="support">
			<h2 id="support" class="md:col-span-3 text-[14px] font-medium text-ink/60">サポート</h2>
			<div class="md:col-span-9 border-t border-ink pt-7">
				<p class="text-[15px] leading-[1.95] text-ink/80 text-pretty">
					使い方の質問や不具合は、メールでお知らせください。件名に「{app.name}」と入れ、次の 3 点を添えていただくと、状況を確かめやすくなります。
				</p>
				<ul class="mt-5 grid grid-cols-1 sm:grid-cols-3 border-t border-ink/10 text-[14px] text-ink/80">
					<li class="py-4 sm:pr-6 border-b border-ink/10">端末の機種</li>
					<li class="py-4 sm:pr-6 border-b border-ink/10">iOS とアプリのバージョン</li>
					<li class="py-4 border-b border-ink/10">起きたことと、その直前の操作</li>
				</ul>
				<a
					href={supportMailto(app)}
					class="group mt-8 inline-flex items-center gap-3 h-12 px-6 rounded-full bg-ink text-cream-50 text-[15px] font-medium transition-colors hover:bg-ink/85"
				>
					メールで問い合わせる
					<svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"
						><path d="M5 12h14M13 5l7 7-7 7" /></svg
					>
				</a>
				<p class="mt-4 font-mono text-[12px] text-ink/55 break-all">{SUPPORT_EMAIL}</p>
			</div>
		</section>

		<nav class="mt-20 md:mt-28 pt-8 border-t border-ink/10" aria-label="戻る">
			<a href="{base}/" class="group inline-flex items-center gap-2 text-[14px] text-ink/70 hover:text-ink transition-colors">
				<svg class="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"
					><path d="M19 12H5M11 19l-7-7 7-7" /></svg
				>
				アプリの一覧へ
			</a>
		</nav>
	</div>
</article>
