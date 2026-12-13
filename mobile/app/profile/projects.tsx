import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { profileDataService } from '../../src/features/profile/services';
import { Project } from '../../src/features/profile/types';
import { isValidUrl } from '../../src/features/profile/validation';
import { colors } from '../../src/theme/colors';

export default function ProjectsScreen() {
  const [items, setItems] = useState<Project[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [projectUrl, setProjectUrl] = useState('');

  const load = async () => { try { setItems(await profileDataService.listProjects()); } catch {} };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!name.trim()) return Alert.alert('Validation', 'Project name is required.');
    if (!isValidUrl(projectUrl)) return Alert.alert('Validation', 'Enter a valid URL.');
    try {
      await profileDataService.addProject({
        name: name.trim(),
        description: description.trim(),
        technologies: [],
        project_url: projectUrl.trim() || null,
        github_url: null,
        start_date: null,
        end_date: null,
      });
      setName(''); setDescription(''); setProjectUrl('');
      load();
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TextInput style={styles.input} placeholder="Project Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Description" value={description} onChangeText={setDescription} />
      <TextInput style={styles.input} placeholder="Project URL (optional)" value={projectUrl} onChangeText={setProjectUrl} autoCapitalize="none" />
      <TouchableOpacity style={styles.btn} onPress={handleAdd}><Text style={styles.btnText}>Add Project</Text></TouchableOpacity>
      {items.map((p) => (
        <View key={p.id} style={styles.card}>
          <Text style={styles.cardTitle}>{p.name}</Text>
          <Text style={styles.cardSub}>{p.description}</Text>
          <TouchableOpacity onPress={async () => { await profileDataService.deleteProject(p.id); load(); }}>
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
  cardSub: { fontSize: 13, color: colors.light.textSecondary },
  delete: { color: colors.light.error, fontSize: 13, fontWeight: '600', marginTop: 4 },
});
