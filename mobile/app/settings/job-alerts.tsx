import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { applicationsService } from '../../src/features/applications/services';
import { JobAlertPreference } from '../../src/features/applications/types';
import { colors } from '../../src/theme/colors';

export default function JobAlertsScreen() {
  const [alerts, setAlerts] = useState<JobAlertPreference[]>([]);
  const [keywords, setKeywords] = useState('');
  const [location, setLocation] = useState('');

  const load = async () => { try { setAlerts(await applicationsService.listAlerts()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!keywords.trim()) return Alert.alert('Validation', 'Enter keywords (e.g. React Native).');
    await applicationsService.createAlert(keywords.trim(), location.trim());
    setKeywords(''); setLocation('');
    load();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Job Alerts</Text>
      <TextInput style={styles.input} placeholder="Keywords (e.g. React Native, Python)" value={keywords} onChangeText={setKeywords} />
      <TextInput style={styles.input} placeholder="Location (optional)" value={location} onChangeText={setLocation} />
      <TouchableOpacity style={styles.btn} onPress={handleAdd}><Text style={styles.btnText}>Create Daily Alert</Text></TouchableOpacity>
      {alerts.map((a) => (
        <View key={a.id} style={styles.card}>
          <Text style={styles.cardTitle}>{a.keywords}</Text>
          <Text style={styles.meta}>{a.location || 'Any location'} • {a.frequency}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600' },
  card: { backgroundColor: colors.light.surface, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  meta: { fontSize: 13, color: colors.light.textSecondary },
});
