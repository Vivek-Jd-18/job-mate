import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { applicationsService } from '../../src/features/applications/services';
import { colors } from '../../src/theme/colors';

export default function AddApplicationScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');

  const handleSave = async () => {
    if (!title.trim() || !company.trim()) {
      return Alert.alert('Validation', 'Job title and company are required.');
    }
    try {
      await applicationsService.create({ job_title: title.trim(), company_name: company.trim(), location: location.trim() });
      router.back();
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Add Application Manually</Text>
      <TextInput style={styles.input} placeholder="Job Title" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Company Name" value={company} onChangeText={setCompany} />
      <TextInput style={styles.input} placeholder="Location (optional)" value={location} onChangeText={setLocation} />
      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>Save Application</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 16 },
});
