import { API_BASE_URL, GET_BLOGS_API } from '$lib/constants/apiConstants';
// import { getTweet } from 'sveltekit-tweet/server';

export async function load({ fetch, params }) {
	try {
		const res = await fetch(`${API_BASE_URL}${GET_BLOGS_API}/${params.slug}`);
		// const tweetId = '1694201062717034868';
		// const tweet = await getTweet(tweetId);
		const json = await res.json();
		return {
			...json,
			tweet: '',
		};
	} catch (err) {
		console.log(err);
	}
}
