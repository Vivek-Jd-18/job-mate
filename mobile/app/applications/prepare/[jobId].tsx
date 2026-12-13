import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { jobsService } from '../../../src/features/jobs/services';
import { JobListing } from '../../../src/features/jobs/types';
import { useAuth } from '../../../src/providers/AuthProvider';
import { applicationAssistantService } from '../../../src/features/application-assistant/services';
import { colors } from '../../../src/theme/colors';

export default function PrepareApplicationScreen() {
  const { jobId } = useLocalSearchParams<{ jobId?: string }>();
  const { profile } = useAuth();
  const [job, setJob] = useState<JobListing | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [whatsappDraft, setWhatsappDraft] = useState('');

  useEffect(() => {
    if (jobId) jobsService.getJobById(jobId).then(setJob).catch(() => {});
  }, [jobId]);

  if (!job) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading workspace...</Text>
      </View>
    );
  }

  const candidateName = profile?.full_name || 'Candidate';

  const handleGenerateCoverLetter = async () => {
    try {
      const res = await applicationAssistantService.generateDraft({
        type: 'cover_letter',
        jobTitle: job.title,
        companyName: job.company_name,
        candidateName,
      });
      setCoverLetter(res.body);
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  const handleGenerateEmail = async () => {
    try {
      const res = await applicationAssistantService.generateDraft({
        type: 'email',
        jobTitle: job.title,
        companyName: job.company_name,
        candidateName,
      });
      setEmailSubject(res.subject ?? '');
      setEmailBody(res.body);
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  const handleGenerateWhatsApp = async () => {
    try {
      const res = await applicationAssistantService.generateDraft({
        type: 'whatsapp',
        jobTitle: job.title,
        companyName: job.company_name,
        candidateName,
      });
      setWhatsappDraft(res.body);
    } catch (e) { Alert.alert('Error', (e as Error).message); }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Prepare Application</Text>
      <Text style={styles.subtitle}>{job.title} at {job.company_name}</Text>
      <Text style={styles.notice}>Drafts require your review. Preparing materials does not submit an application.</Text>

      <View style={styles.card}>
        <Text style={styles.section}>Cover Letter</Text>
        <TouchableOpacity style={styles.genBtn} onPress={handleGenerateCoverLetter}><Text style={styles.genText}>Generate Cover Letter</Text></TouchableOpacity>
        <TextInput style={styles.area} multiline value={coverLetter} onChangeText={setCoverLetter} placeholder="Cover letter draft..." />
        <View style={styles.row}>
          <TouchableOpacity onPress={async () => { await applicationAssistantService.saveCoverLetter(job.id, coverLetter, true); Alert.alert('Approved', 'Cover letter saved & approved.'); }}>
            <Text style={styles.link}>Approve & Save</Text>
          </TouchableOpacity>
          {coverLetter ? (
            <TouchableOpacity onPress={() => applicationAssistantService.exportCoverLetterPdf(`${job.title} Cover Letter`, coverLetter)}>
              <Text style={styles.link}>Export PDF</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>Application Email Draft</Text>
        <TouchableOpacity style={styles.genBtn} onPress={handleGenerateEmail}><Text style={styles.genText}>Generate Email</Text></TouchableOpacity>
        <TextInput style={styles.input} value={emailSubject} onChangeText={setEmailSubject} placeholder="Subject" />
        <TextInput style={styles.area} multiline value={emailBody} onChangeText={setEmailBody} placeholder="Email body..." />
        <TouchableOpacity onPress={async () => { await applicationAssistantService.saveMessage(job.id, 'email', emailSubject, emailBody, true); Alert.alert('Approved', 'Email draft saved & approved.'); }}>
          <Text style={styles.link}>Approve & Save Draft</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.section}>WhatsApp / Recruiter Message</Text>
        <TouchableOpacity style={styles.genBtn} onPress={handleGenerateWhatsApp}><Text style={styles.genText}>Generate Message</Text></TouchableOpacity>
        <TextInput style={styles.area} multiline value={whatsappDraft} onChangeText={setWhatsappDraft} placeholder="Short recruiter message..." />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light.background },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  title: { fontSize: 22, fontWeight: '700', color: colors.light.textPrimary },
  subtitle: { fontSize: 15, fontWeight: '600', color: colors.light.textSecondary },
  notice: { fontSize: 12, color: colors.light.warning },
  card: { backgroundColor: colors.light.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: colors.light.border, gap: 10 },
  section: { fontSize: 16, fontWeight: '600', color: colors.light.textPrimary },
  genBtn: { backgroundColor: colors.light.secondary, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  genText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  input: { height: 44, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, paddingHorizontal: 12 },
  area: { height: 100, borderWidth: 1, borderColor: colors.light.border, borderRadius: 8, padding: 10, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 16 },
  link: { color: colors.light.primary, fontWeight: '600', fontSize: 14 },
});
