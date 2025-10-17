'use server';
/**
 * @fileOverview Um agente de IA especialista em clima para responder a perguntas.
 *
 * - askWeatherExpert - Uma função que recebe uma pergunta e retorna uma resposta.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export async function askWeatherExpert(question: string): Promise<string> {
  return weatherExpertChatFlow(question);
}

const weatherExpertChatFlow = ai.defineFlow(
  {
    name: 'weatherExpertChatFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (prompt) => {
    const llmResponse = await ai.generate({
      prompt: `Você é um especialista em climatologia e meteorologia. Responda à pergunta do usuário de forma clara, didática e concisa.

Pergunta do usuário:
${prompt}
`,
      model: 'googleai/gemini-2.5-flash',
      config: {
        temperature: 0.5,
      },
    });

    return llmResponse.text;
  }
);
