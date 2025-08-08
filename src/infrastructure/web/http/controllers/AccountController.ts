import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import type { CreateAccount } from '../../../../application/accounts/usecases/CreateAccount.js';
import type { GetAccount } from '../../../../application/accounts/usecases/GetAccount.js';
import type { ListAccounts } from '../../../../application/accounts/usecases/ListAccounts.js';
import type { UpdateAccount } from '../../../../application/accounts/usecases/UpdateAccount.js';
import type { DeleteAccount } from '../../../../application/accounts/usecases/DeleteAccount.js';
import { unwrap } from '../../../../shared/result/Result.js';

const createSchema = z.object({
  customerId: z.string().uuid().or(z.string().min(1)),
  initialBalance: z.number().nonnegative().optional(),
});

const updateSchema = z.object({
  balance: z.number().nonnegative().optional(),
  status: z.enum(['active', 'closed']).optional(),
}).refine(d => Object.keys(d).length > 0, { message: 'At least one field is required' });

type CreateBody = z.infer<typeof createSchema>;
interface IdParam { id: string }
type UpdateBody = z.infer<typeof updateSchema>;

export class AccountController {
  constructor(
    private readonly createAccount: CreateAccount,
    private readonly getAccount: GetAccount,
    private readonly listAccounts: ListAccounts,
    private readonly updateAccount: UpdateAccount,
    private readonly deleteAccount: DeleteAccount
  ) {}

  create = async (req: FastifyRequest<{ Body: CreateBody }>, reply: FastifyReply) => {
    const parsed = createSchema.parse(req.body);
    const result = await this.createAccount.execute(parsed);
    const data = unwrap(result);
    return reply.code(201).send(data);
  };

  get = async (req: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) => {
    const { id } = req.params;
    const result = await this.getAccount.execute(String(id));
    const data = unwrap(result);
    return reply.code(200).send(data);
  };

  list = async (_req: FastifyRequest, reply: FastifyReply) => {
    const data = await this.listAccounts.execute();
    return reply.code(200).send(data);
  };

  update = async (req: FastifyRequest<{ Params: IdParam; Body: UpdateBody }>, reply: FastifyReply) => {
    const { id } = req.params;
    const parsed = updateSchema.parse(req.body);
    const result = await this.updateAccount.execute({ id: String(id), ...parsed });
    unwrap(result);
    return reply.code(204).send();
  };

  delete = async (req: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) => {
    const { id } = req.params;
    const result = await this.deleteAccount.execute(String(id));
    unwrap(result);
    return reply.code(204).send();
  };
}