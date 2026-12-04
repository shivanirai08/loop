import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, AppState, AppStateStatus, Platform, Pressable, ScrollView, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { Bell, Clock3, ShieldCheck } from 'lucide-react-native';
import { AppText as Text } from '../../../components/ui/AppText';
import { Screen, AppButton } from '../../../components';
import { OnboardingStackParamList } from '../../../navigation/types';
import AppUsageMethods from '../../../native/AppUsageModule';
import { setHasLaunched } from '../../../utils/storage';
import { createStyles } from './styles';

type PermissionStepScreenProps = { step: 2 | 3 };

const goHome = (navigation: NativeStackNavigationProp<OnboardingStackParamList>) => {
  setHasLaunched(true);
  navigation.getParent()?.dispatch(CommonActions.reset({
    index: 0,
    routes: [{ name: 'App', params: { screen: 'HomeStack', params: { screen: 'HomeScreen' } } }],
  }));
};

const PermissionStepScreen = ({ step }: PermissionStepScreenProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const styles = useMemo(() => createStyles(), []);
  const [usageGranted, setUsageGranted] = useState(false);
  const [accessibilityGranted, setAccessibilityGranted] = useState(false);
  const [overlayGranted, setOverlayGranted] = useState(false);
  const [notificationsGranted, setNotificationsGranted] = useState(false);

  const refresh = useCallback(async () => {
    const [usage, accessibility, overlay, notificationSettings] = await Promise.all([
      AppUsageMethods.hasUsagePermission(),
      AppUsageMethods.hasAccessibilityPermission(),
      AppUsageMethods.hasOverlayPermission(),
      notifee.getNotificationSettings(),
    ]);
    setUsageGranted(usage);
    setAccessibilityGranted(accessibility);
    setOverlayGranted(overlay);
    setNotificationsGranted(
      notificationSettings.authorizationStatus === AuthorizationStatus.AUTHORIZED ||
      notificationSettings.authorizationStatus === AuthorizationStatus.PROVISIONAL,
    );
  }, []);

  useEffect(() => {
    void refresh();
    const sub = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') void refresh();
    });
    return () => sub.remove();
  }, [refresh]);

  const openAccessibility = () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Accessibility settings', 'Open your device Settings and find Accessibility to review available services.');
      return;
    }
    AppUsageMethods.openAccessibilitySettings();
  };

  const continueSetup = () => {
    if (step === 2) {
      navigation.navigate('PermissionDetails');
      return;
    }
    const missingRequiredAccess = !usageGranted || (Platform.OS === 'android' && !accessibilityGranted);
    if (missingRequiredAccess) {
      navigation.navigate('AccessRequired');
      return;
    }
    goHome(navigation);
  };

  const permissionRow = (
    icon: React.ReactNode,
    title: string,
    description: string,
    note: string,
    action: string,
    onPress: () => void,
    granted: boolean,
  ) => (
    <View style={styles.card} key={title}>
      <View style={styles.cardTop}>
        <View style={styles.icon}>{icon}</View>
        <View style={styles.cardCopy}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardDescription}>{description}</Text>
          <Text style={[styles.cardNote, granted && styles.cardNoteGranted]}>{granted ? 'Enabled' : note}</Text>
        </View>
      </View>
      {!granted && (
        <Pressable accessibilityRole="button" onPress={onPress} style={styles.action}>
          <Text style={styles.actionText}>{action}</Text>
        </Pressable>
      )}
    </View>
  );

  return (
    <Screen showBackButton onBack={() => navigation.goBack()} backgroundColor="#F6FAF3">
      <View style={styles.container}>
        <ScrollView style={styles.scrollArea} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.progressLabel}>SETUP · {step} OF 3</Text>
          <View style={styles.progressTrack}>
            {[0, 1, 2].map((index) => (
              <View key={index} style={[styles.progressSegment, index < step && styles.progressActive]} />
            ))}
          </View>
          <Text style={styles.title}>{step === 2 ? 'Choose what Moodo can access' : 'One last step for reminders'}</Text>
          <Text style={styles.subtitle}>
            {step === 2
              ? 'Usage access is needed for your activity dashboard. Accessibility is optional and only checks which app is open.'
              : 'These permissions are optional. You can change them any time in device settings.'}
          </Text>

          {step === 2 ? (
            <>
              {permissionRow(
                <Clock3 color="#19483B" size={21} />,
                'Usage access',
                'Show your app activity and screen time in the dashboard.',
                'Required for the activity dashboard',
                'Open settings',
                () => AppUsageMethods.openUsageSettings(),
                usageGranted,
              )}
              {permissionRow(
                <ShieldCheck color="#19483B" size={21} />,
                'Accessibility',
                'Notice which app is open to support focus features.',
                'Optional · app names only; no screen content',
                'Open settings',
                openAccessibility,
                accessibilityGranted,
              )}
            </>
          ) : (
            <>
              {Platform.OS === 'android' && permissionRow(
                <ShieldCheck color="#19483B" size={21} />,
                'Display over other apps',
                'Allow on-screen Moodo reminders while a configured app is open.',
                'Optional · needed for on-screen interventions',
                'Open settings',
                () => AppUsageMethods.openOverlaySettings(),
                overlayGranted,
              )}
              {permissionRow(
                <Bell color="#19483B" size={21} />,
                'Notifications',
                'Receive gentle reminders from Moodo.',
                'Optional · for reminders',
                'Enable notifications',
                async () => {
                  try {
                    await notifee.requestPermission();
                    await refresh();
                  } catch {
                    Alert.alert('Permission unavailable', 'You can enable notifications later in device settings.');
                  }
                },
                notificationsGranted,
              )}
            </>
          )}
        </ScrollView>
        <View style={styles.footer}>
          <AppButton
            title={step === 2 ? 'Continue' : 'Continue to Moodo'}
            onPress={continueSetup}
            gradientColors={['#19483B', '#19483B']}
            textStyle={{ color: '#FFFFFF', fontFamily: 'Nunito-Bold', fontSize: 16, letterSpacing: 0, textTransform: 'none' }}
          />
          <Text style={styles.footerNote}>You can update these choices later in Settings.</Text>
        </View>
      </View>
    </Screen>
  );
};

export const PermissionScreen = () => <PermissionStepScreen step={2} />;
export const PermissionDetailsScreen = () => <PermissionStepScreen step={3} />;
