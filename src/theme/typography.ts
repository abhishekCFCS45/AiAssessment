import { Platform, TextStyle } from 'react-native';

const fontFamilyRegular = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

const fontFamilyMono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

export const typography: Record<string, TextStyle> = {
  h1: {
    fontFamily: fontFamilyRegular,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 32,
  },
  h2: {
    fontFamily: fontFamilyRegular,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 24,
  },
  h3: {
    fontFamily: fontFamilyRegular,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  body: {
    fontFamily: fontFamilyRegular,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  bodyMedium: {
    fontFamily: fontFamilyRegular,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamilyRegular,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
  },
  small: {
    fontFamily: fontFamilyRegular,
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 14,
  },
  amountLg: {
    fontFamily: fontFamilyRegular,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  amountMd: {
    fontFamily: fontFamilyRegular,
    fontSize: 16,
    fontWeight: '700',
  },
  mono: {
    fontFamily: fontFamilyMono,
    fontSize: 12,
    fontWeight: '500',
  },
};
