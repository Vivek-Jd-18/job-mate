import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { applicationsService } from '../../src/features/applications/services';
import { JobApplication } from '../../src/features/applications/types';
import { colors } from '../../src/theme/colors';

export default function ApplicationsTrackerScreen() {
  const router = useRouter();
  const [apps, setApps] = useState<JobApplication[]>([]);

  const load = useCallback(async () => {
    try { setApps(await applicationsService.list()); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const interviewsCount = apps.filter((a) => a.status === 'interview').length;
  const offersCount = apps.filter((a) => a.status === 'offer').length;

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{apps.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{interviewsCount}</Text>
          <Text style={styles.statLabel}>Interviews</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{offersCount}</Text>
          <Text style={styles.statLabel}>Offers</Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/applications/new')}>
          <Text style={styles.addText}>+ Add Application</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.alertBtn} onPress={() => router.push('/settings/job-alerts')}>
          <Text style={styles.alertText}>Job Alerts</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={apps}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No applications tracked yet.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push(`/applications/${item.id}`)}>
            <View style={styles.cardRow}>
              <Text style={styles.title}>{item.job_title}</Text>
              <Text style={styles.badge}>{item.status.replace('_', ' ')}</Text>
            </View>
            <Text style={styles.company}>{item.company_name}</Text>
            <Text style={styles.meta}>Source: {item.status_source.replace('_', ' ')}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  statsRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  statBox: { flex: 1, backgroundColor: colors.light.surface, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.light.border, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '700', color: colors.light.primary },
  statLabel: { fontSize: 12, color: colors.light.textSecondary },
  actionRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingBottom: 8 },
  addBtn: { flex: 1, backgroundColor: colors.light.primary, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  addText: { color: '#FFFFFF', fontWeight: '600' },
  alertBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.primary, paddingHorizontal: 16, height: 44, borderRadius: 8, justifyContent: 'center' },
  alertText: { color: colors.light.primary, fontWeight: '600' },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  badge: { fontSize: 12, fontWeight: '700', color: colors.light.secondary, textTransform: 'capitalize' },
  company: { fontSize: 14, color: colors.light.textSecondary },
  meta: { fontSize: 12, color: colors.light.textDisabled },
  empty: { textAlign: 'center', marginTop: 32, color: colors.light.textSecondary },
});
