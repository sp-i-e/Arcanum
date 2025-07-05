<script>
	import { onDestroy } from 'svelte';
	import { home } from '$lib/store/home.svelte';
	import { formatDate } from '$lib/utils/datetime.js';
	import { getTwitterImage } from '$lib/utils/images/twiiter';
	// import { Tweet } from 'sveltekit-tweet';
	// import { Tweet } from 'react-tweet';
	let { data } = $props();
	$effect(() => {
		home.value = {
			bannerProps: {
				image: data?.data?.image,
			},
			heroProps: {
				heroChildren: heroFooter,
			},
		};
	});
	onDestroy(() => {
		home.clear();
	});
</script>

<svelte:head>
	<title>Blog</title>
	<meta name="description" content="Arcanum" />
</svelte:head>

{#snippet heroFooter()}
	<div class="h-30"></div>
{/snippet}

<!-- Blog Article -->
<div class="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8">
	<div class="grid gap-y-8 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-0">
		<!-- Content -->
		<div class="lg:col-span-2">
			<div class="py-8 lg:pe-8">
				<div class="space-y-5 lg:space-y-8">
					<div class="flex items-center gap-x-5 font-mono">
						<a
							href="/titles/{data?.data?.tenantSlug}"
							target="_blank"
							class="badge badge-md badge-soft badge-info"
						>
							{data?.data?.tenantName}
						</a>
						<p class="text-xs text-neutral-200 sm:text-sm">
							{formatDate(data?.data?.publishDate)}
						</p>
					</div>
					<h2 class="mt-5 text-3xl font-bold lg:text-5xl">
						{data?.data?.title}
					</h2>
					<div class="my-10 flex justify-center">
						<!-- <Tweet tweet={data?.tweet} /> -->
						<!-- <Tweet id="1628832338187636740" /> -->
					</div>
				</div>
			</div>
		</div>
		<!-- End Content -->

		<!-- Sidebar -->
		<div
			class="lg:col-span-1 lg:h-full lg:w-full lg:bg-linear-to-r lg:from-gray-50 lg:via-transparent lg:to-transparent dark:from-neutral-800"
		>
			<div class="sticky start-0 top-0 py-8 lg:ps-8">
				<!-- Avatar Media -->
				<div class="group flex items-center gap-x-3">
					<div class="block shrink-0 focus:outline-hidden">
						<img
							class="size-10 rounded-full"
							src={getTwitterImage(data?.data?.tenantTwitter?.image)}
							alt="Avatar"
						/>
					</div>
					<div class="group block grow focus:outline-hidden">
						<h5
							class="text-sm font-semibold text-neutral-200 group-hover:text-neutral-400 group-focus:text-neutral-400"
						>
							{data?.data?.tenantTwitter?.accountUsername}
						</h5>
						<p class="text-sm text-neutral-500">
							@{data?.data?.tenantTwitter?.accountTag}
						</p>
					</div>
					<div class="grow">
						<div class="flex justify-end">
							<a
								target="_blank"
								href="https://x.com/{data?.data?.tenantTwitter?.accountTag}"
								class="btn btn-soft btn-sm btn-info">Follow</a
							>
						</div>
					</div>
				</div>
				<!-- End Avatar Media -->
				<div class="divider"></div>
				<div class="space-y-6">
					<!-- Media -->
					<a
						target="_blank"
						class="group flex items-center gap-x-6 focus:outline-hidden"
						href="/blogs/1234"
					>
						<div class="grow">
							<span
								class="text-sm font-bold text-neutral-200 group-hover:text-neutral-400 group-focus:text-neutral-400"
							>
								Reverse: 1999 CN - 2nd Anniversary Preview
							</span>
						</div>
						<div class="size-20 shrink-0 overflow-hidden rounded-lg">
							<img
								class="size-full rounded-lg object-cover"
								src="https://blog.prydwen.gg/wp-content/uploads/2025/05/Blog_Banner.png"
								alt="Blog thumbnail"
							/>
						</div>
					</a>
					<!-- End Media -->
				</div>
			</div>
		</div>
		<!-- End Sidebar -->
	</div>
</div>

<!-- End Blog Article -->
