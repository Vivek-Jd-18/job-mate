import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { jobsService } from '../../src/features/jobs/services';
import { JobListing } from '../../src/features/jobs/types';
import { colors } from '../../src/theme/colors';

export default function SavedJobsScreen() {
  const router = useRouter();
  const [jobs, setJobs] = useState<JobListing[]>([]);

  const load = useCallback(async () => {
    try { setJobs(await jobsService.listSavedJobs()); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <View style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No saved jobs yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity onPress={() => router.push(`/jobs/${item.id}`)}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.company}>{item.company_name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={async () => { await jobsService.unsaveJob(item.id); load(); }}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 15, color: colors.light.textSecondary },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  title: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  company: { fontSize: 14, color: colors.light.textSecondary },
  remove: { color: colors.light.error, fontSize: 13, fontWeight: '600', marginTop: 4 },
});
