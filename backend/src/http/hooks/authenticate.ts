import type { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';
import { env } from '../../env.ts';
import { setCookie } from '../../services/auth.service.ts';

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  const cookieHeader = request.headers.cookie;

  const token = cookieHeader
    ?.split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('token='))
    ?.split('=')[1];

  if (!token) {
    setCookie(reply);
    await reply.status(401).send({ message: 'Unauthorized' });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as FastifyRequest['user'];
    request.user = decoded;
  } catch {
    setCookie(reply);
    await reply.status(401).send({ message: 'Invalid token' });
  }
}

export async function authorizeAdmin(request: FastifyRequest, reply: FastifyReply) {
  if (!request.user || request.user.role !== 'admin') {
    setCookie(reply);
    await reply.status(403).send({ message: 'Forbidden' });
  }
}
