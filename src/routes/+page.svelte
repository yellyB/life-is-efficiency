<script lang="ts">
	import 'prismjs/themes/prism.css';
	import { categoryLabel, postHref, sortCategories, type PostMeta } from '$lib/content.js';
	import { listFilter } from '$lib/filter.svelte.js';

	let { data } = $props();
	const posts: PostMeta[] = data.posts;
	const categories = sortCategories([
		...new Set(posts.flatMap((post) => (post.category ? [post.category] : [])))
	]);

	const filtered = $derived(
		listFilter.value === 'all' ? posts : posts.filter((p) => p.category === listFilter.value)
	);
</script>

<section>
	<h1>인생은 효율성</h1>

	<nav>
		<button class:active={listFilter.value === 'all'} onclick={() => (listFilter.value = 'all')}
			>전체</button
		>
		{#each categories as category}
			<button
				class:active={listFilter.value === category}
				onclick={() => (listFilter.value = category)}
			>
				{categoryLabel(category)}
			</button>
		{/each}
		<button class:active={listFilter.value === null} onclick={() => (listFilter.value = null)}
			>카테고리 없음</button
		>
	</nav>

	<ul>
		{#each filtered as post}
			<li>
				{#if listFilter.value === 'all' && post.category}<span class="tag"
						>[{categoryLabel(post.category)}]</span
					>{/if}
				<a href={postHref(post)}>{post.title}</a>
				<span class="date">{post.updated}</span>
			</li>
		{/each}
	</ul>
</section>

<style>
	h1 {
		text-align: center;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
		margin: 16px 0 28px;
	}

	button {
		padding: 4px 14px;
		border: 1px solid #d1d5db;
		border-radius: 999px;
		background: #fff;
		color: #4b5563;
		font: inherit;
		font-size: 0.9em;
		cursor: pointer;
	}

	button:hover {
		border-color: #9ca3af;
	}

	button.active {
		border-color: #1f2937;
		background: #1f2937;
		color: #fff;
		font-weight: 600;
	}

	ul {
		max-width: 720px;
		margin: 0 auto;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		align-items: baseline;
		gap: 8px;
		padding: 10px 0;
		border-bottom: 1px solid #f0f1f3;
	}

	li a {
		color: inherit;
		text-decoration: none;
	}

	li a:hover {
		color: #2563eb;
		text-decoration: underline;
	}

	.tag {
		flex: none;
		color: #9ca3af;
		font-size: 0.85em;
	}

	.date {
		flex: none;
		margin-left: auto;
		color: #9ca3af;
		font-size: 0.85em;
		font-variant-numeric: tabular-nums;
	}
</style>
