import React, { useMemo, useRef, useState } from 'react';
import { Alert, AppState, AppStateStatus, Pressable, ScrollView, View, useWindowDimensions, Platform } from 'react-native';
import { AppText as Text } from '../../../components/ui/AppText';
import { Bell, Smartphone } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import Video from 'react-native-video';
import momoAnimation from '../../../assets/animation/momo.mp4';
import { Screen } from '../../../components';
import { OnboardingStackParamList } from '../../../navigation/types';
import AppUsageMethods from '../../../native/AppUsageModule';
import { useTheme } from '../../../theme';
import { createStyles } from './styles';

type IntroPage = {
  title: string;
  name?: string;
  description: string;
};

const INTRO_PAGES: IntroPage[] = [
  {
    title: "Hey, I'm",
    name: 'Momo',
    description:
      "Your little companion for a more mindful digital life. Together, we'll make more time for what matters.",
  },
  {
    title: 'Less Scrolling.\nMore Living.',
    description:
      "I'll help you notice mindless scrolling and build healthier digital habits, one move at a time.",
  },
  {
    title: "Let's Look\nOut For You.",
    description:
      'Enable Usage Access so I can notice scrolling loops and gently remind you to take a break.',
  },
];

export const WelcomeScreen = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const scrollRef = useRef<ScrollView>(null);
  const waitingForUsagePermission = useRef(false);
  const [page, setPage] = useState(0);
  const { width, height } = useWindowDimensions();
  const animationWidth = Math.max(
    0,
    Math.min(width - 48, 380, Math.max(180, height - 420) * (342 / 300)),
  );

  React.useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState !== 'active' || !waitingForUsagePermission.current) {
        return;
      }

      void AppUsageMethods.hasUsagePermission().then(hasPermission => {
        if (hasPermission) {
          waitingForUsagePermission.current = false;
          navigation.navigate('ProfileSurvey');
        }
      });
    });

    return () => subscription.remove();
  }, [navigation]);

  const goToPage = (nextPage: number) => {
    scrollRef.current?.scrollTo({ x: width * nextPage, animated: true });
    setPage(nextPage);
  };

  const requestNotifications = async () => {
    try {
      const settings = await notifee.requestPermission();
      if (settings.authorizationStatus === AuthorizationStatus.AUTHORIZED) {
        goToPage(2);
        return;
      }

      Alert.alert(
        'Notifications are off',
        'Enable notifications in your phone settings to continue.',
        [
          { text: 'Not now', style: 'cancel' },
          {
            text: 'Open Settings',
            onPress: () => {
              void notifee.openNotificationSettings();
            },
          },
        ],
      );
    } catch (error) {
      Alert.alert('Permission error', 'Unable to request notification access.');
      // eslint-disable-next-line no-console
      console.error('Unable to request notification permission:', error);
    }
  };

  const requestUsagePermission = async () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Unavailable', 'Usage Access is currently supported on Android only.');
      return;
    }

    try {
      if (await AppUsageMethods.hasUsagePermission()) {
        navigation.navigate('ProfileSurvey');
        return;
      }

      waitingForUsagePermission.current = true;
      AppUsageMethods.openUsageSettings();
    } catch (error) {
      waitingForUsagePermission.current = false;
      Alert.alert('Permission error', 'Unable to open Usage Access settings.');
      // eslint-disable-next-line no-console
      console.error('Unable to open Usage Access settings:', error);
    }
  };

  const handleContinue = () => {
    if (page === 0) {
      goToPage(1);
      return;
    }

    if (page === 1) {
      void requestNotifications();
      return;
    }

    void requestUsagePermission();
  };

  return (
    <Screen showBackButton={false}>
      <View style={styles.container}>
        <ScrollView
          ref={scrollRef}
          horizontal
          scrollEnabled={false}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          style={styles.pages}
          accessibilityLabel="Momo introduction"
        >
          {INTRO_PAGES.map((intro, index) => {
            if (index === 0) {
              return (
                <View key={intro.title} style={[styles.page, styles.welcomePage, { width }]}>
                  <View style={styles.brand}>
                    <Text style={styles.brandName}>moodo</Text>
                    <Text style={styles.brandTagline}>Be mindful of every move</Text>
                  </View>

                  <View
                    style={[
                      styles.animationFrame,
                      { width: animationWidth, aspectRatio: 342 / 300 },
                    ]}
                  >
                    <Video
                      source={momoAnimation}
                      style={styles.animationVideo}
                      resizeMode="cover"
                      repeat
                      muted
                      paused={page !== 0}
                    />
                  </View>

                  <View style={styles.welcomeCopy}>
                    <Text style={styles.eyebrow}>{intro.title}</Text>
                    <Text
                      style={[
                        styles.name,
                        {
                          fontSize: Math.min(58, width * 0.15),
                          lineHeight: Math.min(66, width * 0.17),
                        },
                      ]}
                    >
                      {intro.name}
                    </Text>
                    <Text style={styles.welcomeDescription}>{intro.description}</Text>
                  </View>
                </View>
              );
            }

            if (index === 1) {
              return (
                <View key={intro.title} style={[styles.page, styles.featurePage, { width }]}>
                  <View style={styles.featureHeading}>
                    <View style={styles.featureIcon}>
                      <Bell color="#19493D" size={24} strokeWidth={2} />
                    </View>
                    <Text style={styles.kicker}>A GENTLE NUDGE, WHEN IT MATTERS</Text>
                    <Text style={styles.featureTitle}>{intro.title}</Text>
                    <Text style={styles.featureDescription}>{intro.description}</Text>
                  </View>

                  <View style={styles.notificationCard}>
                    <View style={styles.notificationHeader}>
                      <View style={styles.notificationIcon}>
                        <Bell color="#FFFFFF" size={18} strokeWidth={2} />
                      </View>
                      <View style={styles.notificationIdentity}>
                        <Text style={styles.notificationApp}>Moodo</Text>
                        <Text style={styles.notificationSource}>A mindful moment</Text>
                      </View>
                      <Text style={styles.notificationTime}>now</Text>
                    </View>
                    <Text style={styles.notificationMessage}>
                      You’ve been scrolling for a while. Ready to take a little break?
                    </Text>
                  </View>
                </View>
              );
            }

            return (
              <View key={intro.title} style={[styles.page, styles.usagePage, { width }]}>
                <View style={styles.usageIllustration}>
                  <View style={styles.usagePhone}>
                    <Smartphone color="#19493D" size={42} strokeWidth={1.8} />
                  </View>
                  <View style={styles.usageBadge}>
                    <View style={styles.usageBadgeDot} />
                    <Text style={styles.usageBadgeText}>Your data stays private</Text>
                  </View>
                </View>

                <Text style={styles.kicker}>PERSONALIZED TO YOUR HABITS</Text>
                <Text style={styles.featureTitle}>{intro.title}</Text>
                <Text style={styles.featureDescription}>{intro.description}</Text>

                <View style={styles.stepsCard}>
                  <Text style={styles.stepsTitle}>One quick setup</Text>
                  <Text style={styles.stepText}>1. Open Usage Access settings</Text>
                  <Text style={styles.stepText}>2. Select Moodo</Text>
                  <Text style={styles.stepText}>3. Allow usage access</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.footer}>
          {page > 0 && (
            <View style={styles.progress} accessibilityLabel={`Page ${page + 1} of 3`}>
              {INTRO_PAGES.slice(1).map((intro, index) => (
                <View
                  key={intro.title}
                  style={[styles.progressMark, index + 1 === page && styles.progressMarkActive]}
                />
              ))}
            </View>
          )}

          <Pressable
            accessibilityRole="button"
            onPress={handleContinue}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>
              {page === 0
                ? "Let's go!"
                : page === INTRO_PAGES.length - 1
                ? 'Grant Permission'
                : 'Next'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
};
