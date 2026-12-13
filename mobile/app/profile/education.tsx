import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { Education } from '../../src/features/profile/types';
import { isValidDateRange } from '../../src/features/profile/validation';
import { colors } from '../../src/theme/colors';

export default function EducationScreen() {
  const [items, setItems] = useState<Education[]>([]);
  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [field, setField] = useState('');
  const [startDate, setStartDate] = useState('2021-06-01');
  const [endDate, setEndDate] = useState('2025-05-01');

  const load = async () => {
    try { setItems(await profileDataService.listEducation()); } catch {}
  };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!degree.trim() || !institution.trim()) return Alert.alert('Validation', 'Degree and institution are required.');
    if (!isValidDateRange(startDate, endDate)) return Alert.alert('Validation', 'End date must be after start date.');
    try {
      await profileDataService.addEducation({
        degree: degree.trim(),
        institution: institution.trim(),
        field_of_study: field.trim(),
        start_date: startDate,
        end_date: endDate || null,
        is_current: false,
        grade: null,
        description: null,
      });
      setDegree(''); setInstitution(''); setField('');
      load();
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Education', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await profileDataService.deleteEducation(id); load(); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Add Education</Text>
      <TextInput style={styles.input} placeholder="Degree (e.g. B.Tech)" value={degree} onChangeText={setDegree} />
      <TextInput style={styles.input} placeholder="Institution" value={institution} onChangeText={setInstitution} />
      <TextInput style={styles.input} placeholder="Field of study" value={field} onChangeText={setField} />
      <TextInput style={styles.input} placeholder="Start Date (YYYY-MM-DD)" value={startDate} onChangeText={setStartDate} />
      <TextInput style={styles.input} placeholder="End Date (YYYY-MM-DD)" value={endDate} onChangeText={setEndDate} />
      <TouchableOpacity style={styles.btn} onPress={handleAdd}><Text style={styles.btnText}>Add Education</Text></TouchableOpacity>

      <Text style={styles.sectionTitle}>Saved Education ({items.length})</Text>
      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.cardTitle}>{item.degree} — {item.institution}</Text>
          <Text style={styles.cardSub}>{item.start_date} to {item.end_date ?? 'Present'}</Text>
          <TouchableOpacity onPress={() => handleDelete(item.id)}><Text style={styles.delete}>Delete</Text></TouchableOpacity>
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
