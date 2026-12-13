import { supabase } from '../../services/supabase';

export const assistantService = {
  async generateQuestion(interviewType: string) {
    const { data, error } = await supabase.functions.invoke('ai-career-interview', {
      body: { action: 'generate_question', interviewType },
    });
    if (error) throw new Error(error.message);
    return data as { is_development_mock: boolean; question: string };
  },

  async evaluateAnswer(question: string, answer: string) {
    const { data, error } = await supabase.functions.invoke('ai-career-interview', {
      body: { action: 'evaluate_answer', question, answer },
    });
    if (error) throw new Error(error.message);
    return data as { is_development_mock: boolean; feedback: { strengths: string; improvements: string } };
  },

  async sendCareerMessage(message: string) {
    const { data, error } = await supabase.functions.invoke('ai-career-interview', {
      body: { action: 'career_chat', message },
    });
    if (error) throw new Error(error.message);
    return data as { is_development_mock: boolean; reply: string };
  },
};
