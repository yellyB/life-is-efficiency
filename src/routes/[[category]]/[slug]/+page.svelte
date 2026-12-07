<script lang="ts">
	import 'prismjs/themes/prism.css';

	export let data;
	console.log(data);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
</svelte:head>

<article>
	<div>
		<h1>{data.meta.title}</h1>
		<p>최근 수정일 {data.meta.updated}</p>
	</div>

	<div>
		{@html data.html}
	</div>
</article>

<style>
	article {
		max-width: 720px;
		margin: 0 auto;
	}

	article > div:first-child p {
		margin: 0 0 2em;
		color: #6b7280;
		font-size: 0.9em;
	}

	:global(.code-block) {
		margin: 1em 0;
	}

	:global(.code-block .code-title) {
		display: inline-block;
		padding: 0.2em 0.8em;
		border-radius: 6px 6px 0 0;
		background: #e2e8f0;
		color: #334155;
		font-size: 0.8em;
		font-weight: 600;
	}

	:global(.code-block pre) {
		margin-top: 0;
		border-top-left-radius: 0;
	}
</style>
