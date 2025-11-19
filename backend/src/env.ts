import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  CORS: z.url().default('http://localhost:5173'),
  ADMIN_EMAIL: z.email(),
  ADMIN_NAME: z.string().min(2),
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  DATABASE_URL: z.url().startsWith('postgresql://'),
  GEMINI_API_KEY: z.string(),
  JWT_SECRET: z.string().min(1),
  SIMILARITY_THRESHOLD: z.coerce.number().min(0).max(1),
});

export const env = envSchema.parse(process.env);
