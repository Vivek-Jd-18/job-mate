import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { CandidateSkill } from '../../src/features/profile/types';
import { colors } from '../../src/theme/colors';

export default function SkillsScreen() {
  const [skills, setSkills] = useState<CandidateSkill[]>([]);
  const [skillName, setSkillName] = useState('');

  const load = async () => { try { setSkills(await profileDataService.listSkills()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    const trimmed = skillName.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.skill_name.toLowerCase() === trimmed.toLowerCase())) {
      return Alert.alert('Duplicate', 'This skill is already in your profile.');
    }
    try {
      await profileDataService.addSkill({ skill_name: trimmed, category: 'technical', proficiency: 'intermediate' });
      setSkillName('');
      load();
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholder="Add skill (e.g. TypeScript)" value={skillName} onChangeText={setSkillName} />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}><Text style={styles.addText}>Add</Text></TouchableOpacity>
      </View>
      <View style={styles.chips}>
        {skills.map((s) => (
          <TouchableOpacity key={s.id} style={styles.chip} onPress={async () => { await profileDataService.deleteSkill(s.id); load(); }}>
            <Text style={styles.chipText}>{s.skill_name} ✕</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 16 },
  row: { flexDirection: 'row', gap: 10 },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  addBtn: { backgroundColor: colors.light.primary, paddingHorizontal: 20, height: 48, borderRadius: 8, justifyContent: 'center' },
  addText: { color: '#FFFFFF', fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  chipText: { fontSize: 14, color: colors.light.textPrimary },
});
