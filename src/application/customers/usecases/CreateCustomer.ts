import { randomUUID } from 'node:crypto';
import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';
import { Customer } from '../../../domain/customers/Customer.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';
import type { DomainError } from '../../../shared/errors/DomainError.js';
import { ValidationError } from '../../../shared/errors/DomainError.js';

export interface CreateCustomerInput {
  name: string;
  email: string;
}

export class CreateCustomer {
  constructor(private readonly customerRepo: CustomerRepository) {}

  async execute(input: CreateCustomerInput): Promise<Result<{ id: string }, DomainError>> {
    const existing = await this.customerRepo.findByEmail(input.email.toLowerCase());
    if (existing) return err(new ValidationError('Email already in use'));

    const id = randomUUID();
    const maybe = Customer.create({ id, name: input.name, email: input.email });
    if (!maybe.ok) return err(maybe.error);

    await this.customerRepo.save(maybe.value);
    return ok({ id });
  }
}