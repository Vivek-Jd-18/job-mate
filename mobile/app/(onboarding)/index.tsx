import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../src/providers/AuthProvider';
import { updateMyProfile } from '../../src/services/supabase';
import { colors } from '../../src/theme/colors';

export default function OnboardingPlaceholderScreen() {
  const { refreshProfile } = useAuth();
  const [saving, setSaving] = useState(false);

  const handleComplete = async () => {
    setSaving(true);
    const { error } = await updateMyProfile({ onboarding_completed: true });
    setSaving(false);
    if (error) {
      Alert.alert('Error', error.message);
      return;
    }
    await refreshProfile();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome to JobMate AI</Text>
      <Text style={styles.subtitle}>
        Onboarding placeholder (Phase 3). Full candidate onboarding will be implemented in Phase 4.
      </Text>
      <TouchableOpacity style={styles.primaryBtn} onPress={handleComplete} disabled={saving}>
        <Text style={styles.primaryBtnText}>{saving ? 'Saving...' : 'Continue to Home'}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background, padding: 24, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', color: colors.light.textPrimary, marginBottom: 12 },
  subtitle: { fontSize: 15, color: colors.light.textSecondary, marginBottom: 24, lineHeight: 22 },
  primaryBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
