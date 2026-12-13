import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { applicationsService } from '../../src/features/applications/services';
import { APPLICATION_STATUSES, ApplicationNote, ApplicationReminder, JobApplication } from '../../src/features/applications/types';
import { colors } from '../../src/theme/colors';

export default function ApplicationDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [app, setApp] = useState<JobApplication | null>(null);
  const [notes, setNotes] = useState<ApplicationNote[]>([]);
  const [reminders, setReminders] = useState<ApplicationReminder[]>([]);
  const [noteText, setNoteText] = useState('');

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const all = await applicationsService.list();
      setApp(all.find((a) => a.id === id) ?? null);
      setNotes(await applicationsService.listNotes(id));
      setReminders(await applicationsService.listReminders(id));
    } catch {}
  }, [id]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  if (!app) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading application...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{app.job_title}</Text>
      <Text style={styles.company}>{app.company_name}</Text>

      <Text style={styles.section}>Update Status</Text>
      <View style={styles.chips}>
        {APPLICATION_STATUSES.map((s) => (
          <TouchableOpacity
            key={s.value}
            style={[styles.chip, app.status === s.value && styles.chipActive]}
            onPress={async () => {
              await applicationsService.updateStatus(app.id, app.status, s.value);
              load();
            }}
          >
            <Text style={[styles.chipText, app.status === s.value && styles.chipTextActive]}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.section}>Notes ({notes.length})</Text>
      <View style={styles.row}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Add a note..." value={noteText} onChangeText={setNoteText} />
        <TouchableOpacity
          style={styles.addBtn}
          onPress={async () => {
            if (!noteText.trim()) return;
            await applicationsService.addNote(app.id, noteText.trim());
            setNoteText('');
            load();
          }}
        >
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>
      {notes.map((n) => (
        <Text key={n.id} style={styles.note}>• {n.note_text}</Text>
      ))}

      <Text style={styles.section}>Follow-up Reminders ({reminders.length})</Text>
      <TouchableOpacity
        style={styles.reminderBtn}
        onPress={async () => {
          const tomorrow = new Date(Date.now() + 86400000).toISOString();
          await applicationsService.addReminder(app.id, `Follow up on ${app.job_title}`, tomorrow);
          Alert.alert('Reminder Added', 'Follow-up reminder scheduled for tomorrow.');
          load();
        }}
      >
        <Text style={styles.reminderText}>+ Schedule Follow-up (Tomorrow)</Text>
      </TouchableOpacity>
      {reminders.map((r) => (
        <Text key={r.id} style={styles.note}>• {r.title}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  company: { fontSize: 15, color: colors.light.textSecondary },
  section: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border },
  chipActive: { backgroundColor: colors.light.primary, borderColor: colors.light.primary },
  chipText: { fontSize: 13, color: colors.light.textSecondary },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8 },
  input: { height: 44, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  addBtn: { backgroundColor: colors.light.primary, paddingHorizontal: 16, height: 44, borderRadius: 8, justifyContent: 'center' },
  addText: { color: '#FFFFFF', fontWeight: '600' },
  note: { fontSize: 14, color: colors.light.textSecondary },
  reminderBtn: { backgroundColor: colors.light.secondary, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  reminderText: { color: '#FFFFFF', fontWeight: '600' },
});
