import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useRouter } from 'expo-router';
import { validateResumeFile } from '../../src/features/resume/schema';
import { resumeService } from '../../src/features/resume/services';
import { colors } from '../../src/theme/colors';

export default function UploadResumeScreen() {
  const router = useRouter();
  const [stage, setStage] = useState<'idle' | 'uploading' | 'parsing'>('idle');

  const handlePickAndUpload = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      copyToCacheDirectory: true,
    });
    if (res.canceled || !res.assets?.[0]) return;

    const asset = res.assets[0];
    const validationError = validateResumeFile({
      name: asset.name,
      size: asset.size,
      mimeType: asset.mimeType,
    });
    if (validationError) {
      Alert.alert('Invalid File', validationError);
      return;
    }

    try {
      setStage('uploading');
      const record = await resumeService.uploadAndCreateRecord({
        uri: asset.uri,
        name: asset.name,
        size: asset.size ?? 0,
        mimeType: asset.mimeType ?? 'application/pdf',
      });

      setStage('parsing');
      const extracted = await resumeService.triggerParsing(record.id);
      setStage('idle');

      router.replace({
        pathname: '/resume/review',
        params: { data: JSON.stringify(extracted) },
      });
    } catch (e) {
      setStage('idle');
      Alert.alert('Upload / Parsing Failed', (e as Error).message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Your Resume</Text>
      <Text style={styles.subtitle}>
        Supported formats: PDF, DOCX (max 10 MB). Stored in private encrypted storage.
        AI extraction requires your review before updating your profile.
      </Text>

      {stage !== 'idle' ? (
        <View style={styles.progressBox}>
          <ActivityIndicator size="large" color={colors.light.primary} />
          <Text style={styles.stageText}>
            {stage === 'uploading' ? 'Uploading securely...' : 'Extracting & analyzing resume...'}
          </Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.btn} onPress={handlePickAndUpload}>
          <Text style={styles.btnText}>Browse Files</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background, padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  subtitle: { fontSize: 14, lineHeight: 20, color: colors.light.textSecondary },
  btn: { backgroundColor: colors.light.primary, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  progressBox: { alignItems: 'center', gap: 12, padding: 24 },
  stageText: { fontSize: 15, fontWeight: '500', color: colors.light.textPrimary },
});
