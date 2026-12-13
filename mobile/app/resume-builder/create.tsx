import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { resumeBuilderService } from '../../src/features/resume-builder/services';
import { RESUME_TEMPLATES } from '../../src/features/resume-builder/templates';
import { ResumeTemplateId } from '../../src/features/resume-builder/types';
import { colors } from '../../src/theme/colors';

export default function CreateResumeScreen() {
  const router = useRouter();
  const [name, setName] = useState('My Professional Resume');
  const [source, setSource] = useState<'profile' | 'scratch'>('profile');
  const [templateId, setTemplateId] = useState<ResumeTemplateId>('minimal-ats');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return Alert.alert('Validation', 'Please enter a resume name.');
    setCreating(true);
    try {
      const resume_data =
        source === 'profile'
          ? await resumeBuilderService.buildInitialDataFromProfile()
          : {
              contact: { fullName: '', email: '', phone: '', location: '', headline: '' },
              summary: '',
              experience: [],
              education: [],
              skills: [],
              projects: [],
              certifications: [],
              languages: [],
            };

      const created = await resumeBuilderService.create({
        resume_name: name.trim(),
        template_id: templateId,
        resume_type: 'general',
        resume_data,
      });
      router.replace({ pathname: '/resume-builder/editor', params: { id: created.id } });
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Resume Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Data Source</Text>
      <TouchableOpacity style={[styles.option, source === 'profile' && styles.selected]} onPress={() => setSource('profile')}>
        <Text style={styles.optTitle}>Build from My Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.option, source === 'scratch' && styles.selected]} onPress={() => setSource('scratch')}>
        <Text style={styles.optTitle}>Start from Scratch</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Select Template</Text>
      {RESUME_TEMPLATES.map((t) => (
        <TouchableOpacity key={t.id} style={[styles.option, templateId === t.id && styles.selected]} onPress={() => setTemplateId(t.id)}>
          <Text style={styles.optTitle}>{t.name} ({t.category})</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.btn} onPress={handleCreate} disabled={creating}>
        <Text style={styles.btnText}>{creating ? 'Creating...' : 'Create & Open Editor'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 10 },
  label: { fontSize: 14, fontWeight: '600', color: colors.light.textSecondary, marginTop: 8 },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  option: { backgroundColor: colors.light.surface, padding: 14, borderRadius: 8, borderWidth: 1, borderColor: colors.light.border },
  selected: { borderColor: colors.light.primary, borderWidth: 2 },
  optTitle: { fontSize: 15, fontWeight: '500', color: colors.light.textPrimary },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 12 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
