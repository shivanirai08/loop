import { StyleSheet } from 'react-native';
import { ThemeType } from '../../../theme';

const BACKGROUND = '#F3F8F1';
const FOREGROUND = '#19493D';
const WHITE = '#FFFFFF';
const BODY = '#587B6B';
const INACTIVE = '#B9C1BC';
const MINT = '#D8EEE3';
const ACCENT = '#69C7A3';

export const createStyles = (_theme: ThemeType) =>
  StyleSheet.create({
    animationFrame: {
      alignSelf: 'center',
      backgroundColor: MINT,
      borderRadius: 44,
      overflow: 'hidden',
    },
    animationVideo: {
      height: '100%',
      width: '100%',
    },
    brand: {
      alignSelf: 'stretch',
      marginBottom: 20,
      paddingHorizontal: 4,
    },
    brandName: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: 38,
      letterSpacing: -1.5,
      lineHeight: 44,
    },
    brandTagline: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 14,
      lineHeight: 20,
    },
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
      fontFamily: 'Nunito-Medium',
      fontSize: 20,
    },
    container: {
      backgroundColor: BACKGROUND,
      flex: 1,
    },
    eyebrow: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: 28,
      lineHeight: 36,
    },
    featureDescription: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 16,
      lineHeight: 24,
      marginTop: 12,
    },
    featureHeading: {
      alignItems: 'flex-start',
    },
    featureIcon: {
      alignItems: 'center',
      backgroundColor: MINT,
      borderRadius: 24,
      height: 48,
      justifyContent: 'center',
      marginBottom: 20,
      width: 48,
    },
    featurePage: {
      paddingHorizontal: 28,
      paddingTop: 34,
    },
    featureTitle: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: 32,
      lineHeight: 39,
    },
    footer: {
      paddingBottom: 18,
      paddingHorizontal: 24,
      paddingTop: 14,
    },
    kicker: {
      color: BODY,
      fontFamily: 'Nunito-Bold',
      fontSize: 12,
      letterSpacing: 1.1,
      lineHeight: 18,
      marginBottom: 10,
    },
    name: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      letterSpacing: -1.5,
    },
    notificationApp: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: 15,
    },
    notificationCard: {
      backgroundColor: WHITE,
      borderRadius: 24,
      elevation: 3,
      marginTop: 34,
      padding: 20,
      shadowColor: FOREGROUND,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    notificationHeader: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    notificationIcon: {
      alignItems: 'center',
      backgroundColor: FOREGROUND,
      borderRadius: 18,
      height: 36,
      justifyContent: 'center',
      width: 36,
    },
    notificationIdentity: {
      flex: 1,
      marginLeft: 12,
    },
    notificationMessage: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Medium',
      fontSize: 15,
      lineHeight: 22,
      marginTop: 16,
    },
    notificationSource: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 12,
      marginTop: 2,
    },
    notificationTime: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 12,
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
      justifyContent: 'center',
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
    stepText: {
      color: BODY,
      fontFamily: 'Nunito-Medium',
      fontSize: 14,
      lineHeight: 24,
    },
    stepsCard: {
      backgroundColor: MINT,
      borderRadius: 22,
      marginTop: 24,
      paddingHorizontal: 20,
      paddingVertical: 18,
    },
    stepsTitle: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Bold',
      fontSize: 16,
      marginBottom: 12,
    },
    usageBadge: {
      alignItems: 'center',
      backgroundColor: WHITE,
      borderRadius: 18,
      flexDirection: 'row',
      paddingHorizontal: 14,
      paddingVertical: 11,
    },
    usageBadgeDot: {
      backgroundColor: ACCENT,
      borderRadius: 5,
      height: 10,
      marginRight: 8,
      width: 10,
    },
    usageBadgeText: {
      color: FOREGROUND,
      fontFamily: 'Nunito-Medium',
      fontSize: 12,
    },
    usageIllustration: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 26,
      minHeight: 100,
    },
    usagePage: {
      paddingHorizontal: 28,
      paddingTop: 26,
    },
    usagePhone: {
      alignItems: 'center',
      backgroundColor: MINT,
      borderRadius: 30,
      height: 90,
      justifyContent: 'center',
      width: 90,
    },
    welcomeCopy: {
      alignSelf: 'stretch',
      marginTop: 22,
      paddingHorizontal: 4,
    },
    welcomeDescription: {
      color: BODY,
      fontFamily: 'Nunito-Regular',
      fontSize: 17,
      lineHeight: 25,
      marginTop: 16,
    },
    welcomePage: {
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 8,
    },
  });
