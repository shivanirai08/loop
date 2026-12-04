import React, { useCallback, useEffect, useMemo } from 'react';
import { Image, View, useWindowDimensions } from 'react-native';
import { AppText as Text } from '../../../components/ui/AppText';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  Easing,
  cancelAnimation,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import mimoImage from '../../../assets/images/momo.png';
import { RootStackParamList } from '../../../navigation/types';
import AppUsageMethods from '../../../native/AppUsageModule';
import { getHasLaunched } from '../../../utils/storage';
import { createStyles } from './styles';

export const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { width, height } = useWindowDimensions();
  const mascotSize = Math.min(width * 1.16, height * 0.58);
  const brandOpacity = useSharedValue(0);
  const brandTranslateY = useSharedValue(-height * 0.23);
  const mascotScale = useSharedValue(0.424);
  const mascotTranslateY = useSharedValue(57);
  const taglineOpacity = useSharedValue(0);
  const taglineTranslateY = useSharedValue(12);
  const splashComplete = useSharedValue(0);
  const styles = useMemo(() => createStyles(Math.min(width * 0.15, 58), height), [height, width]);

  const checkStateAndNavigate = useCallback(async () => {
    try {
      if (!getHasLaunched()) {
        navigation.replace('Onboarding', { screen: 'Welcome' });
        return;
      }

      const hasPermission = await AppUsageMethods.hasUsagePermission();
      if (!hasPermission) {
        navigation.replace('Onboarding', { screen: 'Permission' });
        return;
      }

      navigation.replace('App', {
        screen: 'HomeStack',
        params: { screen: 'HomeScreen' },
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Unable to check onboarding state:', error);
      navigation.replace('Onboarding', { screen: 'Welcome' });
    }
  }, [navigation]);

  useEffect(() => {
    mascotScale.value = withDelay(250, withSequence(
      withTiming(1.025, { duration: 700, easing: Easing.inOut(Easing.cubic) }),
      withTiming(1, { duration: 400, easing: Easing.inOut(Easing.cubic) }),
    ));
    mascotTranslateY.value = withDelay(250, withSequence(
      withTiming(-12, { duration: 700, easing: Easing.inOut(Easing.cubic) }),
      withTiming(0, { duration: 400, easing: Easing.inOut(Easing.cubic) }),
      withTiming(-9, { duration: 800, easing: Easing.inOut(Easing.cubic) }),
      withTiming(0, { duration: 800, easing: Easing.inOut(Easing.cubic) }),
      withTiming(-9, { duration: 800, easing: Easing.inOut(Easing.cubic) }),
    ));
    brandOpacity.value = withDelay(650, withTiming(1, { duration: 850 }));
    brandTranslateY.value = withDelay(
      650,
      withTiming(0, { duration: 1800, easing: Easing.out(Easing.cubic) }),
    );
    taglineOpacity.value = withDelay(1800, withTiming(1, { duration: 650 }));
    taglineTranslateY.value = withDelay(
      1800,
      withTiming(0, { duration: 650, easing: Easing.out(Easing.cubic) }),
    );
    splashComplete.value = withDelay(
      4800,
      withTiming(1, { duration: 1 }, finished => {
        if (finished) {
          runOnJS(checkStateAndNavigate)();
        }
      }),
    );

    return () => {
      cancelAnimation(mascotScale);
      cancelAnimation(mascotTranslateY);
      cancelAnimation(splashComplete);
    };
  }, [
    brandOpacity,
    brandTranslateY,
    checkStateAndNavigate,
    mascotScale,
    mascotTranslateY,
    splashComplete,
    taglineOpacity,
    taglineTranslateY,
  ]);

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brandOpacity.value,
    transform: [{ translateY: brandTranslateY.value }],
  }));
  const mascotStyle = useAnimatedStyle(() => ({
    width: mascotSize,
    height: (mascotSize * 731) / 680,
    marginLeft: -mascotSize / 2,
    opacity: 1,
    transform: [{ translateY: mascotTranslateY.value }, { scale: mascotScale.value }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.brand, brandStyle]}>
        <Text style={styles.wordmark}>moodo</Text>
        <Animated.Text style={[styles.tagline, taglineStyle]}>
          Be mindful of every move
        </Animated.Text>
      </Animated.View>

      <Animated.View style={[styles.mascot, mascotStyle]}>
        <Image source={mimoImage} resizeMode="contain" style={styles.mascotImage} />
        <View style={styles.indicators}>
          {[0, 1, 2].map(dot => (
            <View key={dot} style={[styles.indicator, dot === 0 && styles.indicatorActive]} />
          ))}
        </View>
      </Animated.View>
    </View>
  );
};
