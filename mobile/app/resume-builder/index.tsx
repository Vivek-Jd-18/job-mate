import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { resumeBuilderService } from '../../src/features/resume-builder/services';
import { CandidateResumeRecord } from '../../src/features/resume-builder/types';
import { colors } from '../../src/theme/colors';

export default function ResumeBuilderDashboard() {
  const router = useRouter();
  const [resumes, setResumes] = useState<CandidateResumeRecord[]>([]);

  const load = useCallback(async () => {
    try { setResumes(await resumeBuilderService.list()); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleExport = async (resume: CandidateResumeRecord) => {
    try {
      await resumeBuilderService.exportPdf(resume);
    } catch (e) {
      Alert.alert('PDF Export Failed', (e as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.createBtn} onPress={() => router.push('/resume-builder/create')}>
        <Text style={styles.createText}>+ Create New Resume</Text>
      </TouchableOpacity>

      {resumes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No built resumes yet</Text>
          <Text style={styles.emptySub}>Build an ATS-friendly resume from your profile or from scratch.</Text>
        </View>
      ) : (
        resumes.map((r) => (
          <View key={r.id} style={styles.card}>
            <Text style={styles.title}>{r.resume_name}</Text>
            <Text style={styles.meta}>Template: {r.template_id} • v{r.version}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => router.push({ pathname: '/resume-builder/editor', params: { id: r.id } })}>
                <Text style={styles.link}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleExport(r)}>
                <Text style={styles.link}>Export PDF</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={async () => { await resumeBuilderService.remove(r.id); load(); }}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  createBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  createText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  empty: { padding: 24, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  emptySub: { fontSize: 14, color: colors.light.textSecondary, textAlign: 'center' },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  title: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  meta: { fontSize: 13, color: colors.light.textSecondary },
  actions: { flexDirection: 'row', gap: 16, marginTop: 6 },
  link: { color: colors.light.primary, fontWeight: '600', fontSize: 14 },
  delete: { color: colors.light.error, fontWeight: '600', fontSize: 14 },
});
