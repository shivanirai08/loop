import { StyleSheet } from 'react-native';

const BACKGROUND = '#F3F8F1';
const FOREGROUND = '#19493D';
const BODY = '#587B6B';
const MUTED = '#B8D9CC';

export const createStyles = (brandSize: number, screenHeight: number) =>
  StyleSheet.create({
    brand: {
      alignItems: 'center',
      left: 0,
      position: 'absolute',
      right: 0,
      top: screenHeight * 0.29,
    },
    container: {
      backgroundColor: BACKGROUND,
      flex: 1,
      overflow: 'hidden',
    },
    indicator: {
      backgroundColor: MUTED,
      borderRadius: 4,
      height: 6,
      width: 6,
    },
    indicatorActive: {
      backgroundColor: FOREGROUND,
    },
    indicators: {
      alignSelf: 'center',
      bottom: '18%',
      flexDirection: 'row',
      gap: 7,
      position: 'absolute',
    },
    mascot: {
      bottom: -screenHeight * 0.02,
      left: '50%',
      position: 'absolute',
    },
    mascotImage: {
      height: '100%',
      width: '100%',
    },
    tagline: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 15,
      marginTop: 4,
    },
    wordmark: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: brandSize,
      letterSpacing: -2,
    },
  });
