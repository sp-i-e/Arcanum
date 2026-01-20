import ArknightsBanner from '../../images/titles/arknights/banner.jpg';
import MLBanner from '../../images/titles/ml/banner.jpg';
import GenshinBanner from '../../images/titles/genshin/banner.jpg';
import ErrorImage from '../../images/error.jpg';
import MLCharacterBanner from '../../images/titles/ml/character-banner.jpg';

export const getBanner = (path) => {
	switch (path) {
		case '/images/titles/arknights/banner.jpg':
			return ArknightsBanner;
		case '/images/titles/ml/banner.jpg':
			return MLBanner;
		case '/images/titles/genshin/banner.jpg':
			return GenshinBanner;
		case '/images/titles/ml/character-banner.jpg':
			return MLCharacterBanner;
		default:
			return ErrorImage;
	}
};
