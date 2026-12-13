import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/providers/AuthProvider';
import { updateMyProfile } from '../../src/services/supabase';
import { isValidPhone, isValidUrl } from '../../src/features/profile/validation';
import { colors } from '../../src/theme/colors';

export default function PersonalInfoScreen() {
  const { profile, refreshProfile } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [phone, setPhone] = useState(profile?.phone_number ?? '');
  const [city, setCity] = useState(profile?.location_city ?? '');
  const [stateName, setStateName] = useState(profile?.location_state ?? '');
  const [country, setCountry] = useState(profile?.location_country ?? 'India');
  const [headline, setHeadline] = useState(profile?.professional_headline ?? '');
  const [summary, setSummary] = useState((profile as { summary?: string | null } | null)?.summary ?? '');
  const [portfolioUrl, setPortfolioUrl] = useState((profile as { portfolio_url?: string | null } | null)?.portfolio_url ?? '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!fullName.trim()) return Alert.alert('Validation', 'Full name is required.');
    if (!isValidPhone(phone)) return Alert.alert('Validation', 'Enter a valid phone number.');
    if (!isValidUrl(portfolioUrl)) return Alert.alert('Validation', 'Enter a valid portfolio URL (http/https).');

    setSaving(true);
    const { error } = await updateMyProfile({
      full_name: fullName.trim(),
      phone_number: phone.trim() || null,
      location_city: city.trim() || null,
      location_state: stateName.trim() || null,
      location_country: country.trim() || 'India',
      professional_headline: headline.trim() || null,
      ...( { summary: summary.trim() || null, portfolio_url: portfolioUrl.trim() || null } as Record<string, unknown> ),
    });
    setSaving(false);

    if (error) return Alert.alert('Error', error.message);
    await refreshProfile();
    Alert.alert('Saved', 'Personal information updated.', [{ text: 'OK', onPress: () => router.back() }]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>Full Name *</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Full Name" />
      <Text style={styles.label}>Professional Headline</Text>
      <TextInput style={styles.input} value={headline} onChangeText={setHeadline} placeholder="e.g. React Native Developer" />
      <Text style={styles.label}>Phone Number</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="+91 9876543210" keyboardType="phone-pad" />
      <Text style={styles.label}>City / State / Country</Text>
      <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="City" />
      <TextInput style={styles.input} value={stateName} onChangeText={setStateName} placeholder="State" />
      <TextInput style={styles.input} value={country} onChangeText={setCountry} placeholder="Country" />
      <Text style={styles.label}>Portfolio URL</Text>
      <TextInput style={styles.input} value={portfolioUrl} onChangeText={setPortfolioUrl} placeholder="https://..." autoCapitalize="none" />
      <Text style={styles.label}>Professional Summary</Text>
      <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top', paddingTop: 12 }]} multiline value={summary} onChangeText={setSummary} placeholder="Brief summary of your background" />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
        <Text style={styles.saveText}>{saving ? 'Saving...' : 'Save Changes'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 10, paddingBottom: 32 },
  label: { fontSize: 13, fontWeight: '600', color: colors.light.textSecondary, marginTop: 4 },
  input: { height: 48, backgroundColor: colors.light.surface, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12, fontSize: 15 },
  saveBtn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
