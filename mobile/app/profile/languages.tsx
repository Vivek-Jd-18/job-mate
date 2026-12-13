import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { Language } from '../../src/features/profile/types';
import { colors } from '../../src/theme/colors';

export default function LanguagesScreen() {
  const [items, setItems] = useState<Language[]>([]);
  const [lang, setLang] = useState('');

  const load = async () => { try { setItems(await profileDataService.listLanguages()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    const trimmed = lang.trim();
    if (!trimmed) return;
    if (items.some((l) => l.language_name.toLowerCase() === trimmed.toLowerCase())) {
      return Alert.alert('Duplicate', 'Language already added.');
    }
    try {
      await profileDataService.addLanguage({ language_name: trimmed, proficiency: 'fluent' });
      setLang('');
      load();
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Add language (e.g. English, Hindi)" value={lang} onChangeText={setLang} />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}><Text style={styles.addText}>Add</Text></TouchableOpacity>
      </View>
      {items.map((l) => (
        <View key={l.id} style={styles.card}>
          <Text style={styles.cardTitle}>{l.language_name} ({l.proficiency})</Text>
          <TouchableOpacity onPress={async () => { await profileDataService.deleteLanguage(l.id); load(); }}>
            <Text style={styles.delete}>Remove</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  addBtn: { backgroundColor: colors.light.primary, paddingHorizontal: 20, height: 48, borderRadius: 8, justifyContent: 'center' },
  addText: { color: '#FFFFFF', fontWeight: '600' },
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.light.surface, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border },
  cardTitle: { fontSize: 15, fontWeight: '500', color: colors.light.textPrimary },
  delete: { color: colors.light.error, fontSize: 13, fontWeight: '600' },
});
