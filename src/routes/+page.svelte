<script lang="ts">
	import { calculateSafe } from '$lib/calculations/safe';
	import { calculateConvertibleNote } from '$lib/calculations/convertible-note';
	import { calculatePricedRound } from '$lib/calculations/priced-round';
	import { calculateExitScenarios } from '$lib/calculations/exit-scenarios';
	import { getDefaultParams, type FundingType } from '$lib/data/funding-types';
	import FundingTypeSelector from '$lib/components/FundingTypeSelector.svelte';
	import ParameterPanel from '$lib/components/ParameterPanel.svelte';
	import OwnershipChart from '$lib/components/OwnershipChart.svelte';
	import ExitPayoutChart from '$lib/components/ExitPayoutChart.svelte';
	import ComparisonView from '$lib/components/ComparisonView.svelte';
	import GlossaryTooltip from '$lib/components/GlossaryTooltip.svelte';

	interface OwnershipState {
		founderPercent: number;
		investorPercent: number;
		optionPoolPercent: number;
		accruedInterest?: number;
		totalConverting?: number;
		postMoneyValuation?: number;
	}

	let selectedType: FundingType = $state('safe');
	let params: Record<string, number | boolean> = $state(getDefaultParams('safe'));
	let participatingPreferred = $state(false);

	function handleTypeSelect(type: FundingType) {
		selectedType = type;
		params = getDefaultParams(type);
	}

	const ownership: OwnershipState = $derived.by(() => {
		const p = params;
		if (selectedType === 'safe') {
			return calculateSafe({
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				valuationCap: (p.valuationCap as number) ?? 10_000_000,
				discountRate: (p.discountRate as number) ?? 20,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? true,
				founderOwnership: 100
			});
		} else if (selectedType === 'convertible-note') {
			const result = calculateConvertibleNote({
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				valuationCap: (p.valuationCap as number) ?? 10_000_000,
				discountRate: (p.discountRate as number) ?? 20,
				interestRate: (p.interestRate as number) ?? 6,
				monthsToConversion: (p.monthsToConversion as number) ?? 18,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? true,
				founderOwnership: 100
			});
			return {
				founderPercent: result.founderPercent,
				investorPercent: result.investorPercent,
				optionPoolPercent: result.optionPoolPercent,
				accruedInterest: result.accruedInterest,
				totalConverting: result.totalConverting
			};
		} else {
			const result = calculatePricedRound({
				preMoneyValuation: (p.preMoneyValuation as number) ?? 10_000_000,
				investmentAmount: (p.investmentAmount as number) ?? 1_000_000,
				optionPoolPercent: (p.optionPoolPercent as number) ?? 10,
				isPostMoney: (p.isPostMoney as boolean) ?? false,
				founderOwnership: 100
			});
			return {
				founderPercent: result.founderPercent,
				investorPercent: result.investorPercent,
				optionPoolPercent: result.optionPoolPercent,
				postMoneyValuation: result.postMoneyValuation
			};
		}
	});

	const exitScenarios = $derived(
		calculateExitScenarios({
			investmentAmount: (params.investmentAmount as number) ?? 1_000_000,
			founderPercent: ownership.founderPercent,
			investorPercent: ownership.investorPercent,
			liquidationPreference: 1,
			participatingPreferred
		})
	);
</script>

<main class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
	<!-- Header -->
	<header class="mb-8 text-center">
		<h1 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
			Startup Funding Simulator
		</h1>
		<p class="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
			Understand how different funding types affect your ownership and exit payouts.
			Adjust the parameters below to see real-time impact.
		</p>
	</header>

	<!-- Funding Type Selector -->
	<section class="mb-8">
		<FundingTypeSelector selected={selectedType} onselect={handleTypeSelect} />
	</section>

	<!-- Parameters + Charts -->
	<div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
		<!-- Parameter Panel -->
		<section class="lg:col-span-4">
			<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
				<h2 class="mb-4 text-lg font-bold text-slate-800">Parameters</h2>
				<ParameterPanel fundingType={selectedType} bind:params />

				{#if selectedType === 'convertible-note' && ownership.accruedInterest != null}
					<div class="mt-4 rounded-lg bg-warm-50 p-3 text-sm">
						<div class="font-medium text-warm-500">Interest Impact</div>
						<div class="mt-1 text-slate-600">
							Accrued interest: <span class="font-semibold tabular-nums">${ownership.accruedInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
						</div>
						<div class="text-slate-600">
							Total converting: <span class="font-semibold tabular-nums">${(ownership.totalConverting ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
						</div>
					</div>
				{/if}

				<!-- Liquidation preference toggle -->
				<div class="mt-6 border-t border-slate-100 pt-4">
					<h3 class="mb-2 text-sm font-semibold text-slate-700">
						<GlossaryTooltip term="liquidation-preference">Exit Settings</GlossaryTooltip>
					</h3>
					<label class="flex cursor-pointer items-center gap-2">
						<input
							type="checkbox"
							bind:checked={participatingPreferred}
							class="h-4 w-4 rounded border-slate-300 accent-primary-500"
						/>
						<span class="text-sm text-slate-600">
							<GlossaryTooltip term="participating-preferred">Participating preferred</GlossaryTooltip>
						</span>
					</label>
				</div>
			</div>
		</section>

		<!-- Charts -->
		<section class="space-y-8 lg:col-span-8">
			<!-- Ownership Chart -->
			<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
				<h2 class="mb-4 text-lg font-bold text-slate-800">Your Ownership After Funding</h2>
				<OwnershipChart
					founderPercent={ownership.founderPercent}
					investorPercent={ownership.investorPercent}
					optionPoolPercent={ownership.optionPoolPercent}
				/>
			</div>

			<!-- Exit Payout Chart -->
			<div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
				<h2 class="mb-4 text-lg font-bold text-slate-800">Exit Payouts</h2>
				<p class="mb-4 text-sm text-slate-500">
					How much you and the investor take home at different exit valuations.
					{#if participatingPreferred}
						<span class="font-medium text-red-500">Participating preferred is on — investors get preference + pro-rata.</span>
					{:else}
						<span class="text-slate-400">Non-participating preferred — investors choose higher of preference or pro-rata.</span>
					{/if}
				</p>
				<ExitPayoutChart scenarios={exitScenarios} />
			</div>
		</section>
	</div>

	<!-- Comparison Section -->
	<section class="mt-8">
		<ComparisonView
			primaryType={selectedType}
			primaryParams={params}
			primaryOwnership={{
				founderPercent: ownership.founderPercent,
				investorPercent: ownership.investorPercent,
				optionPoolPercent: ownership.optionPoolPercent
			}}
			primaryExitScenarios={exitScenarios}
		/>
	</section>

	<!-- Footer -->
	<footer class="mt-12 border-t border-slate-200 pt-6 text-center text-sm text-slate-400">
		<p>Built as an educational tool. Not financial or legal advice. Always consult professionals.</p>
	</footer>
</main>
