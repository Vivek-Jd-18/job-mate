import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ConnectedEmailAccount, emailIntegrationService } from '../../src/features/email-integration/services';
import { colors } from '../../src/theme/colors';

export default function EmailAccountsSettingsScreen() {
  const [accounts, setAccounts] = useState<ConnectedEmailAccount[]>([]);

  const load = useCallback(async () => {
    try { setAccounts(await emailIntegrationService.listConnectedAccounts()); } catch {}
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleConnectInfo = (provider: 'Gmail' | 'Outlook') => {
    Alert.alert(
      `Connect ${provider}`,
      `${provider} OAuth requires configuring ${provider === 'Gmail' ? 'GOOGLE_OAUTH_CLIENT_ID' : 'MICROSOFT_OAUTH_CLIENT_ID'} in Supabase Secrets and redirect URI jobmate://auth/callback.`
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Connected Email Accounts</Text>
      <Text style={styles.subtitle}>
        Connect Gmail or Outlook via OAuth 2.0 to send candidate-approved application emails. We never ask for your email password.
      </Text>

      <TouchableOpacity style={styles.btn} onPress={() => handleConnectInfo('Gmail')}>
        <Text style={styles.btnText}>Connect Gmail (OAuth)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: colors.light.secondary }]} onPress={() => handleConnectInfo('Outlook')}>
        <Text style={styles.btnText}>Connect Outlook (OAuth)</Text>
      </TouchableOpacity>

      <Text style={styles.section}>Connected Accounts ({accounts.length})</Text>
      {accounts.map((acc) => (
        <View key={acc.id} style={styles.card}>
          <Text style={styles.cardTitle}>{acc.provider.toUpperCase()} — {acc.email_address}</Text>
          <Text style={styles.meta}>Status: {acc.status}</Text>
          <TouchableOpacity onPress={async () => { await emailIntegrationService.disconnectAccount(acc.id); load(); }}>
            <Text style={styles.disconnect}>Disconnect</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  subtitle: { fontSize: 14, color: colors.light.textSecondary, lineHeight: 20 },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 15 },
  section: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary, marginTop: 12 },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 4 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: colors.light.textPrimary },
  meta: { fontSize: 13, color: colors.light.textSecondary },
  disconnect: { color: colors.light.error, fontWeight: '600', marginTop: 6 },
});
