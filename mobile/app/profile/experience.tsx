import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { WorkExperience } from '../../src/features/profile/types';
import { colors } from '../../src/theme/colors';

export default function ExperienceScreen() {
  const [items, setItems] = useState<WorkExperience[]>([]);
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [startDate, setStartDate] = useState('2023-01-01');

  const load = async () => { try { setItems(await profileDataService.listExperience()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!jobTitle.trim() || !company.trim()) return Alert.alert('Validation', 'Job title and company are required.');
    try {
      await profileDataService.addExperience({
        job_title: jobTitle.trim(),
        company_name: company.trim(),
        employment_type: 'full_time',
        location: null,
        start_date: startDate,
        end_date: null,
        is_current: true,
        description: null,
        achievements: null,
      });
      setJobTitle(''); setCompany('');
      load();
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Add Work Experience</Text>
      <TextInput style={styles.input} placeholder="Job Title" value={jobTitle} onChangeText={setJobTitle} />
      <TextInput style={styles.input} placeholder="Company Name" value={company} onChangeText={setCompany} />
      <TextInput style={styles.input} placeholder="Start Date (YYYY-MM-DD)" value={startDate} onChangeText={setStartDate} />
      <TouchableOpacity style={styles.btn} onPress={handleAdd}><Text style={styles.btnText}>Add Experience</Text></TouchableOpacity>

      <Text style={styles.sectionTitle}>Experience ({items.length})</Text>
      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.cardTitle}>{item.job_title} at {item.company_name}</Text>
          <Text style={styles.cardSub}>{item.start_date} — {item.is_current ? 'Present' : item.end_date}</Text>
          <TouchableOpacity onPress={async () => { await profileDataService.deleteExperience(item.id); load(); }}>
            <Text style={styles.delete}>Delete</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.light.textPrimary, marginTop: 8 },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600' },
  card: { backgroundColor: colors.light.surface, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  cardSub: { fontSize: 13, color: colors.light.textSecondary },
  delete: { color: colors.light.error, fontSize: 13, fontWeight: '600', marginTop: 4 },
});
