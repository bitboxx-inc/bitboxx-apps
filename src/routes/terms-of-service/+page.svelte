<script lang="ts">
	import { base } from '$app/paths';
	import LegalHeader from '$lib/components/LegalHeader.svelte';
	import LegalSection from '$lib/components/LegalSection.svelte';
	import ContactList from '$lib/components/ContactList.svelte';

	// 本文は 2025-01-29 の版から一字も変えていない（体裁だけ変更）。
</script>

<svelte:head>
	<title>利用規約 — bitboxx Apps</title>
	<meta name="description" content="株式会社bitboxx が提供するアプリ・サービスの利用規約。" />
</svelte:head>

<LegalHeader title="利用規約" updated="2025.01.29" scope="bitboxx が提供するすべてのアプリ・サービス" />

<div class="max-w-site mx-auto px-5 md:px-10 pb-20 md:pb-28">
	<article class="border-t border-ink">
		<LegalSection heading="前文">
			<p>
				本利用規約（以下「本規約」）は、bitboxx（以下「当社」）が提供するアプリおよび関連サービス（以下「本サービス」）の利用条件を定めるものです。本サービスを利用することにより、利用者（以下「ユーザー」）は本規約に同意したものとみなされます。
			</p>
		</LegalSection>

		<LegalSection number="第02条" heading="利用規約の変更">
			<p>
				当社は、必要に応じて本規約を変更することができるものとします。規約の変更後も本サービスを継続して利用する場合、ユーザーは変更後の規約に同意したものとみなされます。
			</p>
		</LegalSection>

		<LegalSection number="第03条" heading="ユーザーの責任">
			<ul class="space-y-1">
				<li>・ユーザーは、本サービスを利用する際、適用される法令および本規約を遵守するものとします。</li>
				<li>・アカウント登録が必要な場合、ユーザーは正確かつ最新の情報を提供する必要があります。</li>
				<li>・ユーザーが提供した情報の管理はユーザー自身が行い、不正使用による損害について当社は責任を負いません。</li>
			</ul>
		</LegalSection>

		<LegalSection number="第04条" heading="禁止事項">
			<p>ユーザーは、本サービスの利用にあたり、以下の行為を禁止します。</p>
			<ul class="mt-3 space-y-1">
				<li>・違法行為または犯罪行為を助長する行為</li>
				<li>・当社または第三者の知的財産権、プライバシー権、名誉権を侵害する行為</li>
				<li>・本サービスの運営を妨害する行為（ハッキング、改ざんなど）</li>
				<li>・本サービスを不正利用する行為（スパム、詐欺など）</li>
				<li>・その他、当社が不適切と判断する行為</li>
			</ul>
		</LegalSection>

		<LegalSection number="第05条" heading="免責事項">
			<ul class="space-y-1">
				<li>・本サービスは「現状のまま」提供され、当社は明示的または黙示的な保証を一切行いません。</li>
				<li>・当社は、本サービスの中断、停止、変更、削除等によりユーザーに生じた損害について、一切の責任を負いません。</li>
				<li>・当社は、本サービスを通じて提供される情報の正確性、最新性、完全性について保証しません。</li>
				<li>・本サービスの利用に関連してユーザー間で生じたトラブルについて、当社は関与せず、一切の責任を負いません。</li>
			</ul>
		</LegalSection>

		<LegalSection number="第06条" heading="個人情報の取り扱い">
			<p>
				当社は、ユーザーの個人情報を適切に管理し、当社の
				<a href="{base}/privacy-policy" class="underline underline-offset-4 decoration-ink/30 hover:text-sakura hover:decoration-sakura transition-colors">プライバシーポリシー</a>
				に基づいて取り扱います。
			</p>
		</LegalSection>

		<LegalSection number="第07条" heading="準拠法および管轄">
			<p>
				本規約の解釈および適用については、日本国の法律を準拠法とし、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
			</p>
		</LegalSection>

		<LegalSection number="第08条" heading="お問い合わせ">
			<p>本規約に関するお問い合わせは、以下の連絡先までお願いします。</p>
			<ContactList />
		</LegalSection>
	</article>
</div>
