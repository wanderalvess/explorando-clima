'use server';
/**
 * @fileOverview Um agente de IA para identificar tipos de nuvens a partir de imagens.
 *
 * - identifyCloud - Uma função que recebe uma imagem e retorna a identificação da nuvem.
 * - IdentifyCloudInput - O tipo de entrada para a função identifyCloud.
 * - IdentifyCloudOutput - O tipo de retorno para a função identifyCloud.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const IdentifyCloudInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "Uma foto do céu, como um data URI que deve incluir um tipo MIME e usar codificação Base64. Formato esperado: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyCloudInput = z.infer<typeof IdentifyCloudInputSchema>;

const IdentifyCloudOutputSchema = z.object({
  cloudType: z.string().describe('O nome do tipo de nuvem mais provável identificado na imagem (ex: Cumulus, Stratus, Cirrus).'),
  description: z.string().describe('Uma breve descrição das características da nuvem identificada e o que ela geralmente indica sobre as condições do tempo.'),
  confidence: z.enum(['Alta', 'Média', 'Baixa']).describe('O nível de confiança da IA na identificação da nuvem.'),
});
export type IdentifyCloudOutput = z.infer<typeof IdentifyCloudOutputSchema>;

export async function identifyCloud(
  input: IdentifyCloudInput
): Promise<IdentifyCloudOutput> {
  return identifyCloudFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyCloudPrompt',
  input: { schema: IdentifyCloudInputSchema },
  output: { schema: IdentifyCloudOutputSchema },
  prompt: `Você é um meteorologista especialista em nefologia (o estudo das nuvens). Sua tarefa é analisar a imagem fornecida e identificar o principal tipo de nuvem visível.

  Análise da Imagem:
  - Examine a forma, altitude, cor e textura das nuvens na imagem.
  - Determine o tipo de nuvem mais proeminente (ex: Cumulus humilis, Cirrostratus, Altocumulus, Cumulonimbus, etc.).
  - Forneça uma descrição concisa e informativa sobre a nuvem identificada. Explique suas principais características e o que ela geralmente indica sobre o tempo (bom tempo, aproximação de frente fria, instabilidade, etc.).
  - Avalie seu nível de confiança na identificação (Alta, Média ou Baixa). Se a imagem estiver pouco clara, for de baixa qualidade ou tiver múltiplos tipos de nuvens complexos, a confiança pode ser Média ou Baixa.

  Foto: {{media url=photoDataUri}}`,
});

const identifyCloudFlow = ai.defineFlow(
  {
    name: 'identifyCloudFlow',
    inputSchema: IdentifyCloudInputSchema,
    outputSchema: IdentifyCloudOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
