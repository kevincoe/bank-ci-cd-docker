import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import { CustomerMapper } from '../mappers/CustomerMapper.js';
import type { CustomerDTO } from '../dto/CustomerDTO.js';

export class ListCustomers {
  constructor(private readonly customerRepo: CustomerRepository) {}

  async execute(): Promise<CustomerDTO[]> {
    const all = await this.customerRepo.findAll();
    return all.map(CustomerMapper.toDTO);
  }
}