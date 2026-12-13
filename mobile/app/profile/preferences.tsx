import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { profileDataService } from '../../src/features/profile/services';
import { colors } from '../../src/theme/colors';

export default function CareerPreferencesScreen() {
  const router = useRouter();
  const [roles, setRoles] = useState('');
  const [locations, setLocations] = useState('');
  const [workMode, setWorkMode] = useState<'remote' | 'hybrid' | 'onsite' | 'any'>('any');

  useEffect(() => {
    profileDataService.getPreferences().then((p) => {
      if (p) {
        setRoles(p.desired_roles.join(', '));
        setLocations(p.preferred_locations.join(', '));
        setWorkMode(p.work_mode);
      }
    }).catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      await profileDataService.upsertPreferences({
        desired_roles: roles.split(',').map((s) => s.trim()).filter(Boolean),
        preferred_industries: [],
        preferred_locations: locations.split(',').map((s) => s.trim()).filter(Boolean),
        work_mode: workMode,
        employment_types: ['full_time'],
        experience_level: 'fresher',
        min_salary: null,
        max_salary: null,
        currency: 'INR',
      });
      Alert.alert('Saved', 'Career preferences updated.', [{ text: 'OK', onPress: () => router.back() }]);
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Desired Roles (comma-separated)</Text>
      <TextInput style={styles.input} value={roles} onChangeText={setRoles} placeholder="Frontend Engineer, React Native Developer" />
      <Text style={styles.label}>Preferred Locations (comma-separated)</Text>
      <TextInput style={styles.input} value={locations} onChangeText={setLocations} placeholder="Bengaluru, Pune, Remote" />
      <TouchableOpacity style={styles.btn} onPress={handleSave}><Text style={styles.btnText}>Save Preferences</Text></TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  label: { fontSize: 13, fontWeight: '600', color: colors.light.textSecondary },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  btnText: { color: '#FFFFFF', fontWeight: '600' },
});
