<script>
	import { formatDate, isLessThanADayOld } from '$lib/utils/datetime.js';

	let { props } = $props();
</script>

<div class="card bg-base-100 shadow-sm">
	<figure>
		<img
			class="h-auto w-full rounded-lg object-cover"
			src={props?.image}
			alt="Blog Thumbnail"
		/>
	</figure>
	<div class="card-body">
		<p class="my-2 font-mono">
			{formatDate(props?.publishDate)} |
			<a
				href="/titles/{props?.tenantSlug}"
				target="_blank"
				class="link link-accent link-hover"
				>{props?.tenantName}
			</a>
		</p>
		<h2 class="card-title">
			{props?.title}
			{#if isLessThanADayOld(props?.publishDate)}
				<div class="badge badge-outline badge-accent">NEW</div>
			{/if}
		</h2>
		<p>
			{props?.description}
		</p>
		<div class="card-actions mt-4">
			<a href="/blogs/{props?.id}" class="btn btn-soft btn-accent">Read more</a>
		</div>
	</div>
</div>
