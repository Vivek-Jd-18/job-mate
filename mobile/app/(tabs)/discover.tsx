import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { jobsService } from '../../src/features/jobs/services';
import { JobListing } from '../../src/features/jobs/types';
import { colors } from '../../src/theme/colors';

const WORK_MODES = ['all', 'remote', 'hybrid', 'onsite'] as const;

export default function DiscoverScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [workMode, setWorkMode] = useState<(typeof WORK_MODES)[number]>('all');
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await jobsService.searchJobs({
        query,
        work_mode: workMode === 'all' ? undefined : workMode,
      });
      setJobs(res.jobs);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [query, workMode]);

  useEffect(() => {
    const timer = setTimeout(loadJobs, 300);
    return () => clearTimeout(timer);
  }, [loadJobs]);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search title, company, or city..."
          value={query}
          onChangeText={setQuery}
        />
        <TouchableOpacity style={styles.savedBtn} onPress={() => router.push('/jobs/saved')}>
          <Text style={styles.savedText}>Saved</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.chips}>
        {WORK_MODES.map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.chip, workMode === m && styles.chipActive]}
            onPress={() => setWorkMode(m)}
          >
            <Text style={[styles.chipText, workMode === m && styles.chipTextActive]}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.light.primary} style={{ marginTop: 32 }} />
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No jobs found</Text>
              <Text style={styles.emptySub}>Try adjusting your search or filters, or ingest jobs from an authorized source.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => router.push(`/jobs/${item.id}`)}>
              <Text style={styles.jobTitle}>{item.title}</Text>
              <Text style={styles.company}>{item.company_name}</Text>
              <Text style={styles.meta}>
                {[item.location_city, item.work_mode, item.employment_type.replace('_', ' ')].filter(Boolean).join(' • ')}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  topBar: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 8 },
  searchInput: { flex: 1, height: 44, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  savedBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.primary, borderRadius: 8, paddingHorizontal: 14, justifyContent: 'center' },
  savedText: { color: colors.light.primary, fontWeight: '600' },
  chips: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border },
  chipActive: { backgroundColor: colors.light.primary, borderColor: colors.light.primary },
  chipText: { fontSize: 13, color: colors.light.textSecondary },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  jobTitle: { fontSize: 16, fontWeight: '700', color: colors.light.textPrimary },
  company: { fontSize: 14, fontWeight: '500', color: colors.light.textSecondary },
  meta: { fontSize: 13, color: colors.light.textDisabled, marginTop: 2 },
  empty: { padding: 32, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  emptySub: { fontSize: 14, color: colors.light.textSecondary, textAlign: 'center' },
});
