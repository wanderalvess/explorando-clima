'use server';
/**
 * @fileOverview Um fluxo para receber feedback dos usuários.
 *
 * - submitFeedback - Uma função que recebe uma string de feedback.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export async function submitFeedback(feedback: string): Promise<{ success: boolean; message: string }> {
  return feedbackFlow(feedback);
}

const feedbackFlow = ai.defineFlow(
  {
    name: 'feedbackFlow',
    inputSchema: z.string(),
    outputSchema: z.object({
        success: z.boolean(),
        message: z.string(),
    }),
  },
  async (feedback) => {
    // No momento, este fluxo apenas registra o feedback no console.
    // Em uma aplicação real, você poderia salvar isso em um banco de dados (ex: Firestore),
    // enviar um e-mail, ou integrar com uma ferramenta de suporte.
    console.log('--- NOVO FEEDBACK RECEBIDO ---');
    console.log(feedback);
    console.log('-----------------------------');
    
    // Simula uma operação bem-sucedida.
    return {
        success: true,
        message: 'Feedback recebido com sucesso!',
    };
  }
);
