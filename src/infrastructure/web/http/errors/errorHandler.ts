import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { DomainError, NotFoundError, ValidationError } from '../../../../shared/errors/DomainError.js';
import { ZodError } from 'zod';

export function errorHandler(error: FastifyError, _req: FastifyRequest, reply: FastifyReply) {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: 'Bad Request',
      message: 'Validation failed',
      details: error.errors
    });
  }

  if (error instanceof ValidationError) {
    return reply.status(400).send({ error: error.name, message: error.message });
  }

  if (error instanceof NotFoundError) {
    return reply.status(404).send({ error: error.name, message: error.message });
  }

  if (error instanceof DomainError) {
    return reply.status(422).send({ error: error.name, message: error.message });
  }

  const statusCode = (error as unknown as { statusCode?: number }).statusCode ?? 500;
  const message = statusCode >= 500 ? 'Internal Server Error' : error.message;
  return reply.status(statusCode).send({ error: 'Error', message });
}