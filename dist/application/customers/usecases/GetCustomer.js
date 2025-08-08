import { NotFoundError } from '../../../shared/errors/DomainError.js';
import { err, ok } from '../../../shared/result/Result.js';
import { CustomerMapper } from '../mappers/CustomerMapper.js';
export class GetCustomer {
    customerRepo;
    constructor(customerRepo) {
        this.customerRepo = customerRepo;
    }
    async execute(id) {
        const entity = await this.customerRepo.findById(id);
        if (!entity)
            return err(new NotFoundError('Customer not found'));
        return ok(CustomerMapper.toDTO(entity));
    }
}
