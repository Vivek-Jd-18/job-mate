import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { Certification } from '../../src/features/profile/types';
import { colors } from '../../src/theme/colors';

export default function CertificationsScreen() {
  const [items, setItems] = useState<Certification[]>([]);
  const [name, setName] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('2025-01-01');

  const load = async () => { try { setItems(await profileDataService.listCertifications()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!name.trim() || !issuer.trim()) return Alert.alert('Validation', 'Name and issuer are required.');
    try {
      await profileDataService.addCertification({
        name: name.trim(),
        issuing_organization: issuer.trim(),
        issue_date: issueDate,
        expiry_date: null,
        credential_id: null,
        credential_url: null,
      });
      setName(''); setIssuer('');
      load();
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TextInput style={styles.input} placeholder="Certification Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Issuing Organization" value={issuer} onChangeText={setIssuer} />
      <TextInput style={styles.input} placeholder="Issue Date (YYYY-MM-DD)" value={issueDate} onChangeText={setIssueDate} />
      <TouchableOpacity style={styles.btn} onPress={handleAdd}><Text style={styles.btnText}>Add Certification</Text></TouchableOpacity>
      {items.map((c) => (
        <View key={c.id} style={styles.card}>
          <Text style={styles.cardTitle}>{c.name} — {c.issuing_organization}</Text>
          <TouchableOpacity onPress={async () => { await profileDataService.deleteCertification(c.id); load(); }}>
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
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600' },
  card: { backgroundColor: colors.light.surface, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  delete: { color: colors.light.error, fontSize: 13, fontWeight: '600', marginTop: 4 },
});
