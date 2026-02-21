<script lang="ts">
	import { parameterConfigs, toggleConfigs, type FundingType } from '$lib/data/funding-types';
	import GlossaryTooltip from './GlossaryTooltip.svelte';

	interface Props {
		fundingType: FundingType;
		params: Record<string, number | boolean>;
	}

	let { fundingType, params = $bindable() }: Props = $props();

	const configs = $derived(parameterConfigs[fundingType]);
	const toggles = $derived(toggleConfigs[fundingType]);

	function formatValue(value: number, format: 'currency' | 'percent' | 'months'): string {
		if (format === 'currency') {
			if (value >= 1_000_000) {
				return `$${(value / 1_000_000).toFixed(1)}M`;
			}
			return `$${(value / 1_000).toFixed(0)}K`;
		}
		if (format === 'percent') {
			return `${value}%`;
		}
		return `${value} mo`;
	}
</script>

<div class="space-y-5">
	{#each configs as config (config.key)}
		<div>
			<div class="mb-2 flex items-center justify-between">
				<label class="text-sm font-medium text-slate-700" for={config.key}>
					{#if config.glossaryKey}
						<GlossaryTooltip term={config.glossaryKey}>{config.label}</GlossaryTooltip>
					{:else}
						{config.label}
					{/if}
				</label>
				<span class="rounded-md bg-slate-100 px-2 py-0.5 text-sm font-semibold tabular-nums text-slate-800">
					{formatValue(params[config.key] as number, config.format)}
				</span>
			</div>
			<input
				id={config.key}
				type="range"
				min={config.min}
				max={config.max}
				step={config.step}
				bind:value={params[config.key]}
				class="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-primary-500"
			/>
			<div class="mt-1 flex justify-between text-xs text-slate-400">
				<span>{formatValue(config.min, config.format)}</span>
				<span>{formatValue(config.max, config.format)}</span>
			</div>
			{#if config.founderHint}
				<div class="mt-1.5 flex items-start gap-1 text-xs {config.founderHint.sentiment === 'positive' ? 'text-emerald-600' : config.founderHint.sentiment === 'negative' ? 'text-red-500' : 'text-amber-500'}">
					<span class="mt-px shrink-0 font-medium">{config.founderHint.sentiment === 'positive' ? '↑' : config.founderHint.sentiment === 'negative' ? '↓' : '↔'}</span>
					<span>{config.founderHint.text}</span>
				</div>
			{/if}
		</div>
	{/each}

	{#if toggles.length > 0}
		<div class="border-t border-slate-100 pt-4">
			{#each toggles as toggle (toggle.key)}
				<div>
					<div class="mb-2 text-sm font-medium text-slate-700">{toggle.label}</div>
					<div class="inline-flex rounded-lg bg-slate-100 p-0.5">
						<button
							class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors {params[toggle.key] ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}"
							onclick={() => (params[toggle.key] = true)}
						>
							{toggle.trueLabel}
						</button>
						<button
							class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors {!params[toggle.key] ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}"
							onclick={() => (params[toggle.key] = false)}
						>
							{toggle.falseLabel}
						</button>
					</div>
					{#if toggle.founderHint}
						<div class="mt-1.5 flex items-start gap-1 text-xs {toggle.founderHint.sentiment === 'positive' ? 'text-emerald-600' : toggle.founderHint.sentiment === 'negative' ? 'text-red-500' : 'text-amber-500'}">
							<span class="mt-px shrink-0 font-medium">{toggle.founderHint.sentiment === 'positive' ? '↑' : toggle.founderHint.sentiment === 'negative' ? '↓' : '↔'}</span>
							<span>{toggle.founderHint.text}</span>
						</div>
					{/if}
					<p class="mt-2 text-xs leading-relaxed text-slate-400">{toggle.educationalNote}</p>
				</div>
			{/each}
		</div>
	{/if}
</div>
