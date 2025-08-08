import { randomUUID } from 'node:crypto';
import { Account } from '../../../domain/accounts/Account.js';
import { err, ok } from '../../../shared/result/Result.js';
import { NotFoundError } from '../../../shared/errors/DomainError.js';
export class CreateAccount {
    accountRepo;
    customerRepo;
    constructor(accountRepo, customerRepo) {
        this.accountRepo = accountRepo;
        this.customerRepo = customerRepo;
    }
    async execute(input) {
        const customer = await this.customerRepo.findById(input.customerId);
        if (!customer)
            return err(new NotFoundError('Customer not found'));
        const id = randomUUID();
        const maybe = Account.create({ id, customerId: input.customerId, initialBalance: input.initialBalance ?? 0 });
        if (!maybe.ok)
            return err(maybe.error);
        await this.accountRepo.save(maybe.value);
        return ok({ id });
    }
}
