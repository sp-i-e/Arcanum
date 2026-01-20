<script>
	import Container from '$lib/components/container/Container.svelte';
	import { onDestroy } from 'svelte';
	import { slide } from 'svelte/transition';
	import { home } from '$lib/store/home.svelte';
	import BlogBanner from '$lib/images/blogs/bg.jpg';
	import BlogCard from '$lib/components/blogCard/BlogCard.svelte';
	import { API_BASE_URL, GET_BLOGS_API } from '$lib/constants/apiConstants.js';
	let { data } = $props();

	let showFilters = $state(false);
	let queryString = $state('');
	let formFilters = $state({
		title: '',
		sort: '',
	});
	$effect(() => {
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

	const onSubmit = async () => {
		const params = {
			page: '1',
			size: '10',
			sort: formFilters?.sort?.split(':')[0] || '',
			order: formFilters?.sort?.split(':')[1] || '',
			filter: formFilters?.title || '',
			title: queryString || '',
		};
		const query = new URLSearchParams(params).toString();
		const res = await fetch(`${API_BASE_URL}${GET_BLOGS_API}?${query}`);
		const resJson = await res.json();
		data = resJson;
		showFilters = false;
	};

	let firstHalf = $derived(data?.data?.filter((blog, i) => i % 2 == 0));
	let secondHalf = $derived(data?.data?.filter((blog, i) => i % 2 != 0));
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
					value="ml"
					checked={formFilters?.title === 'ml'}
				/>
				<input
					class="btn"
					type="radio"
					name="title"
					aria-label="Arknights"
					value="arknights"
					checked={formFilters?.title === 'arknights'}
				/>
				<input
					class="btn"
					type="radio"
					name="title"
					aria-label="Genshin Impact"
					value="genshin"
					checked={formFilters?.title === 'genshin'}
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
					value="publish_date:desc"
					checked={formFilters?.sort === 'publish_date:desc'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Oldest Updated"
					value="publish_date:asc"
					checked={formFilters?.sort === 'publish_date:asc'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Title Ascending"
					value="title:asc"
					checked={formFilters?.sort === 'title:asc'}
				/>
				<input
					class="btn"
					type="radio"
					name="sort"
					aria-label="Title Descending"
					value="title:desc"
					checked={formFilters?.sort === 'title:desc'}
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
