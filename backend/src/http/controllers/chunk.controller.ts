import { sql } from "drizzle-orm";
import { db } from "../../db/connection.ts";
import { schema } from "../../db/schema/index.ts";
import { env } from '../../env.ts';
import { readFile } from "fs/promises";
import { generateEmbeddings } from "../../services/gemini.service.ts";


export async function findSimilarChunks(embeddings: number[]) {
    const embeddingsAsString = `[${embeddings.join(",")}]`;

    const results = await db
        .select({
          id: schema.chunks.id,
          content: schema.chunks.content,
          similarity: sql<number>`1 - (${schema.chunks.embeddings} <=> ${embeddingsAsString}::vector)`,
        })
        .from(schema.chunks)
        .where(sql`1 - (${schema.chunks.embeddings} <=> ${embeddingsAsString}::vector) > ${env.SIMILARITY_THRESHOLD}`)
        .orderBy(sql`${schema.chunks.embeddings} <=> ${embeddingsAsString}::vector`);

    return results;
}

export async function createChunk(content: string, embeddings: number[]) {
    const [chunk] = await db
        .insert(schema.chunks)
        .values({ content, embeddings })
        .returning();

    return chunk;
}

export async function resetChunks() {
    await db.delete(schema.chunks).where(sql`TRUE`);

    const content = await readFile('./docs/content.txt', 'utf-8');

    const chunks = content
        .split('---')
        .map((chunk) => chunk.trim())
        .filter((chunk) => chunk.length > 0);

    for (const chunk of chunks) {
        const embeddings = await generateEmbeddings(chunk);

        if (!embeddings) {
            throw new Error('Failed to generate embeddings for chunk');
        }

        await createChunk(chunk, embeddings);
    }
}