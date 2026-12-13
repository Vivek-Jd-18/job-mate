import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { jobsService } from '../../src/features/jobs/services';
import { isSafeExternalUrl, JobListing } from '../../src/features/jobs/types';
import { colors } from '../../src/theme/colors';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const [job, setJob] = useState<JobListing | null>(null);

  useEffect(() => {
    if (id) jobsService.getJobById(id).then(setJob).catch(() => {});
  }, [id]);

  if (!job) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading job details...</Text>
      </View>
    );
  }

  const handleApply = async () => {
    if (!isSafeExternalUrl(job.application_url)) {
      Alert.alert('Invalid URL', 'This job does not have a valid external application link.');
      return;
    }
    await Linking.openURL(job.application_url);
  };

  const handleSave = async () => {
    try {
      await jobsService.saveJob(job.id);
      Alert.alert('Saved', 'Job added to your Saved Jobs.');
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.company}>{job.company_name}</Text>
      <Text style={styles.meta}>
        {[job.location_city, job.work_mode, job.employment_type.replace('_', ' ')].filter(Boolean).join(' • ')}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleApply}>
          <Text style={styles.primaryText}>Apply Externally</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleSave}>
          <Text style={styles.secondaryText}>Save</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.primaryBtn, { backgroundColor: colors.light.secondary }]}
        onPress={() => router.push(`/applications/prepare/${job.id}`)}
      >
        <Text style={styles.primaryText}>Prepare Application (AI)</Text>
      </TouchableOpacity>

      <Text style={styles.section}>Description</Text>
      <Text style={styles.body}>{job.description || 'No description provided.'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  company: { fontSize: 16, fontWeight: '600', color: colors.light.textSecondary },
  meta: { fontSize: 13, color: colors.light.textDisabled },
  actions: { flexDirection: 'row', gap: 10, marginVertical: 8 },
  primaryBtn: { flex: 1, backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  primaryText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  secondaryBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.primary, paddingHorizontal: 20, height: 48, borderRadius: 8, justifyContent: 'center' },
  secondaryText: { color: colors.light.primary, fontWeight: '600', fontSize: 15 },
  section: { fontSize: 16, fontWeight: '700', color: colors.light.textPrimary, marginTop: 8 },
  body: { fontSize: 15, lineHeight: 22, color: colors.light.textSecondary },
});
