import { z } from 'zod';
import { unwrap } from '../../../../shared/result/Result.js';
const createSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
});
const updateSchema = z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
}).refine(d => Object.keys(d).length > 0, { message: 'At least one field is required' });
export class CustomerController {
    createCustomer;
    getCustomer;
    listCustomers;
    updateCustomer;
    deleteCustomer;
    constructor(createCustomer, getCustomer, listCustomers, updateCustomer, deleteCustomer) {
        this.createCustomer = createCustomer;
        this.getCustomer = getCustomer;
        this.listCustomers = listCustomers;
        this.updateCustomer = updateCustomer;
        this.deleteCustomer = deleteCustomer;
    }
    create = async (req, reply) => {
        const parsed = createSchema.parse(req.body);
        const result = await this.createCustomer.execute(parsed);
        const data = unwrap(result);
        return reply.code(201).send(data);
    };
    get = async (req, reply) => {
        const { id } = req.params;
        const result = await this.getCustomer.execute(String(id));
        const data = unwrap(result);
        return reply.code(200).send(data);
    };
    list = async (_req, reply) => {
        const data = await this.listCustomers.execute();
        return reply.code(200).send(data);
    };
    update = async (req, reply) => {
        const { id } = req.params;
        const parsed = updateSchema.parse(req.body);
        const result = await this.updateCustomer.execute({ id: String(id), ...parsed });
        unwrap(result);
        return reply.code(204).send();
    };
    delete = async (req, reply) => {
        const { id } = req.params;
        const result = await this.deleteCustomer.execute(String(id));
        unwrap(result);
        return reply.code(204).send();
    };
}
