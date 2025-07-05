export const formatDate = (isoDate) => {
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	}).format(new Date(isoDate));
};

export const isLessThanADayOld = (isoDate) => {
	const date = new Date(isoDate);
	const now = new Date();
	const diffMs = now - date;
	return diffMs < 24 * 60 * 60 * 1000;
};
