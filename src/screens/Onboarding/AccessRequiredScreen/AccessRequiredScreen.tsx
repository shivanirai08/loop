import React, { useCallback, useEffect, useMemo } from 'react';
import { Alert, AppState, AppStateStatus, Platform } from 'react-native';
import { Image, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText as Text } from '../../../components/ui/AppText';
import { Screen, AppButton } from '../../../components';
import { OnboardingStackParamList } from '../../../navigation/types';
import AppUsageMethods from '../../../native/AppUsageModule';
import { getUserName, setHasLaunched } from '../../../utils/storage';
import { createStyles } from './styles';
import momoImage from '../../../assets/images/momo.png';

export const AccessRequiredScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const styles = useMemo(() => createStyles(), []);
  const [usageGranted, setUsageGranted] = React.useState(false);
  const [accessibilityGranted, setAccessibilityGranted] = React.useState(false);
  const continueToHome = useCallback(() => {
    setHasLaunched(true);
    navigation.getParent()?.dispatch(CommonActions.reset({
      index: 0,
      routes: [{ name: 'App', params: { screen: 'HomeStack', params: { screen: 'HomeScreen' } } }],
    }));
  }, [navigation]);

  const checkUsageAccess = useCallback(async () => {
    const [hasUsage, hasAccessibility] = await Promise.all([
      AppUsageMethods.hasUsagePermission(),
      AppUsageMethods.hasAccessibilityPermission(),
    ]);
    setUsageGranted(hasUsage);
    setAccessibilityGranted(hasAccessibility);
    const requiredAccessGranted = hasUsage && (Platform.OS !== 'android' || hasAccessibility);
    if (requiredAccessGranted) continueToHome();
  }, [continueToHome]);

  useEffect(() => {
    void checkUsageAccess();
    const sub = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') void checkUsageAccess();
    });
    return () => sub.remove();
  }, [checkUsageAccess]);

  const usageMissing = !usageGranted;
  const accessibilityMissing = Platform.OS === 'android' && !accessibilityGranted;
  const openAccessibilitySettings = () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Accessibility settings', 'Open your device Settings and find Accessibility to review available services.');
      return;
    }
    AppUsageMethods.openAccessibilitySettings();
  };

  return (
    <Screen showBackButton={false} backgroundColor="#F6FAF3">
      <View style={styles.container}>
        <Text style={styles.progressLabel}>SETUP · USAGE ACCESS</Text>
        <View style={styles.progressTrack}>{[0, 1, 2].map((step) => <View key={step} style={[styles.progressSegment, styles.progressActive]} />)}</View>
        <Text style={styles.title}>No rush, {getUserName()}.</Text>
        <Image source={momoImage} style={styles.mascot} resizeMode="contain" accessibilityLabel="Momo is here to help" />
        <Text style={styles.heading}>Moodo needs a little access to begin.</Text>
        <Text style={styles.body}>
          {usageMissing
            ? 'Usage access is needed for your activity dashboard. Moodo does not read your messages, photos, or browsing content.'
            : 'Accessibility access lets Moodo notice which app is open. Moodo only uses app names and does not read screen content.'}
        </Text>
        <View style={styles.steps}>
          {usageMissing && <Text style={styles.stepText}>1  Open device settings → Moodo → Allow usage access</Text>}
          {accessibilityMissing && <Text style={styles.stepText}>{usageMissing ? '2' : '1'}  Open Accessibility → Moodo → turn on the service</Text>}
        </View>
        <View style={styles.footer}>
          {usageMissing && <AppButton title="Open usage settings" onPress={() => AppUsageMethods.openUsageSettings()} gradientColors={['#19483B', '#19483B']} textStyle={{ color: '#FFFFFF', fontFamily: 'Nunito-Bold', fontSize: 16, letterSpacing: 0, textTransform: 'none' }} />}
          {accessibilityMissing && <AppButton title="Open Accessibility settings" onPress={openAccessibilitySettings} gradientColors={['#19483B', '#19483B']} style={usageMissing ? styles.secondaryAction : undefined} textStyle={{ color: '#FFFFFF', fontFamily: 'Nunito-Bold', fontSize: 16, letterSpacing: 0, textTransform: 'none' }} />}
          <AppButton title={usageMissing ? 'Continue without tracking' : 'Continue without app awareness'} variant="ghost" onPress={continueToHome} style={styles.skipButton} textStyle={{ color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 14, letterSpacing: 0, textTransform: 'none' }} />
        </View>
      </View>
    </Screen>
  );
};
