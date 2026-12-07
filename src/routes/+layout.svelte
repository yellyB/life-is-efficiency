<script lang="ts">
	let { children } = $props();
</script>

<main>
	{@render children()}
</main>

<style>
	:global(body) {
		margin: 0;
		color: #1f2937;
		background: #fff;
		font-family:
			-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Noto Sans KR',
			'Segoe UI', sans-serif;
		line-height: 1.7;
		word-break: keep-all;
		overflow-wrap: break-word;
	}

	main {
		padding: 40px 20px 80px;
	}

	:global(a) {
		color: #2563eb;
		text-underline-offset: 3px;
	}

	:global(h1) {
		margin: 0 0 8px;
		line-height: 1.3;
	}

	:global(article h2),
	:global(article h3),
	:global(article h4) {
		margin: 2em 0 0.6em;
		line-height: 1.35;
	}

	:global(article p),
	:global(article ul),
	:global(article ol) {
		margin: 0.9em 0;
	}

	:global(article li + li) {
		margin-top: 0.25em;
	}

	:global(article img) {
		max-width: 100%;
		height: auto;
	}

	:global(article table) {
		display: block;
		max-width: 100%;
		overflow-x: auto;
		border-collapse: collapse;
		margin: 1.2em 0;
	}

	:global(article th),
	:global(article td) {
		padding: 6px 12px;
		border: 1px solid #e5e7eb;
	}

	:global(article th) {
		background: #f3f4f6;
	}

	:global(article blockquote) {
		margin: 1.2em 0;
		padding: 0.2em 1em;
		border-left: 4px solid #d1d5db;
		color: #4b5563;
	}

	:global(article hr) {
		margin: 2em 0;
		border: 0;
		border-top: 1px solid #e5e7eb;
	}

	:global(:not(pre) > code) {
		padding: 0.15em 0.4em;
		border-radius: 4px;
		background: #f3f4f6;
		font-size: 0.9em;
	}

	:global(article pre) {
		overflow-x: auto;
		line-height: 1.55;
	}
</style>
