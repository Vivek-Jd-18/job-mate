import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, RefreshControl } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useAuth } from '../../src/providers/AuthProvider';
import { signOut } from '../../src/services/supabase';
import { profileDataService } from '../../src/features/profile/services';
import { calculateProfileCompletion } from '../../src/features/profile/completion';
import { colors } from '../../src/theme/colors';

const SECTIONS = [
  { label: 'Resumes & AI Parsing', route: '/resume' },
  { label: 'Personal Information', route: '/profile/personal' },
  { label: 'Education', route: '/profile/education' },
  { label: 'Work Experience', route: '/profile/experience' },
  { label: 'Skills', route: '/profile/skills' },
  { label: 'Projects', route: '/profile/projects' },
  { label: 'Certifications', route: '/profile/certifications' },
  { label: 'Languages', route: '/profile/languages' },
  { label: 'Career Preferences', route: '/profile/preferences' },
  { label: 'Connected Email Accounts', route: '/settings/email-accounts' },
] as const;

export default function ProfileOverviewScreen() {
  const { user, profile, refreshProfile } = useAuth();
  const router = useRouter();
  const [completionPct, setCompletionPct] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const loadSummary = useCallback(async () => {
    try {
      const [edu, exp, skills, proj, certs, prefs] = await Promise.all([
        profileDataService.listEducation(),
        profileDataService.listExperience(),
        profileDataService.listSkills(),
        profileDataService.listProjects(),
        profileDataService.listCertifications(),
        profileDataService.getPreferences(),
      ]);
      const result = calculateProfileCompletion({
        profile,
        educationCount: edu.length,
        experienceCount: exp.length,
        skillsCount: skills.length,
        projectsCount: proj.length,
        certificationsCount: certs.length,
        hasPreferences: Boolean(prefs),
      });
      setCompletionPct(result.percentage);
    } catch {
      // Handled gracefully when offline or unconfigured
    }
  }, [profile]);

  useFocusEffect(
    useCallback(() => {
      loadSummary();
    }, [loadSummary])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refreshProfile(), loadSummary()]);
    setRefreshing(false);
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) Alert.alert('Sign Out Failed', error.message);
  };

  const initials = (profile?.full_name || user?.email || 'JM')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{profile?.full_name || 'Candidate'}</Text>
          <Text style={styles.headline}>{profile?.professional_headline || 'Add your professional headline'}</Text>
          <Text style={styles.meta}>{user?.email}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.completionCard} onPress={() => router.push('/profile/completion')}>
        <View style={styles.completionRow}>
          <Text style={styles.completionTitle}>Profile Completion</Text>
          <Text style={styles.completionPct}>{completionPct}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${completionPct}%` }]} />
        </View>
        <Text style={styles.completionHint}>Tap to see what's missing</Text>
      </TouchableOpacity>

      <View style={styles.sectionList}>
        {SECTIONS.map((sec) => (
          <TouchableOpacity key={sec.route} style={styles.sectionItem} onPress={() => router.push(sec.route)}>
            <Text style={styles.sectionLabel}>{sec.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 16, paddingBottom: 32 },
  headerCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.light.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  name: { fontSize: 18, fontWeight: '700', color: colors.light.textPrimary },
  headline: { fontSize: 14, color: colors.light.textSecondary, marginTop: 2 },
  meta: { fontSize: 13, color: colors.light.textDisabled, marginTop: 2 },
  completionCard: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 8 },
  completionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  completionTitle: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  completionPct: { fontSize: 16, fontWeight: '700', color: colors.light.secondary },
  progressTrack: { height: 8, backgroundColor: colors.light.border, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.light.secondary },
  completionHint: { fontSize: 12, color: colors.light.textSecondary },
  sectionList: { backgroundColor: colors.light.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, overflow: 'hidden' },
  sectionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.light.border },
  sectionLabel: { fontSize: 15, fontWeight: '500', color: colors.light.textPrimary },
  chevron: { fontSize: 20, color: colors.light.textSecondary },
  signOutBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.error, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  signOutText: { color: colors.light.error, fontSize: 15, fontWeight: '600' },
});
