import { API_BASE_URL, GET_BLOGS_API } from '$lib/constants/apiConstants';
import { getTweet } from 'sveltweet/api';

export async function load({ fetch, params }) {
	try {
		const latestBlogsParams = {
			page: '1',
			size: '5',
			sort: 'publish_date',
			order: 'desc',
		};
		const latestBlogsQuery = new URLSearchParams(latestBlogsParams).toString();

		const [blogDetail, latestBlogs] = await Promise.all([
			fetch(`${API_BASE_URL}${GET_BLOGS_API}/${params.slug}`),
			fetch(`${API_BASE_URL}${GET_BLOGS_API}?${latestBlogsQuery}`),
		]);
		const [blogDetailJson, latestBlogsJson] = await Promise.all([
			blogDetail.json(),
			latestBlogs.json(),
		]);

		const tweet = await getTweet(blogDetailJson?.data?.twitterEmbed);
		return {
			blog: blogDetailJson,
			tweet,
			latestBlogs: latestBlogsJson,
		};
	} catch (err) {
		console.log(err);
	}
}
