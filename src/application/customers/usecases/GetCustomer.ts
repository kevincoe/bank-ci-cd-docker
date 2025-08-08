import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import { NotFoundError, type DomainError } from '../../../shared/errors/DomainError.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';
import { CustomerMapper } from '../mappers/CustomerMapper.js';
import type { CustomerDTO } from '../dto/CustomerDTO.js';

export class GetCustomer {
  constructor(private readonly customerRepo: CustomerRepository) {}

  async execute(id: string): Promise<Result<CustomerDTO, DomainError>> {
    const entity = await this.customerRepo.findById(id);
    if (!entity) return err(new NotFoundError('Customer not found'));
    return ok(CustomerMapper.toDTO(entity));
  }
}