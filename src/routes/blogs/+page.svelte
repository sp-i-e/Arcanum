<script>
	import Container from '$lib/components/container/Container.svelte';
	import { onDestroy, onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import { home } from '$lib/store/home.svelte';
	import BlogBanner from '$lib/images/blogs/bg.jpg';
	import BlogCard from '$lib/components/blogCard/BlogCard.svelte';
	let { data } = $props();

	let showFilters = $state(false);
	let queryString = $state('');
	let formFilters = $state({
		title: '',
		sort: '',
	});
	onMount(() => {
		home.value = {
			bannerProps: {
				image: BlogBanner,
			},
			heroProps: {
				title: 'Blog',
				description: `Discover the latest updates, event announcements, and community
				highlights related to your favorite titles.`,
				heroChildren: heroFooter,
			},
		};
	});
	onDestroy(() => {
		home.clear();
	});

	const onChange = (e) => {
		formFilters[e?.target?.name] = e?.target?.value;
	};

	const onSubmit = () => {
		console.log('Form submitted', queryString, formFilters);
	};

	let firstHalf = $derived(
		data?.data?.slice(0, Math.ceil(data?.data?.length / 2))
	);
	let secondHalf = $derived(
		data?.data?.slice(Math.ceil(data?.data?.length / 2))
	);
</script>

<svelte:head>
	<title>Blogs</title>
	<meta name="description" content="Arcanum" />
</svelte:head>

{#snippet heroFooter()}
	<div class="flex w-full flex-col gap-2 pt-5 md:w-lg md:flex-row">
		<button
			onclick={() => (showFilters = !showFilters)}
			class="btn btn-accent"
			class:btn-outline={!showFilters}>Show filters</button
		>
		<input
			bind:value={queryString}
			type="text"
			name="query"
			placeholder="Type here"
			class="input border-accent bg-base-200/50 w-full"
		/>
		<button onclick={onSubmit} class="btn btn-accent btn-soft">Search</button>
	</div>
	{#if showFilters}
		<div
			in:slide={{ duration: 200 }}
			out:slide={{ duration: 200 }}
			class="card bg-base-100/60 mt-5 w-full p-5 text-left shadow-sm"
		>
			<p class="my-3">Titles</p>
			<form
				onchange={onChange}
				class="hide-scrollbar flex-nowrap overflow-scroll filter"
			>
				<input
					onclick={() => onChange({ target: { name: 'title', value: null } })}
					class="btn btn-square"
					type="reset"
					name="title"
					value="×"
				/>
				<input
					class="btn"
					type="radio"
					name="title"
					aria-label="Mobile Legends"
					value="Mobile Legends"
					checked={formFilters?.title === 'Mobile Legends'}
				/>
				<input
					class="btn"
					type="radio"
					name="title"
					aria-label="Arknights"
					value="Arknights"
					checked={formFilters?.title === 'Arknights'}
				/>
				<input
					class="btn"
					type="radio"
					name="title"
					aria-label="Genshin Impact"
					value="Genshin Impact"
					checked={formFilters?.title === 'Genshin Impact'}
				/>
			</form>
			<div class="divider"></div>
			<p class="mb-3">Sort</p>
			<form
				onchange={onChange}
				class="hide-scrollbar flex-nowrap overflow-scroll filter"
			>
				<input
					onclick={() => onChange({ target: { name: 'sort', value: null } })}
					class="btn btn-square"
					name="sort"
					type="reset"
					value="×"
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Last Updated"
					value="lastUpdated"
					checked={formFilters?.sort === 'lastUpdated'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Oldest Updated"
					value="oldestUpdated"
					checked={formFilters?.sort === 'oldestUpdated'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Title Ascending"
					value="titleAsc"
					checked={formFilters?.sort === 'titleAsc'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Title Descending"
					value="titleDesc"
					checked={formFilters?.sort === 'titleDesc'}
				/>
			</form>
		</div>
	{/if}
{/snippet}

<Container>
	<div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
		<div class="space-y-6">
			{#each firstHalf as blog}
				<BlogCard props={blog} />
			{/each}
		</div>
		<div class="space-y-6">
			{#each secondHalf as blog}
				<BlogCard props={blog} />
			{/each}
		</div>
	</div>
</Container>
