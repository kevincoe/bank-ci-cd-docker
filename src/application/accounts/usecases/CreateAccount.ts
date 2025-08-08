import { randomUUID } from 'node:crypto';
import type { AccountRepository } from '../../../domain/accounts/AccountRepository.js';
import { Account } from '../../../domain/accounts/Account.js';
import type { Result } from '../../../shared/result/Result.js';
import { err, ok } from '../../../shared/result/Result.js';
import type { DomainError } from '../../../shared/errors/DomainError.js';
import { NotFoundError } from '../../../shared/errors/DomainError.js';
import type { CustomerRepository } from '../../../domain/customers/CustomerRepository.js';

export interface CreateAccountInput {
  customerId: string;
  initialBalance?: number;
}

export class CreateAccount {
  constructor(
    private readonly accountRepo: AccountRepository,
    private readonly customerRepo: CustomerRepository
  ) {}

  async execute(input: CreateAccountInput): Promise<Result<{ id: string }, DomainError>> {
    const customer = await this.customerRepo.findById(input.customerId);
    if (!customer) return err(new NotFoundError('Customer not found'));

    const id = randomUUID();
    const maybe = Account.create({ id, customerId: input.customerId, initialBalance: input.initialBalance ?? 0 });
    if (!maybe.ok) return err(maybe.error);
    await this.accountRepo.save(maybe.value);
    return ok({ id });
  }
}