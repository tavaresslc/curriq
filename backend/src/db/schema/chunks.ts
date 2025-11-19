import { pgTable, text, timestamp, uuid, vector } from 'drizzle-orm/pg-core';

export const chunks = pgTable('chunks', {
  id: uuid().primaryKey().defaultRandom(),
  content: text().notNull(),
  embeddings: vector({ dimensions: 768 }).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});