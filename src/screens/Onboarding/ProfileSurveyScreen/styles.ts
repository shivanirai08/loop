import { StyleSheet } from 'react-native';
import { ThemeType } from '../../../theme';

export const createStyles = (theme: ThemeType) => StyleSheet.create({
  container: { backgroundColor: '#F6FAF3', flexGrow: 1, paddingHorizontal: 24, paddingBottom: 24 },
  progressHeader: { marginBottom: 30, paddingTop: 12 },
  progressLabel: { color: '#536E61', fontFamily: 'Nunito-Bold', fontSize: 11, letterSpacing: 0.5, marginBottom: 10 },
  progressTrack: { flexDirection: 'row', gap: 6 },
  progressSegment: { backgroundColor: '#DCE6DC', borderRadius: 3, flex: 1, height: 4 },
  progressActive: { backgroundColor: '#19483B' },
  // eyebrow: { color: '#317761', fontFamily: 'Nunito-Bold', fontSize: 11, letterSpacing: 1, marginBottom: 8 },
  title: { color: '#19483B', fontFamily: 'Nunito-ExtraBold', fontSize: 28, lineHeight: 36 },
  subtitle: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 14, lineHeight: 20, marginTop: 8, marginBottom: 12 },
  fieldLabel: { color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 15, marginBottom: 10 },
  helper: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 12, lineHeight: 18 },
  focusCard: { backgroundColor: '#FFFFFF', borderRadius: 20, marginTop: 24, padding: 18 },
  focusHeading: { alignItems: 'center', flexDirection: 'row', marginBottom: 10 },
  focusCopy: { flex: 1 },
  durationRow: { flexDirection: 'row', gap: 10, marginVertical: 14 },
  durationChip: { alignItems: 'center', backgroundColor: '#F5F8F0', borderColor: '#DCE6DC', borderRadius: 13, borderWidth: 1, flex: 1, justifyContent: 'center', minHeight: 48 },
  durationSelected: { backgroundColor: '#19483B', borderColor: '#19483B' },
  durationText: { color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 14 },
  durationTextSelected: { color: '#FFFFFF' },
  footer: { marginTop: 'auto', paddingTop: 32 },
  privacy: { color: theme.colors.textSecondary, fontFamily: 'Nunito-SemiBold', fontSize: 11, marginTop: 12, textAlign: 'center' },
});
