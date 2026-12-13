import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useAuth } from '../../src/providers/AuthProvider';
import { matchingService } from '../../src/features/matching/services';
import { MatchResult } from '../../src/features/matching/engine';
import { colors } from '../../src/theme/colors';

export default function HomeDashboard() {
  const { profile, user } = useAuth();
  const router = useRouter();
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadMatches = useCallback(async () => {
    try {
      setMatches(await matchingService.getRecommendations());
    } catch {
      setMatches([]);
    }
  }, []);

  useFocusEffect(useCallback(() => { loadMatches(); }, [loadMatches]));

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMatches();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.job.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.greeting}>Hello, {profile?.full_name || user?.email || 'Candidate'}</Text>
            <Text style={styles.sub}>
              Recommended Jobs • Compatibility estimate based on your available profile (not a hiring prediction).
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No recommendations yet</Text>
            <Text style={styles.emptySub}>Complete your skills & preferences or ingest jobs to see personalized matches.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: '/jobs/match/[id]', params: { id: item.job.id, data: JSON.stringify(item) } })}
          >
            <View style={styles.cardRow}>
              <Text style={styles.jobTitle}>{item.job.title}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.compatibilityScore}% Match</Text>
              </View>
            </View>
            <Text style={styles.company}>{item.job.company_name} • {item.job.work_mode}</Text>
            {item.reasons[0] ? <Text style={styles.reason}>{item.reasons[0]}</Text> : null}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  header: { marginBottom: 8 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  sub: { fontSize: 13, color: colors.light.textSecondary, marginTop: 4 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  jobTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.light.textPrimary },
  badge: { backgroundColor: '#CCFBF1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { color: colors.light.secondary, fontSize: 12, fontWeight: '700' },
  company: { fontSize: 14, color: colors.light.textSecondary },
  reason: { fontSize: 13, color: colors.light.primary, marginTop: 2 },
  empty: { padding: 32, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  emptySub: { fontSize: 14, color: colors.light.textSecondary, textAlign: 'center' },
});
