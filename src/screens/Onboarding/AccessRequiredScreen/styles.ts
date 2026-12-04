import { StyleSheet } from 'react-native';

export const createStyles = () => StyleSheet.create({
  container: { backgroundColor: '#F6FAF3', flex: 1, paddingHorizontal: 24, paddingTop: 24 },
  progressLabel: { color: '#536E61', fontFamily: 'Nunito-Bold', fontSize: 11, letterSpacing: 0.5 },
  progressTrack: { flexDirection: 'row', gap: 6, marginTop: 10 },
  progressSegment: { borderRadius: 3, flex: 1, height: 4 },
  progressActive: { backgroundColor: '#19483B' },
  title: { color: '#19483B', fontFamily: 'Nunito-ExtraBold', fontSize: 27, marginTop: 18 },
  mascot: { alignSelf: 'center', height: 208, marginTop: 18, width: 184 },
  heading: { color: '#19483B', fontFamily: 'Nunito-ExtraBold', fontSize: 23, lineHeight: 31, marginTop: 20, textAlign: 'center' },
  body: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 14, lineHeight: 21, marginTop: 12, textAlign: 'center' },
  steps: { backgroundColor: '#FFFFFF', borderRadius: 18, marginTop: 20, padding: 16 },
  stepText: { color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 12, lineHeight: 20 },
  footer: { marginTop: 'auto', paddingBottom: 16 },
  skipButton: { marginTop: 4 },
  secondaryAction: { marginTop: 8 },
});
