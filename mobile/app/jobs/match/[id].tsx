import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MatchResult } from '../../../src/features/matching/engine';
import { matchingService } from '../../../src/features/matching/services';
import { colors } from '../../../src/theme/colors';

export default function MatchBreakdownScreen() {
  const { data } = useLocalSearchParams<{ data?: string }>();
  const router = useRouter();
  const match: MatchResult | null = data ? JSON.parse(data) : null;

  if (!match) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Match details unavailable.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{match.job.title}</Text>
      <Text style={styles.score}>{match.compatibilityScore}% Job Compatibility Score</Text>
      <Text style={styles.disclaimer}>
        Compatibility estimate based on your available profile information. It is not a hiring or selection prediction.
      </Text>

      <View style={styles.card}>
        <Text style={styles.section}>Why this job matches</Text>
        {match.reasons.length ? match.reasons.map((r, i) => <Text key={i} style={styles.item}>• {r}</Text>) : <Text style={styles.item}>• General profile alignment</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Skill Gap Analysis</Text>
        <Text style={styles.subLabel}>Matching Skills: {match.matchingSkills.join(', ') || 'None listed'}</Text>
        <Text style={styles.subLabel}>Missing Skills: {match.missingSkills.join(', ') || 'None'}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={() => router.push(`/jobs/${match.job.id}`)}>
        <Text style={styles.btnText}>View Full Job Details</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.dismissBtn}
        onPress={async () => {
          await matchingService.dismissRecommendation(match.job.id);
          router.back();
        }}
      >
        <Text style={styles.dismissText}>Dismiss Recommendation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  score: { fontSize: 24, fontWeight: '700', color: colors.light.secondary },
  disclaimer: { fontSize: 12, color: colors.light.textSecondary },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  section: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  item: { fontSize: 14, color: colors.light.textSecondary },
  subLabel: { fontSize: 14, color: colors.light.textSecondary },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  dismissBtn: { height: 44, justifyContent: 'center', alignItems: 'center' },
  dismissText: { color: colors.light.textSecondary, fontWeight: '600' },
});
