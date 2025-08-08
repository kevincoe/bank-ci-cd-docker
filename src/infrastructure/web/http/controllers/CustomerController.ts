import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import type { CreateCustomer } from '../../../../application/customers/usecases/CreateCustomer.js';
import type { GetCustomer } from '../../../../application/customers/usecases/GetCustomer.js';
import type { ListCustomers } from '../../../../application/customers/usecases/ListCustomers.js';
import type { UpdateCustomer } from '../../../../application/customers/usecases/UpdateCustomer.js';
import type { DeleteCustomer } from '../../../../application/customers/usecases/DeleteCustomer.js';
import { unwrap } from '../../../../shared/result/Result.js';

const createSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
}).refine(d => Object.keys(d).length > 0, { message: 'At least one field is required' });

type CreateBody = z.infer<typeof createSchema>;
interface IdParam { id: string }
type UpdateBody = z.infer<typeof updateSchema>;

export class CustomerController {
  constructor(
    private readonly createCustomer: CreateCustomer,
    private readonly getCustomer: GetCustomer,
    private readonly listCustomers: ListCustomers,
    private readonly updateCustomer: UpdateCustomer,
    private readonly deleteCustomer: DeleteCustomer
  ) {}

  create = async (req: FastifyRequest<{ Body: CreateBody }>, reply: FastifyReply) => {
    const parsed = createSchema.parse(req.body);
    const result = await this.createCustomer.execute(parsed);
    const data = unwrap(result);
    return reply.code(201).send(data);
  };

  get = async (req: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) => {
    const { id } = req.params;
    const result = await this.getCustomer.execute(String(id));
    const data = unwrap(result);
    return reply.code(200).send(data);
  };

  list = async (_req: FastifyRequest, reply: FastifyReply) => {
    const data = await this.listCustomers.execute();
    return reply.code(200).send(data);
  };

  update = async (req: FastifyRequest<{ Params: IdParam; Body: UpdateBody }>, reply: FastifyReply) => {
    const { id } = req.params;
    const parsed = updateSchema.parse(req.body);
    const result = await this.updateCustomer.execute({ id: String(id), ...parsed });
    unwrap(result);
    return reply.code(204).send();
  };

  delete = async (req: FastifyRequest<{ Params: IdParam }>, reply: FastifyReply) => {
    const { id } = req.params;
    const result = await this.deleteCustomer.execute(String(id));
    unwrap(result);
    return reply.code(204).send();
  };
}