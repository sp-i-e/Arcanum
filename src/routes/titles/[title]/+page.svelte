<script>
	import { onDestroy } from 'svelte';
	import { home } from '$lib/store/home.svelte';
	import TitleSidebar from '$lib/components/sidebar/TitleSidebar.svelte';
	// import ExternalLink from '$lib/icons/ExternalLink.svelte';
	import { getBanner } from '$lib/utils/images/banner.js';
	import RenderContent from '$lib/components/content/RenderContent.svelte';
	let { data } = $props();

	$effect(() => {
		home.value = {
			bannerProps: {
				image: getBanner(data?.bannerProps?.image),
				bannerPosition: 'top',
			},
			heroProps: {
				title: data?.bannerProps?.title || '',
				heroChildren: heroFooter,
				breadcrumbs: data?.bannerProps?.breadcrumbs || [],
			},
		};
	});
	onDestroy(() => {
		home.clear();
	});
</script>

<svelte:head>
	<title>Mobile Legends</title>
	<meta name="description" content="Arcanum" />
</svelte:head>

{#snippet heroFooter()}
	<div class="h-20"></div>
{/snippet}

<TitleSidebar active={data?.pathName} data={data?.nav?.data}>
	{#each data?.content?.data as content}
		<div class="mb-10">
			<div class="font-mono text-lg font-bold">{content?.title}</div>
			<div class="divider divider-info"></div>
			{#if content?.['content_type'] === 'link'}
				<div class="border-info border-l-3 pl-6">
					<RenderContent
						data={content}
						linkClass="my-2 flex items-center gap-1"
						linkIconClass="text-info"
					/>
				</div>
			{:else}
				<RenderContent data={content} />
			{/if}
		</div>
	{/each}
</TitleSidebar>
