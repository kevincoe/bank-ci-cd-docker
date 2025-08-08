import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';

export class DeleteCustomer {
  constructor(private readonly customerRepo: CustomerRepository) {}

  async execute(id: string): Promise<Result<void, DomainError>> {
    const existing = await this.customerRepo.findById(id);
    if (!existing) return err(new NotFoundError('Customer not found'));
    await this.customerRepo.delete(id);
    return ok(void 0);
  }
}