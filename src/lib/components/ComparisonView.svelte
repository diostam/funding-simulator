<script lang="ts">
	import type { ExitScenario } from '$lib/calculations/exit-scenarios';
	import { calculateExitScenarios } from '$lib/calculations/exit-scenarios';
	import { calculateSafe } from '$lib/calculations/safe';
	import { calculateConvertibleNote } from '$lib/calculations/convertible-note';
	import { calculatePricedRound } from '$lib/calculations/priced-round';
	import { fundingTypes, getDefaultParams, type FundingType } from '$lib/data/funding-types';
	import ParameterPanel from './ParameterPanel.svelte';
	import OwnershipChart from './OwnershipChart.svelte';
	import ExitPayoutChart from './ExitPayoutChart.svelte';

	interface Props {
		primaryType: FundingType;
		primaryOwnership: {
			founderPercent: number;
			investorPercent: number;
			optionPoolPercent: number;
		};
		primaryExitScenarios: ExitScenario[];
		primaryParams: Record<string, number | boolean>;
	}

	let { primaryType, primaryOwnership, primaryExitScenarios, primaryParams }: Props = $props();

	const otherTypes = $derived(fundingTypes.filter((ft) => ft.id !== primaryType));
	let compareType: FundingType | null = $state(null);
	let compareParams: Record<string, number | boolean> = $state({});

	function selectCompare(type: FundingType) {
		compareType = type;
		compareParams = getDefaultParams(type);
		// Copy matching params from primary
		for (const key of Object.keys(primaryParams)) {
			if (key in compareParams) {
				compareParams[key] = primaryParams[key];
			}
		}
	}

	const compareOwnership = $derived.by(() => {
		if (!compareType) return null;
		const p = compareParams;
		if (compareType === 'safe') {
			return calculateSafe({
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				valuationCap: (p.valuationCap as number) ?? 10_000_000,
				discountRate: (p.discountRate as number) ?? 20,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? true,
				founderOwnership: 100
			});
		} else if (compareType === 'convertible-note') {
			return calculateConvertibleNote({
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				valuationCap: (p.valuationCap as number) ?? 10_000_000,
				discountRate: (p.discountRate as number) ?? 20,
				interestRate: (p.interestRate as number) ?? 6,
				monthsToConversion: (p.monthsToConversion as number) ?? 18,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? true,
				founderOwnership: 100
			});
		} else {
			return calculatePricedRound({
				preMoneyValuation: (p.preMoneyValuation as number) ?? 10_000_000,
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? false,
				founderOwnership: 100
			});
		}
	});

	const compareExitScenarios = $derived.by(() => {
		if (!compareOwnership) return [];
		return calculateExitScenarios({
			investmentAmount: (compareParams.investmentAmount as number) ?? 1_000_000,
			founderPercent: compareOwnership.founderPercent,
			investorPercent: compareOwnership.investorPercent,
			liquidationPreference: 1,
			participatingPreferred: false
		});
	});

	const primaryName = $derived(fundingTypes.find((ft) => ft.id === primaryType)?.shortName ?? '');
	const compareName = $derived(
		compareType ? fundingTypes.find((ft) => ft.id === compareType)?.shortName ?? '' : ''
	);
</script>

<div class="rounded-xl border border-slate-200 bg-white p-6">
	<h3 class="mb-4 text-lg font-bold text-slate-800">Compare with Another Type</h3>

	{#if !compareType}
		<div class="flex gap-3">
			{#each otherTypes as ft (ft.id)}
				<button
					class="rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:border-primary-400 hover:text-primary-600"
					onclick={() => selectCompare(ft.id)}
				>
					Compare with {ft.shortName}
				</button>
			{/each}
		</div>
	{:else if compareOwnership}
		<div class="mb-4 flex items-center justify-between">
			<div class="flex gap-2">
				{#each otherTypes as ft (ft.id)}
					<button
						class="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors {compareType === ft.id
							? 'bg-primary-100 text-primary-700'
							: 'text-slate-500 hover:bg-slate-100'}"
						onclick={() => selectCompare(ft.id)}
					>
						{ft.shortName}
					</button>
				{/each}
			</div>
			<button
				class="text-sm text-slate-400 hover:text-slate-600"
				onclick={() => (compareType = null)}
			>
				Close comparison
			</button>
		</div>

		<div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
			<!-- Primary -->
			<div>
				<h4 class="mb-3 text-center font-semibold text-primary-600">{primaryName}</h4>
				<OwnershipChart
					founderPercent={primaryOwnership.founderPercent}
					investorPercent={primaryOwnership.investorPercent}
					optionPoolPercent={primaryOwnership.optionPoolPercent}
				/>
			</div>

			<!-- Compare -->
			<div>
				<h4 class="mb-3 text-center font-semibold text-amber-600">{compareName}</h4>
				<div class="mb-4">
					<ParameterPanel fundingType={compareType} bind:params={compareParams} />
				</div>
				<OwnershipChart
					founderPercent={compareOwnership.founderPercent}
					investorPercent={compareOwnership.investorPercent}
					optionPoolPercent={compareOwnership.optionPoolPercent}
				/>
			</div>
		</div>

		<!-- Side-by-side ownership diff -->
		<div class="mt-6 rounded-lg bg-slate-50 p-4">
			<h4 class="mb-2 text-sm font-semibold text-slate-700">Ownership Difference</h4>
			<div class="grid grid-cols-3 gap-4 text-center text-sm">
				<div>
					<div class="text-slate-500">Founder</div>
					<div class="font-bold tabular-nums {primaryOwnership.founderPercent >= compareOwnership.founderPercent ? 'text-accent-600' : 'text-red-500'}">
						{primaryOwnership.founderPercent >= compareOwnership.founderPercent ? '+' : ''}{(primaryOwnership.founderPercent - compareOwnership.founderPercent).toFixed(1)}%
					</div>
					<div class="text-xs text-slate-400">{primaryName} vs {compareName}</div>
				</div>
				<div>
					<div class="text-slate-500">Investor</div>
					<div class="font-bold tabular-nums {primaryOwnership.investorPercent <= compareOwnership.investorPercent ? 'text-accent-600' : 'text-red-500'}">
						{primaryOwnership.investorPercent <= compareOwnership.investorPercent ? '' : '+'}{(primaryOwnership.investorPercent - compareOwnership.investorPercent).toFixed(1)}%
					</div>
					<div class="text-xs text-slate-400">{primaryName} vs {compareName}</div>
				</div>
				<div>
					<div class="text-slate-500">Option Pool</div>
					<div class="font-bold tabular-nums text-slate-700">
						{(primaryOwnership.optionPoolPercent - compareOwnership.optionPoolPercent).toFixed(1)}%
					</div>
					<div class="text-xs text-slate-400">{primaryName} vs {compareName}</div>
				</div>
			</div>
		</div>

		<!-- Side-by-side exit comparison -->
		<div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
			<div>
				<h4 class="mb-2 text-center text-sm font-semibold text-primary-600">
					{primaryName} Exit Payouts
				</h4>
				<ExitPayoutChart scenarios={primaryExitScenarios} />
			</div>
			<div>
				<h4 class="mb-2 text-center text-sm font-semibold text-amber-600">
					{compareName} Exit Payouts
				</h4>
				<ExitPayoutChart scenarios={compareExitScenarios} />
			</div>
		</div>
	{/if}
</div>
