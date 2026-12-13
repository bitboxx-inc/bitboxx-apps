<script lang="ts">
	import { base } from '$app/paths';
	import { apps, appSlug, AGE_LABEL } from '$lib/apps';
	import LegalHeader from '$lib/components/LegalHeader.svelte';
	import LegalSection from '$lib/components/LegalSection.svelte';
	import ContactList from '$lib/components/ContactList.svelte';

	// 本文（章立て・文面）は共通の骨格。2025-01-29 の版から一字も変えていない。
	// アプリごとの申告は src/lib/apps.ts が正本で、下の表と各アプリのページに出す。
	const appList = [...apps].sort((a, b) => a.id.localeCompare(b.id));
</script>

<svelte:head>
	<title>プライバシーポリシー — bitboxx Apps</title>
	<meta name="description" content="株式会社bitboxx が提供するアプリ・サービスにおけるプライバシーポリシー。" />
</svelte:head>

<LegalHeader title="プライバシーポリシー" updated="2025.01.29" scope="bitboxx が提供するすべてのアプリ・サービス" />

<div class="max-w-site mx-auto px-5 md:px-10 pb-20 md:pb-28">
	<article class="border-t border-ink">
		<LegalSection heading="前文">
			<div class="space-y-5">
				<p>本プライバシーポリシーは、bitboxx（以下「当社」）が提供するアプリおよび関連サービス（以下「本サービス」）のプライバシー保護に関する方針を定めるものです。</p>
				<p>本ポリシーは、当社のすべてのアプリ・サービスに適用され、ユーザーの個人情報およびプライバシーの保護を最優先に考えています。</p>
				<p class="font-medium text-ink">各アプリの 対象年齢・データ収集の有無 については、アプリ内で以下のように明記されます。</p>
				<div class="border-l-2 border-ink pl-5 py-1 text-[14px] text-ink/75">
					<p><span class="text-ink/55">対象年齢：</span>ALL ／ R13 ／ R18</p>
					<p><span class="text-ink/55">データ収集：</span>なし、または、ユーザーが提供する情報 ／ 自動収集される情報 ／ サードパーティによるデータ収集</p>
				</div>
			</div>
		</LegalSection>

		<LegalSection number="02" heading="収集する情報">
			<div class="space-y-7">
				<p>
					本サービスでは、アプリの機能によって以下の情報を収集する場合があります。<br />
					ただし、個々のアプリで情報を収集しない場合は、この項目は適用されません。
				</p>
				<div>
					<h3 class="font-bold text-ink">(1) ユーザーが提供する情報</h3>
					<ul class="mt-2 space-y-1">
						<li>・名前、メールアドレス、電話番号（ユーザー登録が必要な場合）</li>
						<li>・アプリ内でユーザーが入力するデータ（例：コメント、フィードバック、カスタム設定）</li>
					</ul>
				</div>
				<div>
					<h3 class="font-bold text-ink">(2) 自動的に収集される情報</h3>
					<ul class="mt-2 space-y-1">
						<li>・デバイス情報（モデル、OSバージョン、アプリのバージョン）</li>
						<li>・利用状況（アプリの操作ログ、エラーログ）</li>
						<li>・位置情報（特定のアプリで必要な場合のみ）</li>
					</ul>
				</div>
				<div>
					<h3 class="font-bold text-ink">(3) サードパーティによるデータ収集</h3>
					<p class="mt-2">本サービスは、以下の外部サービスを利用する場合があります。</p>
					<ul class="mt-2 space-y-1">
						<li><span class="text-ink">分析ツール：</span>Google Analytics、Firebase Analytics など</li>
						<li><span class="text-ink">広告：</span>AdMob、Facebook Ads、Apple Search Ads など</li>
						<li><span class="text-ink">認証：</span>Google、Apple、Facebook など</li>
					</ul>
				</div>
			</div>
		</LegalSection>

		<LegalSection number="03" heading="収集した情報の利用目的">
			<ul class="space-y-1">
				<li>・本サービスの提供・維持・改善のため</li>
				<li>・ユーザーサポートのため</li>
				<li>・バグ・不具合の修正のため</li>
				<li>・広告の配信やカスタマイズのため</li>
				<li>・法律・規制の遵守のため</li>
			</ul>
		</LegalSection>

		<LegalSection number="06" heading="児童の保護">
			<div class="space-y-5">
				<p>各アプリの対象年齢は、アプリごとに以下のように明記されます。</p>
				<div class="border-l-2 border-ink pl-5 py-1 text-[14px] text-ink/75">
					<p><span class="text-ink/55">対象年齢：</span>ALL ／ R13 ／ R18</p>
				</div>
				<ul class="space-y-1">
					<li><span class="text-ink">ALL：</span>すべての年齢のユーザーが利用可能</li>
					<li><span class="text-ink">R13：</span>13歳未満のユーザーは利用不可</li>
					<li><span class="text-ink">R18：</span>18歳未満のユーザーは利用不可</li>
				</ul>
			</div>
		</LegalSection>

		<LegalSection number="09" heading="お問い合わせ">
			<p>プライバシーに関するお問い合わせは、以下の連絡先までお願いします。</p>
			<ContactList />
		</LegalSection>
	</article>

	<!-- アプリごとの申告（apps.ts から生成。本文の外に置く） -->
	<section class="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-8" aria-labelledby="declarations">
		<div class="md:col-span-4 lg:col-span-3">
			<h2 id="declarations" class="jp-heading text-[18px] md:text-[20px] font-bold leading-[1.45] tracking-[-0.02em]">アプリごとの申告</h2>
			<p class="mt-3 text-[13px] leading-[1.9] text-ink/60 text-pretty">
				対象年齢とデータの収集は、アプリごとに申告しています。詳しくは各アプリのページへ。
			</p>
		</div>
		<div class="md:col-span-8 lg:col-span-7">
			<ul class="border-t border-ink">
				{#each appList as app}
					<li class="border-b border-ink/10">
						<a href="{base}/{appSlug(app)}" class="group grid grid-cols-[40px_1fr] sm:grid-cols-[40px_1fr_auto] gap-x-4 items-center py-4">
							<img src="{base}{app.icon}" alt="" width="40" height="40" class="app-icon w-10 h-10 border border-ink/10" loading="lazy" />
							<span class="text-[15px] font-medium transition-colors group-hover:text-sakura">{app.name}</span>
							<span class="col-start-2 sm:col-start-auto text-[13px] text-ink/65">
								{AGE_LABEL[app.targetAge]}<span class="mx-2 text-ink/25">/</span>{app.collectingData}
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</div>
