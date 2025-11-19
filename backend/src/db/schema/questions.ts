import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { users } from './users.ts';

export const questions = pgTable('questions', {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid()
    .references(() => users.id)
    .notNull(),
  question: text().notNull(),
  answer: text(),
  createdAt: timestamp().defaultNow().notNull(),
});