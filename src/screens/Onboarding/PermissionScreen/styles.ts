import { StyleSheet } from 'react-native';

export const createStyles = () => StyleSheet.create({
  container: { backgroundColor: '#F6FAF3', flex: 1, paddingHorizontal: 24, paddingBottom: 16 },
  progressLabel: { color: '#536E61', fontFamily: 'Nunito-Bold', fontSize: 11, letterSpacing: 0.5, marginTop: 12 },
  progressTrack: { flexDirection: 'row', gap: 6, marginTop: 10, marginBottom: 25 },
  progressSegment: { backgroundColor: '#DCE6DC', borderRadius: 3, flex: 1, height: 4 },
  progressActive: { backgroundColor: '#19483B' },
  title: { color: '#19483B', fontFamily: 'Nunito-ExtraBold', fontSize: 27, lineHeight: 34 },
  subtitle: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 14, marginTop: 8 },
  timeline: { backgroundColor: '#D9EEE3', borderRadius: 12, marginTop: 18, marginBottom: 12, padding: 12 },
  timelineText: { color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 11, textAlign: 'center' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, marginTop: 10, padding: 14 },
  cardTop: { alignItems: 'center', flexDirection: 'row' },
  icon: { alignItems: 'center', backgroundColor: '#D9EEE3', borderRadius: 13, height: 40, justifyContent: 'center', marginRight: 12, width: 40 },
  cardCopy: { flex: 1, paddingRight: 6 },
  cardTitle: { color: '#19483B', fontFamily: 'Nunito-ExtraBold', fontSize: 16 },
  cardDescription: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 12, lineHeight: 17, marginTop: 2 },
  cardNote: { color: '#317761', fontFamily: 'Nunito-Bold', fontSize: 10, marginTop: 5 },
  action: { alignItems: 'center', backgroundColor: '#F5F8F0', borderRadius: 12, justifyContent: 'center', marginTop: 10, minHeight: 42, paddingHorizontal: 15, alignSelf: 'flex-end' },
  actionText: { color: '#19483B', fontFamily: 'Nunito-Bold', fontSize: 12 },
  footer: { marginTop: 'auto', paddingTop: 12 },
  footerNote: { color: '#536E61', fontFamily: 'Nunito-Medium', fontSize: 11, marginTop: 10, textAlign: 'center' },
});
