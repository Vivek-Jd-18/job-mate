import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { resumeBuilderService } from '../../src/features/resume-builder/services';
import { checkResumeQuality } from '../../src/features/resume-builder/qualityChecker';
import { CandidateResumeRecord } from '../../src/features/resume-builder/types';
import { colors } from '../../src/theme/colors';

export default function ResumeEditorScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [resume, setResume] = useState<CandidateResumeRecord | null>(null);
  const [summary, setSummary] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    resumeBuilderService.list().then((all) => {
      const found = all.find((r) => r.id === id) ?? null;
      setResume(found);
      setSummary(found?.resume_data.summary ?? '');
    }).catch(() => {});
  }, [id]);

  if (!resume) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading resume...</Text>
      </View>
    );
  }

  const issues = checkResumeQuality({ ...resume.resume_data, summary });

  const handleSave = async () => {
    try {
      const updated = await resumeBuilderService.update(resume.id, {
        resume_data: { ...resume.resume_data, summary },
      });
      setResume(updated);
      Alert.alert('Saved', 'Resume updated.');
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  const handleAiAssist = async () => {
    try {
      const res = await resumeBuilderService.requestAiAssist('summary', summary);
      setAiSuggestion(res.suggestion);
    } catch (e) {
      Alert.alert('AI Assist', (e as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{resume.resume_name}</Text>

      <Text style={styles.label}>Professional Summary</Text>
      <TextInput
        style={styles.textArea}
        multiline
        value={summary}
        onChangeText={setSummary}
        placeholder="Write or improve your professional summary"
      />

      <TouchableOpacity style={styles.aiBtn} onPress={handleAiAssist}>
        <Text style={styles.aiBtnText}>AI Improve Summary</Text>
      </TouchableOpacity>

      {aiSuggestion ? (
        <View style={styles.suggestionBox}>
          <Text style={styles.suggestionText}>{aiSuggestion}</Text>
          <View style={styles.row}>
            <TouchableOpacity onPress={() => { setSummary(aiSuggestion); setAiSuggestion(null); }}>
              <Text style={styles.accept}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setAiSuggestion(null)}>
              <Text style={styles.reject}>Dismiss</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      <Text style={styles.label}>Quality Checker ({issues.length} items)</Text>
      {issues.map((issue, idx) => (
        <Text key={idx} style={styles.issue}>• {issue.message}</Text>
      ))}

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save Resume</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.exportBtn} onPress={() => resumeBuilderService.exportPdf(resume)}>
        <Text style={styles.exportText}>Export PDF</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  label: { fontSize: 14, fontWeight: '600', color: colors.light.textSecondary, marginTop: 8 },
  textArea: { height: 110, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, padding: 12, textAlignVertical: 'top' },
  aiBtn: { backgroundColor: colors.light.secondary, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  aiBtnText: { color: '#FFFFFF', fontWeight: '600' },
  suggestionBox: { backgroundColor: '#EEF2FF', padding: 12, borderRadius: 8, gap: 8 },
  suggestionText: { fontSize: 14, color: colors.light.textPrimary },
  row: { flexDirection: 'row', gap: 16 },
  accept: { color: colors.light.primary, fontWeight: '700' },
  reject: { color: colors.light.textSecondary, fontWeight: '600' },
  issue: { fontSize: 13, color: colors.light.textSecondary },
  saveBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  exportBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  exportText: { color: colors.light.primary, fontSize: 16, fontWeight: '600' },
});
