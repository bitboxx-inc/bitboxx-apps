<script lang="ts">
	import { SUPPORT_EMAIL } from '$lib/apps';
</script>

<dl class="mt-5 border-t border-ink/10">
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-[13px] text-ink/55 pt-0.5">会社名</dt>
		<dd>株式会社bitboxx</dd>
	</div>
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-[13px] text-ink/55 pt-0.5">メール</dt>
		<dd><a href="mailto:{SUPPORT_EMAIL}" class="text-link break-all">{SUPPORT_EMAIL}</a></dd>
	</div>
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-[13px] text-ink/55 pt-0.5">Webサイト</dt>
		<dd><a href="https://www.bitboxx.co.jp" class="text-link break-all">https://www.bitboxx.co.jp</a></dd>
	</div>
</dl>
