import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { assistantService } from '../../src/features/assistant/services';
import { colors } from '../../src/theme/colors';

export default function MockInterviewScreen() {
  const [question, setQuestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ strengths: string; improvements: string } | null>(null);

  const handleNextQuestion = async () => {
    try {
      const res = await assistantService.generateQuestion('mixed');
      setQuestion(res.question);
      setAnswer('');
      setFeedback(null);
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!question || !answer.trim()) return Alert.alert('Validation', 'Please enter your answer.');
    try {
      const res = await assistantService.evaluateAnswer(question, answer.trim());
      setFeedback(res.feedback);
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>AI Mock Interview</Text>
      <TouchableOpacity style={styles.btn} onPress={handleNextQuestion}>
        <Text style={styles.btnText}>{question ? 'Next Question' : 'Start Mock Interview'}</Text>
      </TouchableOpacity>

      {question ? (
        <View style={styles.card}>
          <Text style={styles.qText}>{question}</Text>
          <TextInput style={styles.area} multiline placeholder="Type your answer..." value={answer} onChangeText={setAnswer} />
          <TouchableOpacity style={[styles.btn, { backgroundColor: colors.light.secondary }]} onPress={handleSubmitAnswer}>
            <Text style={styles.btnText}>Submit for Feedback</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {feedback ? (
        <View style={styles.card}>
          <Text style={styles.fbTitle}>Practice Feedback</Text>
          <Text style={styles.fbText}>Strengths: {feedback.strengths}</Text>
          <Text style={styles.fbText}>To Improve: {feedback.improvements}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 10 },
  qText: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  area: { height: 110, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, padding: 10, textAlignVertical: 'top' },
  fbTitle: { fontSize: 16, fontWeight: '700', color: colors.light.secondary },
  fbText: { fontSize: 14, color: colors.light.textSecondary },
});
