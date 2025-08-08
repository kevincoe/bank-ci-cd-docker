import { randomUUID } from 'node:crypto';
import { Customer } from '../../../domain/customers/Customer.js';
import { err, ok } from '../../../shared/result/Result.js';
import { ValidationError } from '../../../shared/errors/DomainError.js';
export class CreateCustomer {
    customerRepo;
    constructor(customerRepo) {
        this.customerRepo = customerRepo;
    }
    async execute(input) {
        const existing = await this.customerRepo.findByEmail(input.email.toLowerCase());
        if (existing)
            return err(new ValidationError('Email already in use'));
        const id = randomUUID();
        const maybe = Customer.create({ id, name: input.name, email: input.email });
        if (!maybe.ok)
            return err(maybe.error);
        await this.customerRepo.save(maybe.value);
        return ok({ id });
    }
}
