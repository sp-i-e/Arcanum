<script>
	import { onDestroy, onMount } from 'svelte';
	import { home } from '$lib/store/home.svelte';
	import { slide } from 'svelte/transition';
	import TitleSidebar from '$lib/components/sidebar/TitleSidebar.svelte';
	import { getBanner } from '$lib/utils/images/banner';

	const { data } = $props();
	let showFilters = $state(false);
	let formFilters = $state({
		query: '',
		role: '',
		lane: '',
		speciality: '',
	});

	onMount(() => {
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

	const onChange = (e) => {
		formFilters[e?.target?.name] = e?.target?.value;
	};
</script>

<svelte:head>
	<title>Mobile Legends | Characters</title>
	<meta name="description" content="Arcanum" />
</svelte:head>

{#snippet heroFooter()}
	<div class="flex w-full flex-col gap-2 pt-5 md:w-lg md:flex-row">
		{#if data?.bannerProps?.['filter_enabled']}
			<button
				onclick={() => (showFilters = !showFilters)}
				class="btn btn-success"
				class:btn-outline={!showFilters}>Show filters</button
			>
			{#if data?.bannerProps?.['search_filter']?.enabled}
				<input
					bind:value={formFilters.query}
					type="text"
					name="query"
					placeholder="Type here"
					class="input border-success bg-base-200/50 w-full"
				/>
			{/if}
		{/if}
	</div>
	{#if showFilters}
		<div
			in:slide={{ duration: 200 }}
			out:slide={{ duration: 200 }}
			class="card bg-base-100/60 mt-5 w-full p-5 text-left shadow-sm"
		>
			{#each data?.bannerProps?.filters as filter, i}
				{#if i !== 0}
					<div class="divider"></div>
				{/if}
				<p class="my-3">{filter?.label}</p>
				<form
					onchange={onChange}
					class="hide-scrollbar flex-nowrap overflow-scroll filter"
				>
					<input
						onclick={() => onChange({ target: { name: 'role', value: null } })}
						class="btn btn-soft btn-success btn-square"
						type="reset"
						name="title"
						value="×"
					/>
					{#each filter?.values as value}
						<input
							class="btn btn-soft btn-success"
							type="radio"
							name="role"
							aria-label={value}
							{value}
							checked={formFilters?.[filter?.name] === value}
						/>
					{/each}
				</form>
			{/each}
		</div>
	{/if}
{/snippet}

<TitleSidebar active={data?.pathName} data={data?.nav?.data}>
	<div
		class="grid grid-cols-2 gap-5 overflow-hidden p-2 sm:grid-cols-3 lg:grid-cols-4"
	>
		<a href="/titles/ml/characters/ling">
			<div
				class=" card bg-base-100 image-full hover:border-success size-80 w-full shadow-sm hover:border-1 hover:shadow-[0_0_10px_#6EFF9A]"
			>
				<figure>
					<img
						class="w-full mask-b-from-30% mask-b-to-99% object-cover"
						src="https://i.pinimg.com/736x/f3/5d/05/f35d0595110cede6b7ea647726b15daf.jpg"
						alt="Shoes"
					/>
				</figure>
				<div class="group card-body flex flex-col justify-between p-0">
					<div class="flex w-fit flex-col gap-2 p-2">
						<div class="tooltip tooltip-right">
							<div class="tooltip-content">
								<div class="bg-black-900 text-white">Jungle</div>
							</div>
							<img
								class="h-xl size-12 rounded-lg bg-black/65 p-2"
								src="https://akmweb.youngjoygame.com/web/gms/image/de611167c7310681135f0b4198137bfa.svg"
								alt=""
							/>
						</div>
					</div>
					<div class="grow-0 p-6">
						<div class="text-lg font-bold wrap-anywhere text-white">Ling</div>
						<div class="mt-2 font-mono text-xs text-white">
							Assassin | Fighter
						</div>
						<div class="mt-2 font-mono text-xs text-white">Chase | Burst</div>
					</div>
				</div>
			</div>
		</a>
		<a href="/titles/ml/characters/nolan">
			<div
				class=" card bg-base-100 image-full hover:border-success size-80 w-full shadow-sm hover:border-1 hover:shadow-[0_0_10px_#6EFF9A]"
			>
				<figure>
					<img
						class="w-full mask-b-from-30% mask-b-to-99% object-cover"
						src="https://i.pinimg.com/736x/2c/c1/e5/2cc1e5ebf63dc2eef9462c9574dcfd25.jpg"
						alt="Shoes"
					/>
				</figure>
				<div class="group card-body flex flex-col justify-between p-0">
					<div class="flex w-fit flex-col gap-2 p-2">
						<div class="tooltip tooltip-right">
							<div class="tooltip-content">
								<div class="bg-black-900 text-white">Gold Lane</div>
							</div>
							<img
								class="h-xl size-12 rounded-lg bg-black/65 p-2"
								src="https://akmweb.youngjoygame.com/web/gms/image/91f817c656908a83c2e24eecb3b70986.svg"
								alt=""
							/>
						</div>
					</div>
					<div class="grow-0 p-6">
						<div class="text-lg font-bold wrap-anywhere text-white">Kimmy</div>
						<div class="mt-2 font-mono text-xs text-white">Marksman | Mage</div>
						<div class="mt-2 font-mono text-xs text-white">Magic Damage</div>
					</div>
				</div>
			</div>
		</a>
	</div>
</TitleSidebar>

<style>
	.card figure img {
		filter: brightness(0.85);
		transition: filter 0.3s ease;
	}

	.card {
		transition: box-shadow 0.3s ease;
	}

	.card:hover {
		& figure img {
			filter: brightness(0.6);
		}
	}
</style>
