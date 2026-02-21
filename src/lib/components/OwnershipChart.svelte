<script lang="ts">
	interface Props {
		founderPercent: number;
		investorPercent: number;
		optionPoolPercent: number;
	}

	let { founderPercent, investorPercent, optionPoolPercent }: Props = $props();

	const size = 200;
	const strokeWidth = 40;
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const cx = size / 2;
	const cy = size / 2;

	interface Segment {
		label: string;
		percent: number;
		color: string;
		offset: number;
	}

	const segments = $derived.by(() => {
		const total = founderPercent + investorPercent + optionPoolPercent;
		const items: Segment[] = [];
		let currentOffset = 0;

		if (founderPercent > 0) {
			items.push({
				label: 'Founder',
				percent: founderPercent,
				color: '#3b82f6',
				offset: currentOffset
			});
			currentOffset += (founderPercent / total) * circumference;
		}
		if (investorPercent > 0) {
			items.push({
				label: 'Investor',
				percent: investorPercent,
				color: '#f59e0b',
				offset: currentOffset
			});
			currentOffset += (investorPercent / total) * circumference;
		}
		if (optionPoolPercent > 0) {
			items.push({
				label: 'Option Pool',
				percent: optionPoolPercent,
				color: '#22c55e',
				offset: currentOffset
			});
		}
		return items;
	});

	const total = $derived(founderPercent + investorPercent + optionPoolPercent);
</script>

<div class="flex flex-col items-center gap-4">
	<svg width={size} height={size} viewBox="0 0 {size} {size}" class="drop-shadow-sm">
		<!-- Background circle -->
		<circle
			{cx}
			{cy}
			r={radius}
			fill="none"
			stroke="#e2e8f0"
			stroke-width={strokeWidth}
		/>
		<!-- Segments -->
		{#each segments as seg (seg.label)}
			<circle
				{cx}
				{cy}
				r={radius}
				fill="none"
				stroke={seg.color}
				stroke-width={strokeWidth}
				stroke-dasharray="{(seg.percent / total) * circumference} {circumference}"
				stroke-dashoffset={-seg.offset}
				transform="rotate(-90 {cx} {cy})"
				class="transition-all duration-500 ease-out"
			/>
		{/each}
		<!-- Center text -->
		<text x={cx} y={cy - 8} text-anchor="middle" class="fill-slate-800 text-2xl font-bold">
			{founderPercent.toFixed(1)}%
		</text>
		<text x={cx} y={cy + 12} text-anchor="middle" class="fill-slate-500 text-xs">
			Founder
		</text>
	</svg>

	<!-- Legend -->
	<div class="flex flex-wrap justify-center gap-4 text-sm">
		{#each segments as seg (seg.label)}
			<div class="flex items-center gap-1.5">
				<div class="h-3 w-3 rounded-full" style="background-color: {seg.color}"></div>
				<span class="text-slate-600">{seg.label}</span>
				<span class="font-semibold tabular-nums text-slate-800">{seg.percent.toFixed(1)}%</span>
			</div>
		{/each}
	</div>
</div>
