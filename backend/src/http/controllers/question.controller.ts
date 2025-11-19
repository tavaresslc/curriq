import { desc, eq } from 'drizzle-orm';
import { db } from '../../db/connection.ts';
import { schema } from '../../db/schema/index.ts';

export async function getUserQuestions(userId: string) {
  const results = await db
    .select({
      id: schema.questions.id,
      question: schema.questions.question,
      answer: schema.questions.answer,
      createdAt: schema.questions.createdAt,
    })
    .from(schema.questions)
    .where(eq(schema.questions.userId, userId))
    .orderBy(desc(schema.questions.createdAt));

  return results;
}

export async function createQuestion(userId: string, question: string, answer: string | null) {
  const result = await db
    .insert(schema.questions)
    .values({
      userId,
      question,
      answer,
    })
    .returning();

  return result;
};