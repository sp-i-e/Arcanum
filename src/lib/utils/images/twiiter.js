import ArknightsTwitterImage from '../../images/titles/arknights/twitter.jpg';
import MLTwitterImage from '../../images/titles/ml/twitter.jpg';
import GenshinTwitterImage from '../../images/titles/genshin/twitter.jpg';
import ErrorImage from '../../images/error.jpg';

export const getTwitterImage = (path) => {
	switch (path) {
		case '/images/titles/arknights/twitter.jpg':
			return ArknightsTwitterImage;
		case '/images/titles/ml/twitter.jpg':
			return MLTwitterImage;
		case '/images/titles/genshin/twitter.jpg':
			return GenshinTwitterImage;
		default:
			return ErrorImage;
	}
};
