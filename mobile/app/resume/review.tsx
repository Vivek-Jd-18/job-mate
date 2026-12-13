import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ExtractedResumeData } from '../../src/features/resume/schema';
import { resumeService } from '../../src/features/resume/services';
import { colors } from '../../src/theme/colors';

export default function ResumeReviewScreen() {
  const { data } = useLocalSearchParams<{ data?: string }>();
  const router = useRouter();
  const extracted: ExtractedResumeData | null = data ? JSON.parse(data) : null;

  const [approvePersonal, setApprovePersonal] = useState(true);
  const [approveEducation, setApproveEducation] = useState(true);
  const [approveSkills, setApproveSkills] = useState(true);
  const [saving, setSaving] = useState(false);

  if (!extracted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No extraction data available.</Text>
      </View>
    );
  }

  const handleConfirm = async () => {
    setSaving(true);
    try {
      await resumeService.applyApprovedSections(extracted, {
        personal: approvePersonal,
        education: approveEducation,
        skills: approveSkills,
      });
      Alert.alert('Profile Updated', 'Approved sections were saved to your profile.', [
        { text: 'OK', onPress: () => router.replace('/(tabs)/profile') },
      ]);
    } catch (e) {
      Alert.alert('Save Failed', (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Review Extracted Information</Text>
      {extracted.is_development_mock ? (
        <Text style={styles.mockBanner}>Development Mock Mode: Configure AI_PROVIDER_API_KEY for live parsing.</Text>
      ) : null}

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Personal Information</Text>
          <Switch value={approvePersonal} onValueChange={setApprovePersonal} />
        </View>
        <Text style={styles.meta}>Name: {extracted.personal.full_name ?? 'Not found'}</Text>
        <Text style={styles.meta}>Headline: {extracted.personal.headline ?? 'Not found'}</Text>
        <Text style={styles.meta}>City: {extracted.personal.city ?? 'Not found'}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Education ({extracted.education.length})</Text>
          <Switch value={approveEducation} onValueChange={setApproveEducation} />
        </View>
        {extracted.education.map((e, i) => (
          <Text key={i} style={styles.meta}>• {e.degree} — {e.institution}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Skills ({extracted.skills.length})</Text>
          <Switch value={approveSkills} onValueChange={setApproveSkills} />
        </View>
        <Text style={styles.meta}>{extracted.skills.join(', ') || 'None found'}</Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleConfirm} disabled={saving}>
        <Text style={styles.btnText}>{saving ? 'Saving...' : 'Confirm & Save Selected'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  mockBanner: { backgroundColor: '#FEF3C7', color: '#92400E', padding: 10, borderRadius: 8, fontSize: 13 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  meta: { fontSize: 14, color: colors.light.textSecondary },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
