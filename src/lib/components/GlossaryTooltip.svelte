<script lang="ts">
	import { glossary } from '$lib/data/funding-types';
	import type { Snippet } from 'svelte';

	interface Props {
		term: string;
		children: Snippet;
	}

	let { term, children }: Props = $props();
	let visible = $state(false);

	const entry = $derived(glossary[term]);
</script>

<span
	role="group"
	class="relative inline-block"
	onmouseenter={() => (visible = true)}
	onmouseleave={() => (visible = false)}
>
	<span class="cursor-help border-b border-dotted border-slate-400">
		{@render children()}
	</span>

	{#if visible && entry}
		<div
			class="absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 rounded-lg bg-slate-800 px-4 py-3 text-sm leading-relaxed text-white shadow-xl"
		>
			<div class="mb-1 font-semibold text-primary-300">{entry.term}</div>
			<div class="text-slate-200">{entry.definition}</div>
			<div
				class="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-slate-800"
			></div>
		</div>
	{/if}
</span>
