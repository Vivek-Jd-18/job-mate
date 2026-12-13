import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/providers/AuthProvider';
import { profileDataService } from '../../src/features/profile/services';
import { calculateProfileCompletion, ProfileCompletionResult } from '../../src/features/profile/completion';
import { colors } from '../../src/theme/colors';

export default function ProfileCompletionScreen() {
  const { profile } = useAuth();
  const router = useRouter();
  const [result, setResult] = useState<ProfileCompletionResult | null>(null);

  useEffect(() => {
    Promise.all([
      profileDataService.listEducation(),
      profileDataService.listExperience(),
      profileDataService.listSkills(),
      profileDataService.listProjects(),
      profileDataService.listCertifications(),
      profileDataService.getPreferences(),
    ]).then(([edu, exp, skills, proj, certs, prefs]) => {
      setResult(calculateProfileCompletion({
        profile,
        educationCount: edu.length,
        experienceCount: exp.length,
        skillsCount: skills.length,
        projectsCount: proj.length,
        certificationsCount: certs.length,
        hasPreferences: Boolean(prefs),
      }));
    }).catch(() => {});
  }, [profile]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pct}>{result?.percentage ?? 0}% Complete</Text>
      <Text style={styles.heading}>Recommended Next Steps</Text>
      {result?.missingSections.map((m) => (
        <TouchableOpacity key={m.key} style={styles.card} onPress={() => router.push(m.route as never)}>
          <Text style={styles.cardText}>Add {m.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  pct: { fontSize: 28, fontWeight: '700', color: colors.light.secondary },
  heading: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary, marginTop: 8 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border },
  cardText: { fontSize: 15, fontWeight: '500', color: colors.light.primary },
});
