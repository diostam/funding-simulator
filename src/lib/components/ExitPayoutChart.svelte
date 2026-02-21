<script lang="ts">
	import type { ExitScenario } from '$lib/calculations/exit-scenarios';

	interface Props {
		scenarios: ExitScenario[];
	}

	let { scenarios }: Props = $props();

	const chartWidth = 600;
	const chartHeight = 300;
	const padding = { top: 20, right: 20, bottom: 60, left: 80 };
	const innerWidth = chartWidth - padding.left - padding.right;
	const innerHeight = chartHeight - padding.top - padding.bottom;

	const maxPayout = $derived(
		Math.max(...scenarios.map((s) => s.founderPayout + s.investorPayout), 1)
	);

	function formatCompact(n: number): string {
		if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
		if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
		if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
		return `$${n.toFixed(0)}`;
	}

	const barGroupWidth = $derived(innerWidth / scenarios.length);
	const barWidth = $derived(Math.min(barGroupWidth * 0.7, 60));
	const gap = $derived((barGroupWidth - barWidth) / 2);
</script>

<div class="w-full overflow-x-auto">
	<svg viewBox="0 0 {chartWidth} {chartHeight}" class="w-full min-w-[400px]">
		<!-- Y-axis grid lines -->
		{#each [0, 0.25, 0.5, 0.75, 1] as tick (tick)}
			<line
				x1={padding.left}
				y1={padding.top + innerHeight * (1 - tick)}
				x2={chartWidth - padding.right}
				y2={padding.top + innerHeight * (1 - tick)}
				stroke="#e2e8f0"
				stroke-width="1"
			/>
			<text
				x={padding.left - 8}
				y={padding.top + innerHeight * (1 - tick) + 4}
				text-anchor="end"
				class="fill-slate-400"
				font-size="11"
			>
				{formatCompact(maxPayout * tick)}
			</text>
		{/each}

		<!-- Bars -->
		{#each scenarios as scenario, i (scenario.exitValuation)}
			{@const x = padding.left + i * barGroupWidth + gap}
			{@const investorHeight = (scenario.investorPayout / maxPayout) * innerHeight}
			{@const founderHeight = (scenario.founderPayout / maxPayout) * innerHeight}
			{@const totalHeight = investorHeight + founderHeight}

			<!-- Investor bar (bottom-aligned) -->
			<rect
				{x}
				y={padding.top + innerHeight - investorHeight}
				width={barWidth / 2}
				height={investorHeight}
				rx="2"
				class="transition-all duration-500 ease-out"
				fill={scenario.investorUsedPreference ? '#ef4444' : '#f59e0b'}
			/>

			<!-- Founder bar (bottom-aligned) -->
			<rect
				x={x + barWidth / 2}
				y={padding.top + innerHeight - founderHeight}
				width={barWidth / 2}
				height={founderHeight}
				rx="2"
				fill="#3b82f6"
				class="transition-all duration-500 ease-out"
			/>

			<!-- Payout labels on hover area -->
			<title>
				Exit: {formatCompact(scenario.exitValuation)}
				Founder: {formatCompact(scenario.founderPayout)}
				Investor: {formatCompact(scenario.investorPayout)}
				{scenario.investorUsedPreference ? '(Liq. Preference)' : '(Pro-rata)'}
			</title>

			<!-- X-axis label -->
			<text
				x={x + barWidth / 2}
				y={chartHeight - padding.bottom + 20}
				text-anchor="middle"
				class="fill-slate-600"
				font-size="11"
			>
				{formatCompact(scenario.exitValuation)}
			</text>

			<!-- Founder payout on top -->
			<text
				x={x + barWidth / 2}
				y={padding.top + innerHeight - Math.max(investorHeight, founderHeight) - 6}
				text-anchor="middle"
				class="fill-slate-600"
				font-size="9"
			>
				{formatCompact(scenario.founderPayout)}
			</text>
		{/each}

		<!-- X-axis label -->
		<text
			x={padding.left + innerWidth / 2}
			y={chartHeight - 5}
			text-anchor="middle"
			class="fill-slate-500"
			font-size="12"
		>
			Exit Valuation
		</text>
	</svg>

	<!-- Legend -->
	<div class="mt-3 flex flex-wrap justify-center gap-4 text-sm">
		<div class="flex items-center gap-1.5">
			<div class="h-3 w-3 rounded-full bg-blue-500"></div>
			<span class="text-slate-600">Founder Payout</span>
		</div>
		<div class="flex items-center gap-1.5">
			<div class="h-3 w-3 rounded-full bg-amber-500"></div>
			<span class="text-slate-600">Investor (Pro-rata)</span>
		</div>
		<div class="flex items-center gap-1.5">
			<div class="h-3 w-3 rounded-full bg-red-500"></div>
			<span class="text-slate-600">Investor (Liq. Preference)</span>
		</div>
	</div>
</div>
