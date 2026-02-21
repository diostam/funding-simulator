<script lang="ts">
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<title>Startup Funding Simulator</title>
	<meta name="description" content="Interactive tool to understand startup funding instruments and their impact on founder ownership" />
</svelte:head>

<div class="min-h-screen bg-surface">
	{@render children()}
</div>
