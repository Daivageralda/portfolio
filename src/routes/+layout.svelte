<script>
	import '../app.css';
	import { theme } from '$lib/stores/theme.svelte';
	let { children } = $props();

	$effect(() => {
		if (theme.current === 'dark') {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	});
</script>

{@render children()}
