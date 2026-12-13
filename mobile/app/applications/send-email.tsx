import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { emailIntegrationService } from '../../src/features/email-integration/services';
import { colors } from '../../src/theme/colors';

export default function SendEmailConfirmationScreen() {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!recipient.includes('@') || !subject.trim() || !body.trim()) {
      return Alert.alert('Validation', 'Enter a valid recipient email, subject, and message body.');
    }

    Alert.alert('Confirm Send', `Send this email to ${recipient}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Send Email',
        onPress: async () => {
          setSending(true);
          try {
            await emailIntegrationService.sendApprovedEmail({
              connected_account_id: 'selected-account-id',
              recipient_email: recipient.trim(),
              subject: subject.trim(),
              body: body.trim(),
              candidate_confirmed: true,
            });
            Alert.alert('Sent', 'Email sent successfully.');
          } catch (e) {
            Alert.alert('Send Failed', (e as Error).message);
          } finally {
            setSending(false);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Final Send Confirmation</Text>
      <TextInput style={styles.input} placeholder="Recipient email" value={recipient} onChangeText={setRecipient} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Subject" value={subject} onChangeText={setSubject} />
      <TextInput style={styles.area} multiline placeholder="Message body" value={body} onChangeText={setBody} />
      <TouchableOpacity style={styles.btn} onPress={handleSend} disabled={sending}>
        <Text style={styles.btnText}>{sending ? 'Sending...' : 'Send Email'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '700', color: colors.light.textPrimary },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  area: { height: 140, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, padding: 12, textAlignVertical: 'top' },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 16 },
});
