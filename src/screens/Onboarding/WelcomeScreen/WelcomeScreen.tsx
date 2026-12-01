import React, { useMemo, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  AppStateStatus,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import mimoImage from '../../../assets/images/momo.png';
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
    title: 'Hey, this is',
    name: 'Mimo',
    description: 'Your partner in helping you to be a better you.',
  },
  {
    title: 'Less Scrolling.\nMore Living.',
    description:
      "I'll help you notice mindless scrolling and build healthier digital habits, one move at a time.\n\nAllow Notifications access to continue.",
  },
  {
    title: "Let's Look\nOut For You.",
    description:
      'Enable usage access so I can notice scrolling loops and gently remind you to take a break.\n\nSteps to continue...',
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
  const mascotSize = Math.min(width * 0.88, height * 0.42, 350);

  const handlePageChange = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(event.nativeEvent.contentOffset.x / width));
  };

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
          pagingEnabled
          scrollEnabled={false}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handlePageChange}
          style={styles.pages}
          accessibilityLabel="Mimo introduction"
        >
          {INTRO_PAGES.map((intro, index) => (
            <View key={intro.title} style={[styles.page, { width }]}>
              <View style={[styles.mascotArea, { height: mascotSize + 16 }]}>
                <Image source={mimoImage} resizeMode="contain" style={styles.mascotImage} />
              </View>

              <View style={styles.copy}>
                {index === 0 ? (
                  <>
                    <Text style={styles.eyebrow}>{intro.title}</Text>
                    <Text style={styles.name}>{intro.name}</Text>
                  </>
                ) : (
                  <Text style={styles.title}>{intro.title}</Text>
                )}
                <Text style={styles.description}>{intro.description}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.progress} accessibilityLabel={`Page ${page + 1} of 3`}>
            {INTRO_PAGES.map((intro, index) => (
              <View
                key={intro.title}
                style={[styles.progressMark, index === page && styles.progressMarkActive]}
              />
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleContinue}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>
              {page === INTRO_PAGES.length - 1 ? 'Grant Permission' : 'Next'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
};
