import { z } from 'zod';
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
    createAccount;
    getAccount;
    listAccounts;
    updateAccount;
    deleteAccount;
    constructor(createAccount, getAccount, listAccounts, updateAccount, deleteAccount) {
        this.createAccount = createAccount;
        this.getAccount = getAccount;
        this.listAccounts = listAccounts;
        this.updateAccount = updateAccount;
        this.deleteAccount = deleteAccount;
    }
    create = async (req, reply) => {
        const parsed = createSchema.parse(req.body);
        const result = await this.createAccount.execute(parsed);
        const data = unwrap(result);
        return reply.code(201).send(data);
    };
    get = async (req, reply) => {
        const { id } = req.params;
        const result = await this.getAccount.execute(String(id));
        const data = unwrap(result);
        return reply.code(200).send(data);
    };
    list = async (_req, reply) => {
        const data = await this.listAccounts.execute();
        return reply.code(200).send(data);
    };
    update = async (req, reply) => {
        const { id } = req.params;
        const parsed = updateSchema.parse(req.body);
        const result = await this.updateAccount.execute({ id: String(id), ...parsed });
        unwrap(result);
        return reply.code(204).send();
    };
    delete = async (req, reply) => {
        const { id } = req.params;
        const result = await this.deleteAccount.execute(String(id));
        unwrap(result);
        return reply.code(204).send();
    };
}
