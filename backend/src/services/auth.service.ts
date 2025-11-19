import { eq } from 'drizzle-orm';
import type { FastifyReply } from 'fastify';
import { google } from 'googleapis';
import jwt from 'jsonwebtoken';
import { db } from '../db/connection.ts';
import { schema } from '../db/schema/index.ts';
import { env } from '../env.ts';
import { createUser } from '../http/controllers/user.controller.ts';

export async function verifyGoogleToken(accessToken: string) {
  const oauth2Client = new google.auth.OAuth2();

  oauth2Client.setCredentials({ access_token: accessToken });

  const oauth2 = google.oauth2({
    version: 'v2',
    auth: oauth2Client,
  });

  const res = await oauth2.userinfo.get();
  return res.data;
}

export async function findOrCreateUser(profile: {
  email: string;
  name: string;
}) {
  let user = await db.query.users.findFirst({
    where: eq(schema.users.email, profile.email),
  });

  if (!user) {
    user = await createUser(profile.email, profile.name);
  }

  return user;
}

export function generateJwtToken(user: {
  id: string;
  email: string;
  name: string;
  role: string;
}) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    env.JWT_SECRET,
    { expiresIn: '30m' }
  );
}

export function setCookie(reply: FastifyReply, token?: string) {
  const isProduction = env.NODE_ENV === 'production';

  const cookieParts = [
    `token=${token ?? ''}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    isProduction ? 'Secure' : '',
    token ? '' : 'Max-Age=0',
  ].filter(Boolean);

  reply.header('Set-Cookie', cookieParts.join('; '));
}

