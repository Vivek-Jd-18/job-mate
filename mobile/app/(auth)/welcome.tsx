import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../src/theme/colors';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.brand}>JobMate AI</Text>
        <Text style={styles.title}>Your AI-Powered Job Search Assistant</Text>
        <Text style={styles.subtitle}>
          Discover relevant jobs, tailor ATS-friendly resumes, and track every application in one place.
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/(auth)/register')}
          accessibilityRole="button"
        >
          <Text style={styles.primaryBtnText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push('/(auth)/login')}
          accessibilityRole="button"
        >
          <Text style={styles.secondaryBtnText}>I already have an account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background, padding: 24, justifyContent: 'space-between' },
  content: { marginTop: 64 },
  brand: { fontSize: 16, fontWeight: '700', color: colors.light.primary, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', color: colors.light.textPrimary, marginBottom: 12 },
  subtitle: { fontSize: 16, lineHeight: 24, color: colors.light.textSecondary },
  actions: { gap: 12, marginBottom: 16 },
  primaryBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryBtn: { backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  secondaryBtnText: { color: colors.light.textPrimary, fontSize: 16, fontWeight: '600' },
});
