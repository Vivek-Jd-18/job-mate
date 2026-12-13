import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';

export default function AssistantHubScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>AI Career & Interview Assistant</Text>
      <Text style={styles.subtitle}>Practice interviews, get structured feedback, and ask career questions.</Text>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/interviews/mock')}>
        <Text style={styles.cardTitle}>Start AI Mock Interview</Text>
        <Text style={styles.cardSub}>Practice technical, behavioral (STAR), HR, or fresher questions with feedback.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/assistant/chat')}>
        <Text style={styles.cardTitle}>AI Career Assistant Chat</Text>
        <Text style={styles.cardSub}>Get guidance on skill gaps, career transitions, and salary preparation.</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 14 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  subtitle: { fontSize: 14, color: colors.light.textSecondary, marginBottom: 4 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 6 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: colors.light.primary },
  cardSub: { fontSize: 14, color: colors.light.textSecondary, lineHeight: 20 },
});
