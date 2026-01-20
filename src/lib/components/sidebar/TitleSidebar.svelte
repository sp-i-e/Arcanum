<script>
	const { children, active, data } = $props();
</script>

<div class="px-[5%] pt-0 sm:px-[7%] md:px-[9%]">
	<div class="grid gap-y-8 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-0">
		<div class="lg:col-span-1 lg:h-full lg:w-full">
			<ul class="menu text-md sticky top-0 w-full pt-4 font-mono font-bold">
				{#each data as nav}
					<li>
						<a
							href={nav?.['redirection_url']}
							class={[
								'my-1 px-10 py-5',
								active === nav?.['redirection_url'] ? 'menu-active' : '',
							]}
						>
							{nav?.['attribute_name']}
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<div class="bg-base-100/40 p-15 lg:col-span-3">
			{@render children()}
		</div>
	</div>
</div>
