import { redirect } from '@sveltejs/kit';
import {
	API_BASE_URL,
	GET_NAV_API,
	GET_CONTENT_API,
} from '$lib/constants/apiConstants';
import { ALLOWED_TITLES, WORKING_TITLES } from '$lib/constants/titleConstants';

export const load = async ({ params, url, fetch }) => {
	if (!ALLOWED_TITLES?.includes(params?.title)) redirect(404, '/404');
	if (!WORKING_TITLES?.includes(params?.title)) redirect(308, '/coming-soon');

	const queryParams = new URLSearchParams({
		url_path: url?.pathname,
	}).toString();

	const [navRaw, contentRaw] = await Promise.all([
		fetch(`${API_BASE_URL}${GET_NAV_API(params?.title)}?${queryParams}`),
		fetch(`${API_BASE_URL}${GET_CONTENT_API(params?.title)}?${queryParams}`),
	]);

	const [nav, content] = await Promise.all([navRaw.json(), contentRaw.json()]);
	console.log(nav?.data?.[1]?.['banner_props']?.filters);

	const bannerProps = nav?.data?.find(
		(item) => item?.['redirection_url'] === url?.pathname
	)?.['banner_props'];
	return { nav, bannerProps, content, pathName: url?.pathname };
};
