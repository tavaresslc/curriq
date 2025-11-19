import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import z from 'zod';
import { authenticate } from '../hooks/authenticate.ts';
import { findUserByEmail } from '../controllers/user.controller.ts';
import { createQuestion, getUserQuestions } from '../controllers/question.controller.ts';
import { generateAnswer, generateEmbeddings } from '../../services/gemini.service.ts';
import { findSimilarChunks } from '../controllers/chunk.controller.ts';

export const getUserQuestionsRoute: FastifyPluginCallbackZod = (app) => {
  app.get(
    '/user/questions',
    {
      preHandler: [authenticate],
    },
    async (request, reply) => {
      const userEmail = request.user?.email;

      if (!userEmail) {
        return reply.status(500).send({ message: 'Internal Server Error' });
      }

      const user = await findUserByEmail(userEmail);

      if (!user) {
        return reply.status(500).send({ message: 'Internal Server Error' });
      }

      const result = await getUserQuestions(user.id);

      reply.status(200).send(result);
    }
  );
};

export const createQuestionRoute: FastifyPluginCallbackZod = (app) => {
  app.post(
    '/questions',
    {
      preHandler: [authenticate],
      schema: {
        body: z.object({
          question: z.string().min(1),
        }),
      },
    },
    async (request, reply) => {
      const userEmail = request.user?.email;

      if (!userEmail) {
        return reply.status(500).send({ message: 'Internal Server Error' });
      }

      const user = await findUserByEmail(userEmail);

      if (!user) {
        return reply.status(500).send({ message: 'Internal Server Error' });
      }

      const { question } = request.body;
      const embeddings = await generateEmbeddings(question);

      if (!embeddings) {
        return reply.status(500).send({ message: 'Internal Server Error' });
      }

      const chunks = await findSimilarChunks(embeddings);

      let answer: string | null = null;

      const context = chunks.map((chunk) => chunk.content);
      answer = await generateAnswer(question, context);

      const newQuestion = await createQuestion(user.id, question, answer);
      const insertedQuestion = newQuestion[0];

      if (!insertedQuestion) {
        return reply.status(500).send({ message: 'Failed to create question' });
      }

      reply.status(201).send({ questionId: insertedQuestion.id, answer });
    }
  );
};