import { NotFoundError } from '../../../shared/errors/DomainError.js';
import { err, ok } from '../../../shared/result/Result.js';
export class DeleteCustomer {
    customerRepo;
    constructor(customerRepo) {
        this.customerRepo = customerRepo;
    }
    async execute(id) {
        const existing = await this.customerRepo.findById(id);
        if (!existing)
            return err(new NotFoundError('Customer not found'));
        await this.customerRepo.delete(id);
        return ok(void 0);
    }
}
