import { GoogleGenAI } from '@google/genai';
import { env } from '../env.ts';

const gemini = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

const model = 'gemini-2.5-flash';

export async function generateEmbeddings(text: string) {
  const response = await gemini.models.embedContent({
    model: 'text-embedding-004',
    contents: [{ text }],
    config: {
      taskType: 'RETRIEVAL_DOCUMENT',
    },
  });

  if (!response.embeddings?.[0].values) {
    return null;
  }

  return response.embeddings[0].values;
}

export async function generateAnswer(
  question: string,
  transcriptions: string[]
) {
  const context = transcriptions.join('\n\n');

  console.log('Generated context for answer:', context);

  const prompt = `
    [INSTRUÇÕES AO MODELO]
    Você é um assistente emissor de informação responsável por responder perguntas com base no curriculo de Lucas (DESENVOLVEDOR). Use apenas as informações fornecidas abaixo como contexto.

    [CONTEXTUALIZAÇÃO]
    "${context}"

    [PERGUNTA DO USUÁRIO]
    "${question}"

    [REGRAS DE RESPOSTA]
    - Responda em português do Brasil, com clareza e precisão;
    - Use somente informações contidas no contexto fornecido;
    - Se a resposta não estiver no contexto ou se não houver contexto, diga: "Não tenho conhecimento suficiente para responder essa pergunta.";
    - Evite frases genéricas ou suposições;
    - Mantenha um tom profissional;
    - Cite trechos relevantes do contexto fornecido se necessário (sem aspas);
    - Dê preferência a respostas detalhadas quando apropriado.
  `.trim();

  const response = await gemini.models.generateContent({
    model,
    contents: [
      {
        text: prompt,
      },
    ],
  });

  if (!response.text) {
    return null;
  }

  return response.text;
}
