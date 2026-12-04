import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppText as Text } from '../../../components/ui/AppText';
import { Screen, AppButton, AppTextInput } from '../../../components';
import { OnboardingStackParamList } from '../../../navigation/types';
import { useTheme } from '../../../theme';
import { getFocusDuration, getFocusEnabled, getUserName, setFocusDuration, setFocusEnabled, setUserName } from '../../../utils/storage';
import { createStyles } from './styles';

const DURATIONS = [15, 25, 45];

export const ProfileSurveyScreen = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const [name, updateName] = useState(getUserName() === 'Stranger' ? '' : getUserName());
  const [focusEnabled, updateFocusEnabled] = useState(getFocusEnabled());
  const [duration, updateDuration] = useState(getFocusDuration());

  const continueSetup = () => {
    if (!name.trim()) return;
    setUserName(name.trim());
    setFocusEnabled(focusEnabled);
    setFocusDuration(duration);
    navigation.navigate('Permission');
  };

  return (
    <Screen showBackButton onBack={() => navigation.goBack()}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>SETUP · 1 OF 3</Text>
          <View style={styles.progressTrack}>
            {[0, 1, 2].map((step) => <View key={step} style={[styles.progressSegment, step === 0 && styles.progressActive]} />)}
          </View>
        </View>
        <Text style={styles.eyebrow}>MAKE IT YOURS</Text>
        <Text style={styles.title}>A little about you</Text>
        <Text style={styles.subtitle}>Let’s make room for what matters to you.</Text>

        <Text style={styles.fieldLabel}>What should I call you?</Text>
        <AppTextInput placeholder="Your name" value={name} onChangeText={updateName} autoCapitalize="words" />

        <View style={styles.focusCard}>
          <View style={styles.focusHeading}>
            <View style={styles.focusCopy}>
              <Text style={styles.fieldLabel}>Focus sessions</Text>
              <Text style={styles.helper}>Optional quiet time for a task you choose.</Text>
            </View>
            <Switch value={focusEnabled} onValueChange={updateFocusEnabled} trackColor={{ true: '#69C7A3' }} />
          </View>
          {focusEnabled && (
            <>
              <Text style={styles.helper}>Choose a session duration</Text>
              <View style={styles.durationRow}>
                {DURATIONS.map((minutes) => (
                  <Pressable key={minutes} accessibilityRole="button" accessibilityState={{ selected: duration === minutes }} onPress={() => updateDuration(minutes)} style={[styles.durationChip, duration === minutes && styles.durationSelected]}>
                    <Text style={[styles.durationText, duration === minutes && styles.durationTextSelected]}>{minutes} min</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.helper}>You can change this or turn Focus off any time.</Text>
            </>
          )}
        </View>

        <View style={styles.footer}>
          <AppButton title="Continue" onPress={continueSetup} disabled={!name.trim()} gradientColors={['#19483B', '#19483B']} textStyle={{ color: '#FFFFFF', fontFamily: 'Nunito-Bold', fontSize: 16, letterSpacing: 0, textTransform: 'none' }} />
          <Text style={styles.privacy}>Your name stays on your device.</Text>
        </View>
      </ScrollView>
    </Screen>
  );
};
