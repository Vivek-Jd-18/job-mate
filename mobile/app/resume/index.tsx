import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { resumeService } from '../../src/features/resume/services';
import { ResumeRecord } from '../../src/features/resume/schema';
import { colors } from '../../src/theme/colors';

export default function ResumeLibraryScreen() {
  const router = useRouter();
  const [resumes, setResumes] = useState<ResumeRecord[]>([]);

  const load = useCallback(async () => {
    try { setResumes(await resumeService.listResumes()); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleDelete = (resume: ResumeRecord) => {
    Alert.alert('Delete Resume', `Delete ${resume.original_file_name}? Your profile data will be preserved.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await resumeService.deleteResume(resume); load(); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.uploadBtn} onPress={() => router.push('/resume/upload')}>
        <Text style={styles.uploadText}>+ Upload Resume (PDF / DOCX)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.uploadBtn, { backgroundColor: colors.light.secondary }]} onPress={() => router.push('/resume-builder')}>
        <Text style={styles.uploadText}>Open AI Resume Builder</Text>
      </TouchableOpacity>

      {resumes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No resumes uploaded yet</Text>
          <Text style={styles.emptySub}>Upload a PDF or DOCX resume to extract your profile with AI.</Text>
        </View>
      ) : (
        resumes.map((r) => (
          <View key={r.id} style={styles.card}>
            <Text style={styles.fileName}>{r.original_file_name}</Text>
            <Text style={styles.meta}>Status: {r.status} • {(r.file_size / 1024).toFixed(0)} KB</Text>
            <TouchableOpacity onPress={() => handleDelete(r)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  uploadBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  uploadText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  empty: { padding: 24, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  emptySub: { fontSize: 14, color: colors.light.textSecondary, textAlign: 'center' },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  fileName: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  meta: { fontSize: 13, color: colors.light.textSecondary },
  delete: { color: colors.light.error, fontSize: 13, fontWeight: '600', marginTop: 6 },
});
