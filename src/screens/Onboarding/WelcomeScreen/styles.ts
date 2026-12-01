import { StyleSheet } from 'react-native';
import { ThemeType } from '../../../theme';

const BACKGROUND = '#F3F8F1';
const FOREGROUND = '#19493D';
const WHITE = '#FFFFFF';
const BODY = '#587B6B';
const INACTIVE = '#B9C1BC';

export const createStyles = (_theme: ThemeType) =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: FOREGROUND,
      borderRadius: 28,
      height: 56,
      justifyContent: 'center',
      width: '100%',
    },
    buttonPressed: {
      opacity: 0.86,
      transform: [{ scale: 0.98 }],
    },
    buttonText: {
      color: WHITE,
      fontFamily: 'DMSans-Medium',
      fontSize: 16,
    },
    container: {
      backgroundColor: BACKGROUND,
      flex: 1,
    },
    copy: {
      flex: 1,
      paddingHorizontal: 28,
      paddingTop: 4,
    },
    description: {
      color: BODY,
      fontFamily: 'DMSans-Regular',
      fontSize: 16,
      lineHeight: 24,
      marginTop: 12,
    },
    eyebrow: {
      color: FOREGROUND,
      fontFamily: 'DMSans-Bold',
      fontSize: 24,
      lineHeight: 32,
    },
    footer: {
      paddingBottom: 18,
      paddingHorizontal: 24,
      paddingTop: 14,
    },
    mascotArea: {
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    mascotImage: {
      height: '100%',
      width: '100%',
    },
    name: {
      color: FOREGROUND,
      fontFamily: 'DMSans-Bold',
      fontSize: 48,
      letterSpacing: -1.5,
      lineHeight: 56,
    },
    page: {
      flex: 1,
      paddingTop: 8,
    },
    pages: {
      flex: 1,
    },
    progress: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
      marginBottom: 24,
    },
    progressMark: {
      backgroundColor: INACTIVE,
      borderRadius: 3,
      height: 4,
      width: 22,
    },
    progressMarkActive: {
      backgroundColor: FOREGROUND,
    },
    title: {
      color: FOREGROUND,
      fontFamily: 'DMSans-Bold',
      fontSize: 27,
      lineHeight: 36,
    },
  });
