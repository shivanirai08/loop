import { fontScale } from '../utils/responsive';

export const typography = {
  // Primary brand font
  family: 'Nunito-Regular',

  // Hero impact font (Big numbers, centerpiece)
  hero: {
    regular: 'Nunito-ExtraBold',
  },

  // Display styles (Headlines, titles)
  display: {
    bold: 'Nunito-Bold',
    extraBold: 'Nunito-ExtraBold',
  },
  // Body styles (Descriptions, dialogue)
  body: {
    regular: 'Nunito-Regular',
    medium: 'Nunito-Medium',
    italic: 'Nunito-Italic',
  },
  // Technical styles (Labels, timestamps)
  mono: {
    regular: 'Nunito-Regular',
    medium: 'Nunito-Bold',
  },
  // Legacy styles
  h1: {
    fontSize: fontScale(32),
    fontFamily: 'Nunito-Bold',
    fontWeight: 'bold' as const,
  },
  h2: {
    fontSize: fontScale(24),
    fontFamily: 'Nunito-Bold',
    fontWeight: 'bold' as const,
  },
  caption: {
    fontFamily: 'Nunito-Regular',
    fontSize: fontScale(12),
  },
} as const;
