import React, { useCallback, useEffect, useMemo } from 'react';
import { AppState, AppStateStatus } from 'react-native';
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
  const continueToHome = useCallback(() => {
    setHasLaunched(true);
    navigation.getParent()?.dispatch(CommonActions.reset({
      index: 0,
      routes: [{ name: 'App', params: { screen: 'HomeStack', params: { screen: 'HomeScreen' } } }],
    }));
  }, [navigation]);

  const checkUsageAccess = useCallback(async () => {
    if (await AppUsageMethods.hasUsagePermission()) continueToHome();
  }, [continueToHome]);

  useEffect(() => {
    void checkUsageAccess();
    const sub = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') void checkUsageAccess();
    });
    return () => sub.remove();
  }, [checkUsageAccess]);

  const openUsageSettings = () => {
    AppUsageMethods.openUsageSettings();
  };

  return (
    <Screen showBackButton={false} backgroundColor="#F6FAF3">
      <View style={styles.container}>
        <Text style={styles.progressLabel}>SETUP · USAGE ACCESS</Text>
        <View style={styles.progressTrack}>{[0, 1, 2].map((step) => <View key={step} style={[styles.progressSegment, styles.progressActive]} />)}</View>
        <Text style={styles.title}>No rush, {getUserName()}.</Text>
        <Image source={momoImage} style={styles.mascot} resizeMode="contain" accessibilityLabel="Momo is here to help" />
        <Text style={styles.heading}>Your dashboard needs usage access to begin.</Text>
        <Text style={styles.body}>Moodo can’t track screen time yet. Your messages, photos, and browsing content are never read.</Text>
        <View style={styles.steps}>
          <Text style={styles.stepText}>1  Open device settings</Text>
          <Text style={styles.stepText}>2  Choose Moodo → Allow usage access</Text>
        </View>
        <View style={styles.footer}>
          <AppButton title="Open usage settings" onPress={openUsageSettings} gradientColors={['#19483B', '#19483B']} textStyle={{ color: '#FFFFFF', fontFamily: 'Nunito-Bold', fontSize: 16, letterSpacing: 0, textTransform: 'none' }} />
          <AppButton title="Continue without tracking" variant="ghost" onPress={continueToHome} style={styles.skipButton} textStyle={{ color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 14, letterSpacing: 0, textTransform: 'none' }} />
        </View>
      </View>
    </Screen>
  );
};
