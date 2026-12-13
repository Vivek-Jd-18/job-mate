import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { assistantService } from '../../src/features/assistant/services';
import { colors } from '../../src/theme/colors';

export default function CareerChatScreen() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    try {
      const res = await assistantService.sendCareerMessage(text);
      setMessages((prev) => [...prev, { role: 'assistant', text: res.reply }]);
    } catch (e) {
      Alert.alert('Error', (e as Error).message);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={{ padding: 16, gap: 10 }}
        ListEmptyComponent={<Text style={styles.empty}>Ask a career, skill-gap, or interview question.</Text>}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.aiBubble]}>
            <Text style={item.role === 'user' ? styles.userText : styles.aiText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput style={styles.input} placeholder="Ask Career Assistant..." value={input} onChangeText={setInput} />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}><Text style={styles.sendText}>Send</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  empty: { textAlign: 'center', marginTop: 48, color: colors.light.textSecondary },
  bubble: { padding: 12, borderRadius: 12, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: colors.light.primary },
  aiBubble: { alignSelf: 'flex-start', backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border },
  userText: { color: '#FFFFFF', fontSize: 14 },
  aiText: { color: colors.light.textPrimary, fontSize: 14 },
  inputRow: { flexDirection: 'row', gap: 8, padding: 12, borderTopWidth: 1, borderTopColor: colors.light.border, backgroundColor: colors.light.surface },
  input: { flex: 1, height: 44, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  sendBtn: { backgroundColor: colors.light.primary, paddingHorizontal: 16, height: 44, borderRadius: 8, justifyContent: 'center' },
  sendText: { color: '#FFFFFF', fontWeight: '600' },
});
