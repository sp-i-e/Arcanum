<script>
	import ExternalLink from '$lib/icons/ExternalLink.svelte';

	const { data, ...props } = $props();
</script>

{#if data?.['content_type'] === 'link'}
	{#each JSON.parse(data?.content) as _data}
		<div class={props?.linkClass}>
			{_data?.text}
			<a href={_data?.link} target="_blank">
				{_data?.['link_text']}
				<ExternalLink classes={props?.linkIconClass} />
			</a>
		</div>
	{/each}
{:else}
	<div>{data?.content}</div>
{/if}
