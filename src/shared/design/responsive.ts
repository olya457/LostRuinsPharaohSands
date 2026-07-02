import {Platform} from 'react-native';
import {layout} from './palette';

export const getMetrics = (width: number, height: number) => {
  const tiny = height <= 670 || width <= 340;
  const compact = height <= 750 || width <= 380;
  const navHeight = tiny ? 58 : compact ? 64 : layout.navHeight;
  const navBottom = Platform.OS === 'android' ? 28 : 18;

  return {
    tiny,
    compact,
    horizontal: tiny ? 12 : compact ? 14 : 16,
    topInset:
      Platform.OS === 'android' ? 30 : tiny ? 34 : compact ? 44 : layout.topInset,
    navHeight,
    navBottom,
    bottomWithNav: navHeight + navBottom + (tiny ? 10 : 24),
    gap: tiny ? 10 : compact ? 12 : 14,
    cardPadding: tiny ? 10 : compact ? 12 : 14,
    titleSize: tiny ? 27 : compact ? 30 : 33,
    titleLine: tiny ? 32 : compact ? 36 : 40,
    buttonHeight: tiny ? 42 : compact ? 46 : 50,
    smallButtonHeight: tiny ? 38 : 42,
  };
};
