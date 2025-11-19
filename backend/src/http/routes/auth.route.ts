import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { z } from 'zod/v4';
import {
  findOrCreateUser,
  generateJwtToken,
  setCookie,
  verifyGoogleToken,
} from '../../services/auth.service.ts';
import { authenticate } from '../hooks/authenticate.ts';

export const loginRoute: FastifyPluginCallbackZod = (app) => {
  app.post(
    '/auth/login/google',
    {
      schema: {
        body: z.object({
          accessToken: z.string().nonempty(),
        }),
      },
    },
    async (request, reply) => {
      const { accessToken } = request.body;

      const profile = await verifyGoogleToken(accessToken);

      if (!(profile.email && profile.name)) {
        return reply.status(400).send({ message: 'Invalid Google profile' });
      }

      const user = await findOrCreateUser({
        email: profile.email,
        name: profile.name,
      });

      if (!user) {
        return reply.status(500).send({ message: 'User creation failed' });
      }

      const token = generateJwtToken(user);

      setCookie(reply, token);

      reply.status(204).send();
    }
  );
};

export const logoutRoute: FastifyPluginCallbackZod = (app) => {
  app.post('/auth/logout', (_request, reply) => {
    setCookie(reply);

    reply.status(204).send();
  });
};

export const checkSessionRoute: FastifyPluginCallbackZod = (app) => {
  app.get(
    '/auth/session/check',
    {
      preHandler: [authenticate],
    },
    (request, reply) => {
      const isAdmin = request.user?.role === 'admin';
      const name = request.user?.name;
      reply.status(200).send({ name, isAdmin });
    }
  );
};
