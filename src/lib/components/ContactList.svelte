<script lang="ts">
	import { SUPPORT_EMAIL } from '$lib/apps';
</script>

<dl class="mt-5 border-t border-ink/10">
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-ink/55">会社名</dt>
		<dd>株式会社bitboxx</dd>
	</div>
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-ink/55">メール</dt>
		<dd><a href="mailto:{SUPPORT_EMAIL}" class="break-all hover:text-sakura transition-colors">{SUPPORT_EMAIL}</a></dd>
	</div>
	<div class="grid grid-cols-[7rem_1fr] gap-x-4 py-3 border-b border-ink/10">
		<dt class="text-ink/55">Webサイト</dt>
		<dd><a href="https://www.bitboxx.co.jp" class="break-all hover:text-sakura transition-colors">https://www.bitboxx.co.jp</a></dd>
	</div>
</dl>
