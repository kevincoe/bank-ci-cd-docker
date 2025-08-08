import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';

export interface UpdateCustomerInput {
  id: string;
  name?: string;
  email?: string;
}

export class UpdateCustomer {
  constructor(private readonly customerRepo: CustomerRepository) {}

  async execute(input: UpdateCustomerInput): Promise<Result<void, DomainError>> {
    const customer = await this.customerRepo.findById(input.id);
    if (!customer) return err(new NotFoundError('Customer not found'));

    if (typeof input.name === 'string') {
      const r = customer.updateName(input.name);
      if (!r.ok) return err(r.error);
    }
    if (typeof input.email === 'string') {
      const r2 = customer.updateEmail(input.email);
      if (!r2.ok) return err(r2.error);
    }

    await this.customerRepo.update(customer);
    return ok(void 0);
  }
}