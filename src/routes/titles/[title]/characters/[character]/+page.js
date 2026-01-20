export const load = ({ params }) => {
	return {
		title: params.title,
		character: params.character,
		images: [
			'https://i.pinimg.com/736x/eb/53/be/eb53be22bb7d5c859f91ef35ff0539bc.jpg',
			'https://i.pinimg.com/736x/cb/a6/b1/cba6b1061a6c4047b88b2ebadcbc8e6d.jpg',
			'https://i.pinimg.com/736x/d8/51/48/d85148f149797d5654717a90ceb59e2f.jpg',
			'https://i.pinimg.com/736x/30/12/63/301263ccbb107508b5ede759585e078d.jpg',
			'https://i.pinimg.com/736x/1f/5f/9c/1f5f9c6130c20bba779c7c71445c9ab5.jpg',
		],
		imageNames: [
			'Cyan Finch',
			'Fiery Dance',
			'Street Punk',
			'M-World Ling',
			'Lord Shen',
		],
		portraits: [
			'https://static.wikia.nocookie.net/mobile-legends/images/e/e0/Hero841-portrait.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/b/be/Hero842-portrait.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/0/0d/Hero843-portrait.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/2/2d/Hero847-portrait.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/6/66/Hero848-portrait.png',
		],
		avatars: [
			'https://static.wikia.nocookie.net/mobile-legends/images/c/ca/Hero841-icon.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/c/cc/Hero842-icon.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/5/56/Hero843-icon.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/a/a9/Hero847-icon.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/c/c3/Hero848-icon.png',
		],
		emotes: [
			'https://static.wikia.nocookie.net/mobile-legends/images/e/ee/Come_and_Get_Me.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/2/2e/515_Ling.png',
			'https://static.wikia.nocookie.net/mobile-legends/images/7/77/Battle_Emote_-_Shh.png',
		],
	};
};

/*
https://mlbb.io/item-build/ling
https://promlbb.com/ling-build-and-guide-mobile-legends/
https://mobile-legends.fandom.com/wiki/Ling
https://www.oneesports.gg/mobile-legends/ling-best-build-guide/
https://alexandregames.com/mobile-legends/ling-en-mlbb.html
https://mlcounter.com/heroes/ling/
https://www.mobilelegends.com/hero/detail?channelid=2678820&heroid=84
*/

// import { redirect } from '@sveltejs/kit';
// import {
// 	API_BASE_URL,
// 	GET_NAV_API,
// 	GET_CONTENT_API,
// } from '$lib/constants/apiConstants';
// import { ALLOWED_TITLES, WORKING_TITLES } from '$lib/constants/titleConstants';

// export const load = async ({ params, url, fetch }) => {
// 	if (!ALLOWED_TITLES?.includes(params?.title)) redirect(404, '/404');
// 	if (!WORKING_TITLES?.includes(params?.title)) redirect(308, '/coming-soon');

// 	const queryParams = new URLSearchParams({
// 		url_path: url?.pathname,
// 	}).toString();
// 	console.log(queryParams);

// 	const [navRaw, contentRaw] = await Promise.all([
// 		fetch(`${API_BASE_URL}${GET_NAV_API(params?.title)}?${queryParams}`),
// 		fetch(`${API_BASE_URL}${GET_CONTENT_API(params?.title)}?${queryParams}`),
// 	]);

// 	const [nav, content] = await Promise.all([navRaw.json(), contentRaw.json()]);

// 	const bannerProps = nav?.data?.find(
// 		(item) => item?.['redirection_url'] === url?.pathname
// 	)?.['banner_props'];
// 	return { nav, bannerProps, content, pathName: url?.pathname };
// };
