import { fastifyCors } from '@fastify/cors';
import { fastify } from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { env } from './env.ts';
import {
  createUser,
  findUserByEmail,
} from './http/controllers/user.controller.ts';
import {
  checkSessionRoute,
  loginRoute,
  logoutRoute,
} from './http/routes/auth.route.ts';
import { resetChunks } from './http/controllers/chunk.controller.ts';
import { createQuestionRoute, getUserQuestionsRoute } from './http/routes/question.route.ts';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.register(fastifyCors, {
  origin: env.CORS,
  credentials: true,
});

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.get('/health', () => {
  return 'OK';
});

app.register(loginRoute);
app.register(logoutRoute);
app.register(checkSessionRoute);

app.register(getUserQuestionsRoute);
app.register(createQuestionRoute);

async function seedAdmin() {
  const existingAdmin = await findUserByEmail(env.ADMIN_EMAIL);

  if (!existingAdmin) {
    await createUser(env.ADMIN_EMAIL, env.ADMIN_NAME, 'admin');
  }
}

async function start() {
  await seedAdmin();

  await resetChunks();

  app.listen({ port: env.PORT });
}

start();
