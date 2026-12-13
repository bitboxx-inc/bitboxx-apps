<script lang="ts">
	import { base } from '$app/paths';
	import { AGE_LABEL, SUPPORT_EMAIL, appStoreUrl, supportMailto, type App } from '$lib/apps';

	export let app: App;

	// 公式のパネルと同じ文法: 頭の帯（← 戻る … ◢ 欧文）、sakura の線から始まる節ラベル、
	// mono の番号付きの節、縦罫の向こうの斜体の一文。sakura はこのページでは名前の句点だけ。
</script>

<article class="max-w-[1280px] mx-auto px-5 md:px-9">
	<!-- パネルの頭 -->
	<div class="mt-8 md:mt-12 flex items-center justify-between gap-6 py-4 border-y border-ink/10">
		<a href="{base}/" class="font-techno text-[9px] md:text-[10px] tracking-[0.2em] text-ink/70 hover:text-ink transition-colors"
			>← アプリの目次</a
		>
		<p class="panel-en">SUPPORT</p>
	</div>

	<!-- 名前と要約 -->
	<header class="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-10 pt-14 md:pt-20 pb-14 md:pb-20">
		<div class="md:col-span-8">
			<div class="flex items-center gap-4">
				<img src="{base}{app.icon}" alt="" width="40" height="40" class="w-9 h-9 md:w-10 md:h-10 rounded-[22%]" />
				<p class="font-mono text-[11px] tracking-[0.12em] text-ink/50">
					<time datetime={app.released.replaceAll('.', '-')}>{app.released}</time> 公開
				</p>
			</div>
			<h1 class="mt-7 jp-heading font-light text-[34px] md:text-[54px] leading-[1.3] tracking-[0.03em]">
				{app.name}<span class="text-sakura">.</span>
			</h1>
			<p class="mt-8 md:mt-10 max-w-2xl text-[17px] md:text-[20px] leading-[2] tracking-[0.02em] text-ink text-pretty">
				{app.summary}
			</p>
		</div>
		<!-- 仕様の書き付け（右の柱） -->
		<dl class="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 self-end grid grid-cols-[5.5rem_1fr] gap-y-2.5 text-[13px]">
			<dt class="text-ink/50">価格</dt>
			<dd>{app.price}</dd>
			<dt class="text-ink/50">対応</dt>
			<dd>{app.devices}<span class="text-ink/40">、</span>{app.minOs}</dd>
			<dt class="text-ink/50">カテゴリ</dt>
			<dd>{app.category}</dd>
			<dt class="text-ink/50">入手</dt>
			<dd>
				<a href={appStoreUrl(app)} target="_blank" rel="noreferrer" class="text-link">App Store で見る ↗</a>
			</dd>
		</dl>
	</header>

	<!-- 01 このアプリについて: 説明は段落で書く。右に斜体の一文、下に小さな図版 -->
	<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 py-12 md:py-16 border-t border-ink/15" aria-labelledby="about">
		<div class="md:col-span-2">
			<p class="font-mono text-[11px] tracking-[0.3em] text-ink/50">01</p>
			<h2 id="about" class="mt-2 text-[15px] text-ink">このアプリについて</h2>
		</div>
		<div class="md:col-span-6 space-y-6 text-[15px] md:text-[16px] leading-[2.15] text-ink/80 text-pretty">
			{#each app.story as paragraph}<p>{paragraph}</p>{/each}
		</div>
		<p class="md:col-span-4 md:pl-8 md:border-l md:border-ink/15 font-display italic text-[18px] md:text-[21px] leading-[1.7] text-ink">
			{app.description}
		</p>

		{#if app.images.length}
			<div class="md:col-span-10 md:col-start-3 mt-6 md:mt-10">
				<ul class="flex flex-wrap items-end gap-x-6 gap-y-8">
					{#each app.images as image, i}
						<li class="quiet-figure">
							<figure>
								<img
									src="{base}{image.src}"
									alt="{app.name} の画面 {i + 1}"
									loading="lazy"
									class={`block w-auto border border-ink/10 ${image.orientation === 'landscape' ? 'h-[92px] md:h-[118px]' : 'h-[200px] md:h-[240px]'}`}
								/>
								<figcaption class="mt-2.5 font-mono text-[10px] tracking-[0.12em] text-ink/45">fig. {i + 1}</figcaption>
							</figure>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
	</section>

	<!-- 02 申告 -->
	<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 py-12 md:py-16 border-t border-ink/15" aria-labelledby="declaration">
		<div class="md:col-span-2">
			<p class="font-mono text-[11px] tracking-[0.3em] text-ink/50">02</p>
			<h2 id="declaration" class="mt-2 text-[15px] text-ink">このアプリの申告</h2>
		</div>
		<div class="md:col-span-8">
			<dl class="text-[15px]">
				<div class="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-y-1 py-4 border-b border-ink/10">
					<dt class="text-[13px] text-ink/55 sm:pt-0.5">対象年齢</dt>
					<dd>{AGE_LABEL[app.targetAge]}<span class="ml-3 font-mono text-[11px] text-ink/45">{app.targetAge}</span></dd>
				</div>
				<div class="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-y-1 py-4 border-b border-ink/10">
					<dt class="text-[13px] text-ink/55 sm:pt-0.5">データの収集</dt>
					<dd>{app.collectingData}</dd>
				</div>
				{#if app.privacyNotes?.length}
					<div class="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-y-1 py-4 border-b border-ink/10">
						<dt class="text-[13px] text-ink/55 sm:pt-0.5">補足</dt>
						<dd class="space-y-2 leading-[2] text-ink/80 text-pretty">
							{#each app.privacyNotes as note}<p>{note}</p>{/each}
						</dd>
					</div>
				{/if}
			</dl>
			<p class="mt-6 text-[14px] leading-[2.1] text-ink/65 text-pretty">
				この申告がこのアプリの正本です。情報の利用目的や取り扱いの決まりは
				<a href="{base}/privacy-policy" class="text-link text-ink">プライバシーポリシー</a>、利用の条件は
				<a href="{base}/terms-of-service" class="text-link text-ink">利用規約</a>
				にあります。ダウンロードと使用をもって、これらに同意したものとみなします。
			</p>
		</div>
	</section>

	<!-- 03 サポート: ボタンにせず、宛先そのものを見せる -->
	<section class="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 py-12 md:py-16 border-t border-ink/15" aria-labelledby="support">
		<div class="md:col-span-2">
			<p class="font-mono text-[11px] tracking-[0.3em] text-ink/50">03</p>
			<h2 id="support" class="mt-2 text-[15px] text-ink">サポート</h2>
		</div>
		<div class="md:col-span-8">
			<p class="text-[13px] text-ink/55">宛先</p>
			<a href={supportMailto(app)} class="mt-2 inline-block text-link text-[20px] md:text-[28px] font-light tracking-[0.02em] break-all"
				>{SUPPORT_EMAIL}</a
			>
			<p class="mt-7 max-w-2xl text-[15px] leading-[2.1] text-ink/75 text-pretty">
				使い方の質問や不具合は、メールでお知らせください。件名に「{app.name}」と入れ、端末の機種、iOS とアプリのバージョン、起きたこととその直前の操作を書き添えていただくと、状況を確かめやすくなります。
			</p>
		</div>
	</section>

	<div class="pt-10 pb-20 md:pb-28 border-t border-ink/15">
		<a href="{base}/" class="font-techno text-[9px] md:text-[10px] tracking-[0.2em] text-ink/70 hover:text-ink transition-colors">← アプリの目次</a>
	</div>
</article>
