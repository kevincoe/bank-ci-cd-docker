import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { CreateAccount } from '../../../../application/accounts/usecases/CreateAccount.js';
import { GetAccount } from '../../../../application/accounts/usecases/GetAccount.js';
import { ListAccounts } from '../../../../application/accounts/usecases/ListAccounts.js';
import { UpdateAccount } from '../../../../application/accounts/usecases/UpdateAccount.js';
import { DeleteAccount } from '../../../../application/accounts/usecases/DeleteAccount.js';
import { unwrap } from '../../../../shared/result/Result.js';

const createSchema = z.object({
  customerId: z.string().uuid().or(z.string().min(1)),
  initialBalance: z.number().nonnegative().optional(),
});

const updateSchema = z.object({
  balance: z.number().nonnegative().optional(),
  status: z.enum(['active', 'closed']).optional(),
}).refine(d => Object.keys(d).length > 0, { message: 'At least one field is required' });

export class AccountController {
  constructor(
    private readonly createAccount: CreateAccount,
    private readonly getAccount: GetAccount,
    private readonly listAccounts: ListAccounts,
    private readonly updateAccount: UpdateAccount,
    private readonly deleteAccount: DeleteAccount
  ) {}

  create = async (req: FastifyRequest, reply: FastifyReply) => {
    const parsed = createSchema.parse((req as any).body);
    const result = await this.createAccount.execute(parsed);
    const data = unwrap(result);
    return reply.code(201).send(data);
  };

  get = async (req: FastifyRequest, reply: FastifyReply) => {
    const { id } = (req.params as any);
    const result = await this.getAccount.execute(String(id));
    const data = unwrap(result);
    return reply.code(200).send(data);
  };

  list = async (_req: FastifyRequest, reply: FastifyReply) => {
    const data = await this.listAccounts.execute();
    return reply.code(200).send(data);
  };

  update = async (req: FastifyRequest, reply: FastifyReply) => {
    const { id } = (req.params as any);
    const parsed = updateSchema.parse((req as any).body);
    const result = await this.updateAccount.execute({ id: String(id), ...parsed });
    unwrap(result);
    return reply.code(204).send();
  };

  delete = async (req: FastifyRequest, reply: FastifyReply) => {
    const { id } = (req.params as any);
    const result = await this.deleteAccount.execute(String(id));
    unwrap(result);
    return reply.code(204).send();
  };
}