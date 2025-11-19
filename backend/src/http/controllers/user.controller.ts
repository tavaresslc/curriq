import { eq } from 'drizzle-orm';
import { db } from '../../db/connection.ts';
import { schema } from '../../db/schema/index.ts';

export async function getUsers() {
  const results = await db
    .select({
      id: schema.users.id,
      name: schema.users.name,
      email: schema.users.email,
      role: schema.users.role,
      createdAt: schema.users.createdAt,
    })
    .from(schema.users)
    .groupBy(schema.users.id)
    .orderBy(schema.users.createdAt);

  return results;
}

export async function createUser(email: string, name: string, role?: string) {
  const [user] = await db
    .insert(schema.users)
    .values({
      name,
      email,
      role,
    })
    .returning();

  return user;
}

export async function findUserByEmail(email: string) {
  return await db.query.users.findFirst({
    where: eq(schema.users.email, email),
  });
}
