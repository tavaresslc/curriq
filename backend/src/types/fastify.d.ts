import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      email: string;
      name: string;
      role: string;
      iat: number;
      exp: number;
    };
  }
}
