<script lang="ts">
	import { fundingTypes, type FundingType } from '$lib/data/funding-types';

	interface Props {
		selected: FundingType;
		onselect: (type: FundingType) => void;
	}

	let { selected, onselect }: Props = $props();
</script>

<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
	{#each fundingTypes as ft (ft.id)}
		<button
			class="rounded-xl border-2 p-4 text-left transition-all duration-200 {selected === ft.id
				? 'border-primary-500 bg-primary-50 shadow-md'
				: 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'}"
			onclick={() => onselect(ft.id)}
		>
			<h3 class="text-lg font-bold text-slate-800">{ft.shortName}</h3>
			{#if selected === ft.id}
				<p class="mt-2 text-sm leading-relaxed text-slate-600">{ft.description}</p>
				<div class="mt-3 space-y-2">
					<div>
						<h4 class="text-xs font-semibold uppercase tracking-wide text-accent-600">Pros for Founders</h4>
						<ul class="mt-1 space-y-1">
							{#each ft.pros as pro (pro)}
								<li class="flex items-start gap-2 text-sm text-slate-600">
									<span class="mt-0.5 text-accent-500">+</span>
									<span>{pro}</span>
								</li>
							{/each}
						</ul>
					</div>
					<div>
						<h4 class="text-xs font-semibold uppercase tracking-wide text-red-600">Cons for Founders</h4>
						<ul class="mt-1 space-y-1">
							{#each ft.cons as con (con)}
								<li class="flex items-start gap-2 text-sm text-slate-600">
									<span class="mt-0.5 text-red-400">-</span>
									<span>{con}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{:else}
				<p class="mt-1 line-clamp-2 text-sm text-slate-500">{ft.description}</p>
			{/if}
		</button>
	{/each}
</div>
