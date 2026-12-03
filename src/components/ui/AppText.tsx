import React from 'react';
import { StyleProp, StyleSheet, Text as NativeText, TextProps, TextStyle } from 'react-native';

const WEIGHT_STYLE: Record<string, string> = {
  '100': 'ExtraLight',
  '200': 'ExtraLight',
  '300': 'Light',
  '400': 'Regular',
  '500': 'Medium',
  '600': 'SemiBold',
  '700': 'Bold',
  '800': 'ExtraBold',
  '900': 'Black',
  '1000': 'ExtraBlack',
  bold: 'Bold',
  normal: 'Regular',
};

export const getNunitoFontFamily = (style?: StyleProp<TextStyle>) => {
  const flattenedStyle = StyleSheet.flatten(style) ?? {};
  const requestedFamily = flattenedStyle.fontFamily ?? '';
  const isItalic = flattenedStyle.fontStyle === 'italic' || requestedFamily.includes('Italic');
  const weight =
    flattenedStyle.fontWeight === undefined ? undefined : String(flattenedStyle.fontWeight);
  const styleName =
    (weight ? WEIGHT_STYLE[weight] : undefined) ??
    (requestedFamily.startsWith('Nunito-')
      ? requestedFamily.slice('Nunito-'.length).replace(/Italic$/, '')
      : undefined) ??
    'Regular';

  if (!isItalic) {
    return `Nunito-${styleName}`;
  }

  return styleName === 'Regular' ? 'Nunito-Italic' : `Nunito-${styleName}Italic`;
};

export const AppText = React.forwardRef<NativeText, TextProps>(({ style, ...props }, ref) => {
  const fontFamily = getNunitoFontFamily(style);

  return <NativeText ref={ref} {...props} style={[style, { fontFamily }]} />;
});

AppText.displayName = 'AppText';
